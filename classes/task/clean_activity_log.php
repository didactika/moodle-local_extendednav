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

namespace local_extendednav\task;

use local_extendednav\local\node\log;

/**
 * Deletes the entries of the activity log of the plugin older than the site keeps them.
 *
 * The entries are in the table of the plugin, which has an index on the time. The events that the log of Moodle keeps of the same
 * changes follow the retention of that log.
 *
 * @package    local_extendednav
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class clean_activity_log extends \core\task\scheduled_task {
    /** @var string Setting that turns the clean-up on. */
    public const ENABLED = 'logretention_enabled';

    /** @var string Setting that keeps how long the entries are kept, in seconds. */
    public const RETENTION = 'logretention';

    /**
     * Returns the name of the task.
     *
     * @return string
     */
    public function get_name(): string {
        return get_string('task_clean_activity_log', 'local_extendednav');
    }

    /**
     * Whether the clean-up is on and keeps the entries for some time.
     *
     * @return bool
     */
    public static function is_wanted(): bool {
        return (bool)get_config('local_extendednav', self::ENABLED) && (int)get_config('local_extendednav', self::RETENTION) > 0;
    }

    /**
     * Turns the task on or off as the settings ask, so it only runs while the clean-up is on.
     */
    public static function sync(): void {
        $task = \core\task\manager::get_scheduled_task(self::class);
        if (!$task) {
            return;
        }
        $disabled = !self::is_wanted();
        if ($task->get_disabled() !== $disabled) {
            $task->set_disabled($disabled);
            \core\task\manager::configure_scheduled_task($task);
        }
    }

    /**
     * The time from which the entries are kept.
     *
     * @return int The time, or 0 when the clean-up is off and every entry is kept.
     */
    public static function keeps_from(): int {
        return self::is_wanted() ? time() - (int)get_config('local_extendednav', self::RETENTION) : 0;
    }

    /**
     * Deletes the entries older than the retention.
     */
    public function execute(): void {
        if (self::is_wanted()) {
            mtrace('Activity log of the navigation: ' . self::clean(self::keeps_from()) . ' entries deleted.');
        }
    }

    /**
     * Deletes the entries older than a time.
     *
     * @param int $before Entries created before this time are deleted.
     * @return int Entries deleted.
     */
    public static function clean(int $before): int {
        global $DB;

        $deleted = $DB->count_records_select(log::TABLE, 'timecreated < :before', ['before' => $before]);
        if ($deleted > 0) {
            $DB->delete_records_select(log::TABLE, 'timecreated < :before', ['before' => $before]);
        }
        return $deleted;
    }
}
