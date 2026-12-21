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

use local_extendednav\local\navigation\context_scope;
use local_extendednav\local\node\inheritance;
use local_extendednav\menu_manager;

/**
 * One page of the categories and courses that change a navigation: how many nodes each changes in each navigation, whether it
 * changes their order, and the page where it is done. The list is read in one query per page, however many exceptions the site has.
 *
 * @package    local_extendednav
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
final class exceptions {
    /** @var int Most rows in one page. */
    public const MAX_PAGE_SIZE = 100;

    /** @var int[] The kinds of context, as the menu of the list names them. */
    public const KINDS = ['category' => CONTEXT_COURSECAT, 'course' => CONTEXT_COURSE, 'activity' => CONTEXT_MODULE];

    /**
     * Returns one page of the list.
     *
     * @param string $search Part of the name of a category, or of the name or short name of a course (an activity is found by
     *     the course it is in).
     * @param string $kind category, course and activity, separated by commas, or empty for all of them.
     * @param int $page Page, from 0.
     * @param int $perpage Rows in a page, 0 for all of them.
     * @return array With total, counts of each kind and rows.
     */
    public static function get(string $search = '', string $kind = '', int $page = 0, int $perpage = 12): array {
        global $DB;

        [$where, $params] = self::where(trim(\core_text::substr($search, 0, 255)));
        $from = "{local_extendednav} n
                 JOIN {context} ctx ON ctx.id = n.contextid
            LEFT JOIN {course_modules} cm ON ctx.contextlevel = :levelmodule AND cm.id = ctx.instanceid
            LEFT JOIN {course} c ON (ctx.contextlevel = :levelcourse AND c.id = ctx.instanceid) OR c.id = cm.course
            LEFT JOIN {course_categories} cc ON ctx.contextlevel = :levelcategory AND cc.id = ctx.instanceid";
        $params += ['levelcourse' => CONTEXT_COURSE, 'levelcategory' => CONTEXT_COURSECAT, 'levelmodule' => CONTEXT_MODULE];

        // How many categories, courses and activities match, for the menu of the kinds, whatever kind is chosen.
        $counts = array_fill_keys(array_keys(self::KINDS), 0);
        $bylevel = $DB->get_records_sql_menu(
            "SELECT ctx.contextlevel, COUNT(DISTINCT n.contextid) FROM $from WHERE $where GROUP BY ctx.contextlevel",
            $params
        );
        foreach (self::KINDS as $name => $level) {
            $counts[$name] = (int)($bylevel[$level] ?? 0);
        }

        $levels = array_values(array_intersect_key(self::KINDS, array_flip(explode(',', $kind))));
        if ($levels) {
            [$insql, $inparams] = $DB->get_in_or_equal($levels, SQL_PARAMS_NAMED, 'lvl');
            $where .= " AND ctx.contextlevel $insql";
            $params += $inparams;
        }
        $total = (int)$DB->count_records_sql("SELECT COUNT(DISTINCT n.contextid) FROM $from WHERE $where", $params);

        $perpage = $perpage === 0 ? max($total, 1) : min(max($perpage, 1), self::MAX_PAGE_SIZE);
        $records = $DB->get_records_sql(
            "SELECT n.contextid, ctx.contextlevel, ctx.instanceid, ctx.path
               FROM $from
              WHERE $where
           GROUP BY n.contextid, ctx.contextlevel, ctx.instanceid, ctx.path
           ORDER BY ctx.path",
            $params,
            max($page, 0) * $perpage,
            $perpage
        );

        // What each context of the page changes in each navigation, in one query for the whole page: the nodes it changes or
        // adds, and the ones it only moves, which say that the order is its own.
        $bymenu = [];
        if ($records) {
            [$insql, $inparams] = $DB->get_in_or_equal(array_keys($records), SQL_PARAMS_NAMED, 'ctx');
            $counted = $DB->get_recordset_sql(
                "SELECT contextid, menu, SUM(CASE WHEN inherits = :content1 THEN 0 ELSE 1 END) AS nodes,
                        SUM(CASE WHEN inherits = :content2 THEN 1 ELSE 0 END) AS moved
                   FROM {local_extendednav}
                  WHERE contextid $insql
               GROUP BY contextid, menu
               ORDER BY contextid, menu",
                $inparams + ['content1' => inheritance::CONTENT, 'content2' => inheritance::CONTENT]
            );
            foreach ($counted as $count) {
                $bymenu[(int)$count->contextid][$count->menu] = [(int)$count->nodes, (int)$count->moved > 0];
            }
            $counted->close();
        }

        // The contexts of the page and the ones around them, their courses and their categories, read at once for the page.
        $ids = [];
        foreach ($records as $record) {
            $ids[] = (int)$record->contextid;
            $path = array_filter(explode('/', (string)$record->path));
            array_push($ids, ...array_map('intval', $path));
        }
        $ids = array_values(array_unique($ids));
        $courseids = [];
        $categoryids = [];
        if ($ids) {
            \context_helper::preload_contexts_by_id($ids);
            foreach ($ids as $id) {
                $context = \context::instance_by_id($id, IGNORE_MISSING);
                if ($context instanceof \context_course) {
                    $courseids[] = (int)$context->instanceid;
                } else if ($context instanceof \context_coursecat) {
                    $categoryids[] = (int)$context->instanceid;
                }
            }
        }
        $courses = $courseids ? $DB->get_records_list('course', 'id', $courseids, '', 'id, fullname') : [];
        $categories = $categoryids ? \core_course_category::get_many($categoryids) : [];

        $rows = [];
        foreach ($records as $record) {
            $scope = context_scope::from_id((int)$record->contextid);
            if ($scope === null) {
                continue;
            }
            $navigations = [];
            $nodes = 0;
            foreach ($bymenu[(int)$record->contextid] ?? [] as $menukey => [$count, $ordered]) {
                $nodes += $count;
                $menu = menu_manager::get_menu($menukey);
                if ($menu !== null) {
                    $navigations[] = [
                        'name' => $menu->get_short_name(),
                        'count' => $count,
                        'ordered' => $ordered,
                        'changes' => self::changes($count, $ordered),
                        'url' => $scope->url($menukey)->out(false),
                    ];
                }
            }
            $rows[] = [
                'contextid' => (int)$record->contextid,
                'name' => $scope->name(),
                'path' => self::path_of($scope->context(), $courses, $categories),
                'kind' => $scope->kind(),
                'icon' => $scope->is_activity() ? 'monologo' : ($scope->is_course() ? 'i/course' : 'i/withsubcat'),
                'component' => $scope->is_activity() ? 'mod_' . $scope->cm()->modname : 'core',
                'total' => $nodes,
                'navigations' => $navigations,
                'url' => $scope->url()->out(false),
            ];
        }
        return ['total' => $total, 'counts' => $counts, 'rows' => $rows];
    }

    /**
     * Says what a context changes in a navigation.
     *
     * @param int $count Nodes it changes or adds.
     * @param bool $ordered Whether it has an order of its own.
     * @return string[] A text for each kind of change.
     */
    private static function changes(int $count, bool $ordered): array {
        $changes = [];
        if ($count > 0) {
            $changes[] = $count === 1 ? get_string('exceptions_node', 'local_extendednav')
                : get_string('exceptions_nodes', 'local_extendednav', $count);
        }
        if ($ordered) {
            $changes[] = get_string('exceptions_order', 'local_extendednav');
        }
        return $changes;
    }

    /**
     * The conditions of the search.
     *
     * @param string $search Text to find.
     * @return array The SQL and its parameters.
     */
    private static function where(string $search): array {
        global $DB;

        // The preferences each user arranges are theirs, opened from that user, and never listed here.
        $where = 'n.contextid <> 0 AND ctx.contextlevel <> :leveluser';
        $params = ['leveluser' => CONTEXT_USER];
        if ($search !== '') {
            $where .= ' AND (' . $DB->sql_like('c.fullname', ':s1', false, false)
                . ' OR ' . $DB->sql_like('c.shortname', ':s2', false, false)
                . ' OR ' . $DB->sql_like('cc.name', ':s3', false, false) . ')';
            $like = '%' . $DB->sql_like_escape($search) . '%';
            $params += ['s1' => $like, 's2' => $like, 's3' => $like];
        }
        return [$where, $params];
    }

    /**
     * The categories around a context, from the top, and the course of an activity, for the line under its name.
     *
     * @param \context $context A category, a course or an activity.
     * @param \stdClass[] $courses The courses of the page, by id.
     * @param \core_course_category[] $categories The categories of the page, by id.
     * @return string
     */
    private static function path_of(\context $context, array $courses, array $categories): string {
        $names = [];
        foreach ($context->get_parent_contexts() as $parent) {
            if ($parent->contextlevel === CONTEXT_COURSE && isset($courses[$parent->instanceid])) {
                $names[] = format_string($courses[$parent->instanceid]->fullname, true, ['context' => $parent]);
            } else if ($parent->contextlevel === CONTEXT_COURSECAT && isset($categories[$parent->instanceid])) {
                array_unshift($names, $categories[$parent->instanceid]->get_formatted_name());
            }
        }
        return implode(' / ', $names);
    }
}
