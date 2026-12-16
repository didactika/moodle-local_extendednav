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

namespace local_extendednav\local\node;

/**
 * What the row of a node in a category, a course, an activity or a user keeps following from the contexts around it.
 *
 * A context changes two things of a node, each on its own: what the node is (its title, its URL, who sees it) and the place it
 * has. A row says which of them it sets, so a node that was only moved keeps following the site in everything else, one that
 * was only renamed or hidden keeps its place, and a row that sets nothing is deleted.
 *
 * @package    local_extendednav
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
final class inheritance {
    /** @var int The row sets the node and its place. */
    public const NOTHING = 0;

    /** @var int The row only gives the node its place: what the node is comes from around. */
    public const CONTENT = 1;

    /** @var int The row only sets the node: its place comes from around. */
    public const PLACE = 2;

    /** @var int Rows or contexts read or written at once. */
    private const BATCH = 500;

    /**
     * Returns what a row inherits.
     *
     * @param \stdClass $row Row of a context.
     * @return int NOTHING, CONTENT or PLACE.
     */
    public static function of(\stdClass $row): int {
        return (int)($row->inherits ?? self::NOTHING);
    }

    /**
     * Returns the rows that change or add a node, without the ones that only give a node its place.
     *
     * @param \stdClass[] $rows Rows of a context.
     * @return \stdClass[] With the same keys.
     */
    public static function with_content(array $rows): array {
        return array_filter($rows, static fn(\stdClass $row): bool => self::of($row) !== self::CONTENT);
    }

    /**
     * Applies the rows of a context to the nodes it inherits.
     *
     * The nodes the context places go first, in its order; the others follow in the order they had.
     *
     * @param \stdClass[] $nodes Nodes around the context, by key, in their order.
     * @param \stdClass[] $rows Rows of the context, in their order.
     * @return \stdClass[] By key, in order.
     */
    public static function apply(array $nodes, array $rows): array {
        $placed = [];
        foreach ($rows as $row) {
            $key = $row->nodekey;
            if (self::of($row) === self::CONTENT) {
                if (isset($nodes[$key])) {
                    $placed[$key] = $nodes[$key];
                }
                continue;
            }
            $nodes[$key] = $row;
            if (self::of($row) === self::NOTHING) {
                $placed[$key] = $row;
            }
        }
        return $placed + $nodes;
    }

    /**
     * Returns the nodes a context would have if it changed nothing.
     *
     * @param string $menu Menu key.
     * @param int $contextid Context id.
     * @return \stdClass[] By key, in order.
     */
    public static function inherited(string $menu, int $contextid): array {
        $parent = \context::instance_by_id($contextid, MUST_EXIST)->get_parent_context();
        return $parent ? repository::get_scoped_nodes($menu, $parent) : repository::get_menu_nodes_by_key($menu);
    }

    /**
     * Whether two nodes are the same for whoever uses the navigation, wherever each one is.
     *
     * @param \stdClass $one Node.
     * @param \stdClass $other Node.
     * @return bool
     */
    public static function is_same(\stdClass $one, \stdClass $other): bool {
        $ignored = ['nodekey'];
        // What limits a node is kept, unused, while the node is visible to everyone.
        if ((int)$one->visibility === access::VISIBILITY_ALL && (int)$other->visibility === access::VISIBILITY_ALL) {
            array_push($ignored, 'roles', 'blockaccess', 'hideadmins', 'availability');
        }
        foreach (array_diff(manager::EDITABLE_FIELDS, $ignored) as $field) {
            if ((string)($one->$field ?? '') !== (string)($other->$field ?? '')) {
                return false;
            }
        }
        return true;
    }

    /**
     * Whether a context has an order of its own in a navigation.
     *
     * @param string $menu Menu key.
     * @param int $contextid Context id, 0 for the whole site.
     * @return bool
     */
    public static function has_order(string $menu, int $contextid): bool {
        if ($contextid === 0) {
            return false;
        }
        $rows = repository::get_exceptions($menu, $contextid);
        return count(self::with_content($rows)) < count($rows);
    }

    /**
     * Returns the keys of the nodes of a context in the order they would have if the context set none.
     *
     * @param string $menu Menu key.
     * @param int $contextid Context id.
     * @return string[]
     */
    public static function order_without(string $menu, int $contextid): array {
        $inherited = self::inherited($menu, $contextid);
        $rows = self::with_content(repository::get_exceptions($menu, $contextid));
        return self::keys(self::apply($inherited, self::unplaced($rows, $inherited)));
    }

    /**
     * Takes the order of a context away: its nodes go back to the place they inherit, and what it changes in them stays.
     *
     * @param string $menu Menu key.
     * @param int $contextid Context id.
     */
    public static function drop_order(string $menu, int $contextid): void {
        $inherited = self::inherited($menu, $contextid);
        $changes = [];
        foreach (repository::get_exceptions($menu, $contextid) as $row) {
            if (self::of($row) === self::CONTENT) {
                $changes[$row->id] = null;
            } else if (self::of($row) === self::NOTHING && isset($inherited[$row->nodekey])) {
                $changes[$row->id] = self::PLACE;
            }
        }
        self::write($changes);
    }

    /**
     * Makes nodes of a context follow what is around it again. A node that only the context has is deleted.
     *
     * @param string $menu Menu key.
     * @param int $contextid Context id.
     * @param string[] $nodekeys Node keys.
     * @param bool $onlysame Whether to leave the nodes that differ from the ones around, and the ones only the context has.
     * @return int Number of nodes that follow it again.
     */
    public static function drop_content(string $menu, int $contextid, array $nodekeys, bool $onlysame = false): int {
        $inherited = self::inherited($menu, $contextid);
        $changes = [];
        foreach (self::with_content(repository::get_exceptions($menu, $contextid)) as $row) {
            $around = $inherited[$row->nodekey] ?? null;
            if (!in_array((string)$row->nodekey, $nodekeys, true)) {
                continue;
            }
            if ($onlysame && ($around === null || !self::is_same($row, $around))) {
                continue;
            }
            // A node the context also moved keeps the place it was given.
            $changes[$row->id] = $around !== null && self::of($row) === self::NOTHING ? self::CONTENT : null;
        }
        self::write($changes);
        return count($changes);
    }

    /**
     * Finds out what rows that do not say it inherit, and deletes the ones that change nothing.
     *
     * The versions up to 2.1.0 copied a whole node into the context that changed it, and every node of the navigation into the
     * one that moved any. Their rows, and the ones of a backup or a file of those versions, all say that they inherit nothing. A
     * row equal to the node around is one of those copies. A copy made before the node around changed cannot be told from a
     * change made on purpose, and stays.
     *
     * @param array[] $scopes Each with the key of a navigation and the id of a context.
     * @param bool $mixed Whether to look also at the contexts where some row does say what it inherits, as after an import.
     * @return int Number of rows changed.
     */
    public static function settle(array $scopes, bool $mixed = false): int {
        $bymenu = [];
        foreach ($scopes as [$menu, $contextid]) {
            $bymenu[$menu][(int)$contextid] = (int)$contextid;
        }
        $changes = [];
        foreach ($bymenu as $menu => $contextids) {
            foreach (array_chunk($contextids, self::BATCH) as $chunk) {
                $changes += self::settle_menu((string)$menu, $chunk, $mixed);
            }
        }
        self::write($changes);
        return count($changes);
    }

    /**
     * Works out what the rows of some contexts inherit in one navigation, with a few queries however many contexts there are.
     *
     * @param string $menu Menu key.
     * @param int[] $contextids Context ids.
     * @param bool $mixed See {@see settle()}.
     * @return array What each row that changes inherits, by its id, or null to delete it.
     */
    private static function settle_menu(string $menu, array $contextids, bool $mixed): array {
        \context_helper::preload_contexts_by_id($contextids);
        $withexceptions = repository::get_exception_contexts($menu);
        $around = [];
        $needed = [];
        foreach ($contextids as $contextid) {
            $context = \context::instance_by_id($contextid, IGNORE_MISSING);
            if (!$context || !isset($withexceptions[$contextid])) {
                continue;
            }
            $needed[$contextid] = $contextid;
            $around[$contextid] = [];
            foreach (array_reverse($context->get_parent_context_ids()) as $parentid) {
                if (isset($withexceptions[$parentid])) {
                    $around[$contextid][] = (int)$parentid;
                    $needed[$parentid] = (int)$parentid;
                }
            }
        }
        if (!$around) {
            return [];
        }
        // From the outermost context in, so each one is compared with what the ones around it are left with.
        uksort($around, static fn(int $one, int $other): int =>
            \context::instance_by_id($one)->depth <=> \context::instance_by_id($other)->depth);

        $site = repository::get_menu_nodes_by_key($menu);
        $rows = self::rows_of($menu, $needed);
        $changes = [];
        foreach ($around as $contextid => $parentids) {
            $inherited = $site;
            foreach ($parentids as $parentid) {
                $inherited = self::apply($inherited, $rows[$parentid] ?? []);
            }
            foreach (self::work_out($rows[$contextid] ?? [], $inherited, $mixed) as $id => $inherits) {
                $changes[$id] = $inherits;
                if ($inherits === null) {
                    unset($rows[$contextid][$id]);
                } else {
                    $rows[$contextid][$id]->inherits = $inherits;
                }
            }
        }
        return $changes;
    }

    /**
     * Works out what the rows of one context inherit.
     *
     * @param \stdClass[] $rows Rows of the context, by id, in their order.
     * @param \stdClass[] $inherited Nodes around the context, by key, in their order.
     * @param bool $mixed See {@see settle()}.
     * @return array What each row that changes inherits, by its id, or null to delete it.
     */
    private static function work_out(array $rows, array $inherited, bool $mixed): array {
        $says = array_filter($rows, static fn(\stdClass $row): bool => self::of($row) !== self::NOTHING);
        if ($says && !$mixed) {
            return [];
        }
        $placed = array_filter($rows, static fn(\stdClass $row): bool =>
            self::of($row) !== self::PLACE && isset($inherited[$row->nodekey]));
        $copies = array_filter($placed, static fn(\stdClass $row): bool =>
            self::of($row) === self::CONTENT || self::is_same($row, $inherited[$row->nodekey]));

        // The context has an order when its rows are in another one than the nodes around.
        $keys = array_map(static fn(\stdClass $row): string => (string)$row->nodekey, array_values($placed));
        $ordered = $keys !== array_values(array_intersect(self::keys($inherited), $keys));
        if (!$ordered && $copies && count($rows) > count($placed) && self::is_numbered($rows)) {
            // Only the nodes of its own may have been moved among the others, which an order saved copied and numbered.
            $ordered = self::keys(self::apply($inherited, $rows))
                !== self::keys(self::apply($inherited, self::unplaced($rows, $inherited)));
        }

        $changes = [];
        foreach ($placed as $id => $row) {
            $inherits = isset($copies[$id]) ? self::CONTENT : self::NOTHING;
            if (!$ordered) {
                $inherits = isset($copies[$id]) ? null : self::PLACE;
            }
            if ($inherits !== self::of($row)) {
                $changes[$id] = $inherits;
            }
        }
        return $changes;
    }

    /**
     * Whether rows are numbered one after another, as saving an order leaves them.
     *
     * @param \stdClass[] $rows Rows of one context, in their order.
     * @return bool
     */
    private static function is_numbered(array $rows): bool {
        $numbers = array_map(static fn(\stdClass $row): int => (int)$row->sortorder, array_values($rows));
        return count($numbers) > 1 && in_array($numbers[0], [0, 1], true)
            && $numbers === range($numbers[0], $numbers[0] + count($numbers) - 1);
    }

    /**
     * Returns rows as they would be if the context set no order. A node that only the context has keeps its place.
     *
     * @param \stdClass[] $rows Rows of a context.
     * @param \stdClass[] $inherited Nodes around the context, by key.
     * @return \stdClass[]
     */
    private static function unplaced(array $rows, array $inherited): array {
        return array_map(static function (\stdClass $row) use ($inherited): \stdClass {
            if (isset($inherited[$row->nodekey]) && self::of($row) === self::NOTHING) {
                $row = clone $row;
                $row->inherits = self::PLACE;
            }
            return $row;
        }, $rows);
    }

    /**
     * Reads the rows of some contexts in one navigation.
     *
     * @param string $menu Menu key.
     * @param int[] $contextids Context ids.
     * @return array[] Rows by context id and row id, in their order.
     */
    private static function rows_of(string $menu, array $contextids): array {
        global $DB;

        $rows = [];
        foreach (array_chunk($contextids, self::BATCH) as $chunk) {
            [$insql, $params] = $DB->get_in_or_equal($chunk, SQL_PARAMS_NAMED);
            $found = $DB->get_records_select(
                'local_extendednav',
                "menu = :menu AND contextid $insql",
                ['menu' => $menu] + $params,
                'sortorder ASC, id ASC'
            );
            foreach ($found as $row) {
                $rows[(int)$row->contextid][(int)$row->id] = $row;
            }
        }
        return $rows;
    }

    /**
     * Saves what rows inherit, in a few queries. A row that inherits what the node is keeps nothing of it.
     *
     * @param array $changes What each row inherits, by its id, or null to delete it.
     */
    private static function write(array $changes): void {
        global $DB;

        if (!$changes) {
            return;
        }
        $transaction = $DB->start_delegated_transaction();
        foreach (array_chunk(array_keys($changes, null, true), self::BATCH) as $ids) {
            $DB->delete_records_list('local_extendednav', 'id', $ids);
        }
        foreach (array_chunk(array_keys($changes, self::PLACE, true), self::BATCH) as $ids) {
            [$insql, $params] = $DB->get_in_or_equal($ids);
            $DB->set_field_select('local_extendednav', 'inherits', self::PLACE, "id $insql", $params);
        }
        foreach (array_chunk(array_keys($changes, self::CONTENT, true), self::BATCH) as $ids) {
            [$insql, $params] = $DB->get_in_or_equal($ids);
            $DB->execute(
                "UPDATE {local_extendednav}
                    SET inherits = 1, title = NULL, tooltip = NULL, url = NULL, icon = NULL, visibility = 1, roles = NULL,
                        blockaccess = 0, langs = NULL, parentkey = NULL, display = 0, popupwidth = NULL, popupheight = NULL,
                        placement = 0, hideadmins = 0, availability = NULL
                  WHERE id $insql",
                $params
            );
        }
        $transaction->allow_commit();
        repository::purge();
    }

    /**
     * Returns the keys of nodes as text: PHP makes a number of a key that looks like one.
     *
     * @param \stdClass[] $nodes Nodes by key.
     * @return string[]
     */
    private static function keys(array $nodes): array {
        return array_map('strval', array_keys($nodes));
    }
}
