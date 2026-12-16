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

namespace local_extendednav\task;

use local_extendednav\local\node\inheritance;
use local_extendednav\local\node\manager;

/**
 * Finds out what the exceptions made by the versions up to 2.1.0 really change, once, after the upgrade.
 *
 * Those versions copied every node of a navigation into the context that moved one, and kept the copy of a node hidden and shown
 * again. The copies still equal to the node around them are deleted, or left with nothing but their place. The contexts are read
 * from the outermost in, some hundreds at a time, and each group is saved on its own: a run that stops halfway is repeated
 * without harm. Until a context is reached, its pages are as they were. The rows of the contexts deleted since are deleted first.
 *
 * @package    local_extendednav
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class settle_exceptions extends \core\task\adhoc_task {
    /** @var int Navigations of a context settled at once. */
    private const BATCH = 500;

    /**
     * Returns the name of the task.
     *
     * @return string
     */
    public function get_name(): string {
        return get_string('task_settle_exceptions', 'local_extendednav');
    }

    /**
     * Asks for the exceptions to be looked at, when there is any.
     */
    public static function start(): void {
        global $DB;

        if ($DB->record_exists_select('local_extendednav', 'contextid <> 0')) {
            \core\task\manager::queue_adhoc_task(new self(), true);
        }
    }

    /**
     * Looks at every context whose rows do not say yet what they inherit.
     */
    public function execute(): void {
        global $DB;

        $orphans = manager::delete_orphans();
        $scopes = $DB->get_records_sql(
            'SELECT MIN(n.id) AS id, n.menu, n.contextid, ctx.depth
               FROM {local_extendednav} n
               JOIN {context} ctx ON ctx.id = n.contextid
              WHERE n.contextid <> 0
           GROUP BY n.menu, n.contextid, ctx.depth
             HAVING MAX(n.inherits) = 0
           ORDER BY ctx.depth, n.contextid, n.menu'
        );
        $changed = 0;
        foreach (array_chunk($scopes, self::BATCH) as $batch) {
            $changed += inheritance::settle(array_map(
                static fn(\stdClass $scope): array => [$scope->menu, $scope->contextid],
                $batch
            ));
        }
        mtrace('Exceptions of the navigation: ' . $changed . ' rows settled in ' . count($scopes) . ' contexts, '
            . $orphans . ' rows of deleted contexts removed.');
    }
}
