<?php
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

namespace local_extendednav\local\navigation;

use local_extendednav\menu_manager;
use local_extendednav\local\node\access;
use local_extendednav\local\node\repository;
use local_extendednav\local\support\url_helper;
use local_extendednav\menu\secondary;

/**
 * Blocks access to the URLs of nodes the user is not allowed.
 *
 * A node blocks its URL for a user when the user is not allowed the node and
 * "Block URL access" is set. A node the user is allowed opens its URL again,
 * even when another node blocks it. Languages never take part in this.
 *
 * This only runs on pages that print a header, so it shapes navigation; it does
 * not replace capability checks.
 *
 * @package    local_extendednav
 * @copyright  2026 Didactika.org
 * @author     Eduardo Estrada <eduardodavidestrada1@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class access_guard {
    /** @var string[] Path prefixes that are never blocked. */
    private const IMMUNE_PREFIXES = ['/admin/', '/login/', '/local/extendednav/'];

    /**
     * @var string[][] Parameters that a page of Moodle leaves out of the address it declares, by path: a rule that has one of
     * them never matches the page. The logs of an activity declare the address of the logs of their course.
     */
    private const UNSEEN_PARAMS = ['/report/log/' => ['modid']];

    /** @var string The fallbacks are blocked for every user. */
    public const FALLBACKS_BLOCKED = 'blocked';

    /** @var string The fallbacks are blocked for some users. */
    public const FALLBACKS_BLOCKED_FOR_SOME = 'blockedforsome';

    /**
     * Checks the page about to be printed and redirects or stops the user when it is blocked.
     *
     * @param \moodle_page $page The page being printed.
     */
    public static function check(\moodle_page $page): void {
        global $USER;

        if (!self::applies() || !$page->has_set_url()) {
            return;
        }

        $current = url_helper::to_site_path($page->url->out(false));
        if ($current === null) {
            return;
        }

        $target = self::evaluate($current, (int)$USER->id, $page->context, static fn(): array => self::addresses_of($page));
        if ($target === null) {
            return;
        }
        // With every fallback page blocked, the user lands on a page that explains it.
        redirect(new \moodle_url($target !== '' ? $target : '/local/extendednav/restricted.php'));
    }

    /**
     * Decides what happens to a user opening a page.
     *
     * The exceptions of a category, a course or an activity block only the pages inside it, so whoever changes a course cannot
     * block a page of the rest of the site.
     *
     * @param string $current Site path of the page.
     * @param int $userid User id.
     * @param \context|null $context Context of the page, or null to apply the nodes of the site only.
     * @param callable|null $addresses Returns the addresses of the navigation of the page, see {@see addresses_of()}.
     * @return string|null Null when the page is allowed, the site path to redirect to,
     *                     or an empty string when every fallback page is blocked too.
     */
    public static function evaluate(
        string $current,
        int $userid,
        ?\context $context = null,
        ?callable $addresses = null
    ): ?string {
        if (self::is_immune($current)) {
            return null;
        }

        // A navigation that is off blocks nothing, as it changes nothing.
        $enabled = [];
        $nodes = array_filter(repository::get_all(), static function (\stdClass $node) use (&$enabled): bool {
            return $enabled[$node->menu] ??= menu_manager::is_enabled($node->menu);
        });
        $scoped = $context ? self::get_scoped_menus($nodes, $context) : [];
        if (empty($scoped)) {
            $rules = self::get_user_rules($nodes, $userid);
            $blocked = self::is_blocked($current, $rules);
        } else {
            // The address of a node of Moodle has the course or the activity where it was first seen: here, a node that blocks or
            // that the context changes has the one of the navigation of the page.
            $here = $addresses ? $addresses() : [];
            $effective = array_filter($nodes, static fn(\stdClass $node): bool => !isset($scoped[$node->menu]));
            foreach (array_keys($scoped) as $menu) {
                foreach (repository::get_scoped_nodes($menu, $context) as $key => $node) {
                    $ofmoodle = trim((string)($node->url ?? '')) === '' && !empty($here[$menu][$key]);
                    if ($ofmoodle && (!empty($node->blockaccess) || !empty($node->contextid))) {
                        $node = clone $node;
                        $node->url = $here[$menu][$key];
                    }
                    $effective[] = $node;
                }
            }
            $isown = static fn(\stdClass $node): bool => !empty($node->contextid);
            $own = self::get_user_rules(array_filter($effective, $isown), $userid);
            $rules = self::get_user_rules(array_filter($effective, static fn(\stdClass $node): bool => !$isown($node)), $userid);
            // An exception replaces the node of the site it changes. A link of its own opens what another exception blocks, but not
            // what the site blocks.
            $own['allowed'] = array_merge($own['allowed'], $rules['allowed']);
            $blocked = self::is_blocked($current, $rules) || self::is_blocked($current, $own);
            $rules = self::get_user_rules($nodes, $userid);
        }
        if (!$blocked) {
            return null;
        }

        foreach (self::get_fallbacks() as $fallback) {
            if (!url_helper::matches($fallback, $current) && !self::is_blocked($fallback, $rules)) {
                return $fallback;
            }
        }
        return '';
    }

    /**
     * Returns the navigations whose nodes have to be read as the context of a page has them: the ones a category, a course or an
     * activity can change, when the site or an exception around the page blocks something in them.
     *
     * @param \stdClass[] $nodes Nodes of the site, of the navigations that are on.
     * @param \context $context Context of the page.
     * @return bool[] By navigation key.
     */
    private static function get_scoped_menus(array $nodes, \context $context): array {
        $menus = [];
        foreach ($nodes as $node) {
            if (!empty($node->blockaccess) && (int)$node->visibility !== access::VISIBILITY_ALL) {
                $menus[$node->menu] = true;
            }
        }
        $blocking = repository::get_blocking_contexts();
        foreach ($blocking ? $context->get_parent_context_ids(true) : [] as $contextid) {
            foreach ($blocking[$contextid] ?? [] as $menu) {
                $menus[$menu] = true;
            }
        }
        // Each user arranges their own Preferences page, which must not open nor block a page: only the site decides there.
        return array_filter($menus, static fn(string $menu): bool => menu_manager::is_enabled($menu)
            && menu_manager::get_menu($menu) instanceof secondary, ARRAY_FILTER_USE_KEY);
    }

    /**
     * Returns the addresses that the nodes of Moodle have in the secondary navigation of a page.
     *
     * @param \moodle_page $page The page.
     * @return string[][] Site paths by node key, by navigation key; empty when the page has no navigation that is changed.
     */
    private static function addresses_of(\moodle_page $page): array {
        if (!$page->has_secondary_navigation()) {
            return [];
        }
        $origin = injector::get_origin($page->context, (int)$page->course->id, $page->cm ? (string)$page->cm->modname : null);
        if ($origin === null || !menu_manager::is_enabled($origin)) {
            return [];
        }
        $seen = secondary::describe(secondary::children_of($page->secondarynav));
        return [$origin => array_map(static fn(\stdClass $node): string => $node->action, $seen)];
    }

    /**
     * Whether the path is never blocked.
     *
     * @param string $sitepath Site path.
     * @return bool
     */
    public static function is_immune(string $sitepath): bool {
        foreach (self::IMMUNE_PREFIXES as $prefix) {
            if (strpos($sitepath, $prefix) === 0) {
                return true;
            }
        }
        return false;
    }

    /**
     * Returns the pages a blocked user is sent to, in order of preference.
     *
     * @return string[] Site paths.
     */
    public static function get_fallbacks(): array {
        $fallbacks = ['/my/', '/?redirect=0', '/my/courses.php'];
        $defaulthome = get_default_home_page_url();
        if ($defaulthome !== null) {
            $path = url_helper::to_site_path($defaulthome->out(false));
            if ($path !== null) {
                $fallbacks[] = $path;
            }
        }
        return array_values(array_unique($fallbacks));
    }

    /**
     * Returns the site paths a node controls: its own URL or its core URL.
     *
     * External URLs and the pages that cannot be blocked are never returned, so they never block a page of the site.
     *
     * @param \stdClass $node Node record.
     * @return string[] Site paths.
     */
    public static function get_node_paths(\stdClass $node): array {
        $path = self::get_node_address($node);
        return $path === null || !self::can_block($path) ? [] : [$path];
    }

    /**
     * Whether a node blocks its page: it is marked to, it is hidden from someone, and its page can be blocked. A node of Moodle
     * whose address is not known yet takes the one of the page where it is drawn, so it blocks.
     *
     * @param \stdClass $node Node record.
     * @return bool
     */
    public static function blocks_page(\stdClass $node): bool {
        if (empty($node->blockaccess) || (int)$node->visibility === access::VISIBILITY_ALL) {
            return false;
        }
        $address = self::get_node_address($node);
        return $address === null || self::can_block($address);
    }

    /**
     * Returns the site path of a node, its own URL or its core URL, whether it can be blocked or not.
     *
     * @param \stdClass $node Node record.
     * @return string|null Null for an external URL, or when the node has none.
     */
    public static function get_node_address(\stdClass $node): ?string {
        $url = trim((string)($node->url ?? ''));
        if ($url === '') {
            $menu = menu_manager::get_menu($node->menu);
            $native = $menu ? $menu->get_native_node($node->nodekey) : null;
            $url = $native ? (string)$native->action : '';
        }
        return url_helper::to_site_path($url);
    }

    /**
     * Whether a page of the site can be blocked: the immune pages cannot, nor a page whose address has a parameter that the page
     * leaves out of the one it declares.
     *
     * @param string $sitepath Site path.
     * @return bool
     */
    public static function can_block(string $sitepath): bool {
        if (self::is_immune($sitepath)) {
            return false;
        }
        parse_str(explode('?', $sitepath, 2)[1] ?? '', $params);
        $unseen = self::UNSEEN_PARAMS[url_helper::get_path($sitepath)] ?? [];
        return empty(array_intersect_key($params, array_flip($unseen)));
    }

    /**
     * Returns what makes a page of the site impossible to block, for the forms that check a URL as it is typed.
     *
     * @return array With keys 'prefixes', the paths whose pages are never blocked, and 'params', the parameters that a page
     *               leaves out of its address, by path.
     */
    public static function get_unblockable(): array {
        return ['prefixes' => self::IMMUNE_PREFIXES, 'params' => self::UNSEEN_PARAMS];
    }

    /**
     * Builds the blocked and allowed paths for one user.
     *
     * @param \stdClass[] $nodes Node records.
     * @param int $userid User id.
     * @return array With keys 'blocked' and 'allowed', each a list of site paths.
     */
    public static function get_user_rules(array $nodes, int $userid): array {
        $rules = ['blocked' => [], 'allowed' => []];
        foreach ($nodes as $node) {
            $paths = self::get_node_paths($node);
            if (empty($paths)) {
                continue;
            }
            if (access::is_allowed($node, $userid)) {
                array_push($rules['allowed'], ...$paths);
            } else if (!empty($node->blockaccess)) {
                array_push($rules['blocked'], ...$paths);
            }
        }
        return $rules;
    }

    /**
     * Whether the rules block a path.
     *
     * @param string $sitepath Site path.
     * @param array $rules Rules from {@see get_user_rules()}.
     * @return bool
     */
    public static function is_blocked(string $sitepath, array $rules): bool {
        $blocked = false;
        foreach ($rules['blocked'] as $rule) {
            if (url_helper::matches($rule, $sitepath)) {
                $blocked = true;
                break;
            }
        }
        if (!$blocked) {
            return false;
        }
        foreach ($rules['allowed'] as $rule) {
            if (url_helper::matches($rule, $sitepath)) {
                return false;
            }
        }
        return true;
    }

    /**
     * Checks whether a set of nodes would leave users without any fallback page.
     *
     * @param \stdClass[] $nodes Every node of every menu, as they would be saved.
     * @return string|null FALLBACKS_BLOCKED when every fallback is blocked for every user,
     *                     FALLBACKS_BLOCKED_FOR_SOME when it is for users without some role,
     *                     or null when users always have a fallback.
     */
    public static function check_fallbacks(array $nodes): ?string {
        $everyone = ['blocked' => [], 'allowed' => []];
        $some = ['blocked' => [], 'allowed' => []];
        foreach ($nodes as $node) {
            $paths = self::get_node_paths($node);
            if (empty($paths)) {
                continue;
            }
            $visibility = (int)$node->visibility;
            if ($visibility === access::VISIBILITY_ALL || access::is_protected($node)) {
                array_push($everyone['allowed'], ...$paths);
                array_push($some['allowed'], ...$paths);
            } else if (!empty($node->blockaccess)) {
                array_push($some['blocked'], ...$paths);
                if ($visibility === access::VISIBILITY_HIDDEN) {
                    array_push($everyone['blocked'], ...$paths);
                }
            }
        }

        $fallbacks = self::get_fallbacks();
        $allblocked = static function (array $rules) use ($fallbacks): bool {
            foreach ($fallbacks as $fallback) {
                if (!self::is_blocked($fallback, $rules)) {
                    return false;
                }
            }
            return true;
        };

        if ($allblocked($everyone)) {
            return self::FALLBACKS_BLOCKED;
        }
        if ($allblocked($some)) {
            return self::FALLBACKS_BLOCKED_FOR_SOME;
        }
        return null;
    }

    /**
     * Whether blocking applies to the current request and user.
     *
     * @return bool
     */
    private static function applies(): bool {
        if (
            during_initial_install() || (defined('CLI_SCRIPT') && CLI_SCRIPT)
                || (defined('AJAX_SCRIPT') && AJAX_SCRIPT) || (defined('WS_SERVER') && WS_SERVER)
        ) {
            return false;
        }
        if (!\local_extendednav\menu_manager::is_on()) {
            return false;
        }
        return isloggedin() && !isguestuser() && !is_siteadmin();
    }
}
