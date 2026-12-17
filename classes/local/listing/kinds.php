<?php
// This file is part of Moodle - https://moodle.org/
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
// along with Moodle.  If not, see <https://www.gnu.org/licenses/>.

namespace local_extendednav\local\listing;

use local_extendednav\local\node\access;
use local_extendednav\menu\activity as activity_menu;
use local_extendednav\menu_manager;

/**
 * The kinds of activity of the site, each with its own navigation, found by their name and in pages, the ones the site uses first.
 *
 * Each row has the icon of the kind, how many activities of the site are of it and in how many courses, what the site changes in
 * its navigation (the items hidden, restricted, renamed and added), how many courses, categories or activities change it on their
 * own, and when it was last changed.
 *
 * @package    local_extendednav
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
final class kinds {
    /** @var int Most rows in one page. */
    public const MAX_PAGE_SIZE = 100;

    /** @var string[] The pages of the plugin a kind opens. */
    public const PAGES = [
        'manage' => '/local/extendednav/manage.php',
        'activity' => '/local/extendednav/activity.php',
    ];

    /**
     * Returns one page of the list.
     *
     * @param string $opens The page each kind opens: a key of PAGES.
     * @param string $search Words of the name of a kind, whatever their case and accents.
     * @param int $page Page, from 0.
     * @param int $perpage Rows in a page, 0 for all of them.
     * @return array With total and rows.
     */
    public static function get(string $opens, string $search = '', int $page = 0, int $perpage = 12): array {
        $usage = self::usage();
        $types = activity_menu::types();
        $words = array_filter(preg_split('/\s+/u', self::fold(\core_text::substr($search, 0, 255))));
        $types = array_filter($types, static function (string $name) use ($words): bool {
            $name = self::fold($name);
            foreach ($words as $word) {
                if (!str_contains($name, $word)) {
                    return false;
                }
            }
            return true;
        });
        // The kinds come by name; the ones the site uses go first, each group in that order.
        $used = array_intersect_key($types, $usage);
        $types = $used + $types;

        $total = count($types);
        $perpage = $perpage === 0 ? max($total, 1) : min(max($perpage, 1), self::MAX_PAGE_SIZE);
        $types = array_slice($types, max($page, 0) * $perpage, $perpage, true);
        return ['total' => $total, 'rows' => self::rows($types, $usage, self::PAGES[$opens])];
    }

    /**
     * A text as the search compares it: in small letters and without accents.
     *
     * @param string $text The text.
     * @return string
     */
    private static function fold(string $text): string {
        return \core_text::strtolower(\core_text::specialtoascii(trim($text)));
    }

    /**
     * The activities of the site of each kind, and the courses they are in.
     *
     * @return \stdClass[] Keyed by the name of the module, only the ones in use.
     */
    private static function usage(): array {
        global $DB;

        return $DB->get_records_sql(
            'SELECT m.name, COUNT(cm.id) AS activities, COUNT(DISTINCT cm.course) AS courses
               FROM {modules} m
               JOIN {course_modules} cm ON cm.module = m.id
              WHERE cm.deletioninprogress = 0
           GROUP BY m.name'
        );
    }

    /**
     * Describes the kinds of a page.
     *
     * @param string[] $types Names of the kinds, keyed by module.
     * @param \stdClass[] $usage The activities of each kind.
     * @param string $script The page each kind opens.
     * @return array The rows.
     */
    private static function rows(array $types, array $usage, string $script): array {
        global $DB;

        if (!$types) {
            return [];
        }
        $menus = [];
        foreach (array_keys($types) as $modname) {
            $menus[$modname] = new activity_menu($modname);
        }
        $keys = array_map(static fn(activity_menu $menu): string => $menu->get_key(), array_values($menus));
        [$insql, $params] = $DB->get_in_or_equal($keys, SQL_PARAMS_NAMED);
        // The exceptions: how many contexts change each navigation, and when they last did.
        $exceptions = $DB->get_records_sql(
            "SELECT n.menu, COUNT(DISTINCT n.contextid) AS contexts, MAX(n.timemodified) AS lastchange
               FROM {local_extendednav} n
               JOIN {context} ctx ON ctx.id = n.contextid
              WHERE n.menu $insql
           GROUP BY n.menu",
            $params
        );
        // The rows of the site, few for each kind: what they change is read from them.
        $site = [];
        $records = $DB->get_recordset_select(
            'local_extendednav',
            "menu $insql AND contextid = 0",
            $params,
            '',
            'id, menu, nodekey, title, visibility, availability, langs, timecreated, timemodified'
        );
        foreach ($records as $record) {
            $site[$record->menu][] = $record;
        }
        $records->close();

        $rows = [];
        foreach ($menus as $modname => $menu) {
            $key = $menu->get_key();
            $natives = $menu->get_native_nodes();
            [$badges, $last] = self::changes($site[$key] ?? [], $natives);
            $last = max($last, (int)($exceptions[$key]->lastchange ?? 0));
            $rows[] = [
                'key' => $key,
                'name' => $types[$modname],
                'component' => 'mod_' . $modname,
                'url' => (new \moodle_url($script, ['menu' => $key]))->out(false),
                'activities' => (int)($usage[$modname]->activities ?? 0),
                'usage' => isset($usage[$modname]) ? get_string('kinds_usage', 'local_extendednav', (object)[
                    'activities' => (int)$usage[$modname]->activities,
                    'courses' => (int)$usage[$modname]->courses,
                ]) : get_string('kinds_unused', 'local_extendednav'),
                'itemslabel' => get_string('kinds_items_count', 'local_extendednav', count($natives)),
                'changes' => $badges,
                'exceptions' => (int)($exceptions[$key]->contexts ?? 0),
                'lastchange' => $last ? userdate($last, get_string('strftimedatefullshort', 'core_langconfig')) : '',
                'off' => !menu_manager::is_enabled($key),
            ];
        }
        return $rows;
    }

    /**
     * What the site changes in the navigation of a kind.
     *
     * @param \stdClass[] $records The rows of the site of that navigation.
     * @param array $natives The items of Moodle in it, by key.
     * @return array The badges, each with its label, and when it was last changed, 0 when it never was.
     */
    private static function changes(array $records, array $natives): array {
        $changes = ['hidden' => 0, 'restricted' => 0, 'renamed' => 0, 'added' => 0];
        $last = 0;
        foreach ($records as $record) {
            $native = isset($natives[$record->nodekey]);
            if (!$native) {
                $changes['added']++;
            } else if (trim((string)$record->title) !== '') {
                $changes['renamed']++;
            }
            $visibility = (int)$record->visibility;
            if ($visibility === access::VISIBILITY_HIDDEN) {
                $changes['hidden']++;
            } else if ($visibility === access::VISIBILITY_ROLES || !empty($record->langs)) {
                $changes['restricted']++;
            }
            // A row Moodle's item got when it was found is no change until it is saved again.
            if (!$native || (int)$record->timemodified > (int)$record->timecreated) {
                $last = max($last, (int)$record->timemodified);
            }
        }
        $badges = [];
        foreach (array_filter($changes) as $change => $count) {
            $badges[] = ['label' => get_string('kinds_' . $change, 'local_extendednav', $count)];
        }
        return [$badges, $last];
    }
}
