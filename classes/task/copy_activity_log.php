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

use local_extendednav\local\node\log;

/**
 * Copies to the log of the plugin the entries it has in the standard log of Moodle, from before it kept its own.
 *
 * The standard log has no index on the component. The events of the nodes are of the whole site, so the task reads the entries that
 * are in no course, through the index on the course and the time, one day at a time and from the newest to the oldest: the log of
 * a site of any size is read in small pieces. The entries of a day and how far the task got are saved together, so a run that
 * stops halfway neither loses nor repeats any. A run takes some minutes at most and leaves the rest to another one. The standard
 * log is only read.
 *
 * @package    local_extendednav
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class copy_activity_log extends \core\task\adhoc_task {
    /** @var string Setting with the time the entries are still to be copied up to; there is none once they all are. */
    public const PENDING = 'logcopy_before';

    /** @var int Width of each piece of time read, in seconds. */
    public const WINDOW = DAYSECS;

    /** @var int Entries written at once. */
    public const BATCH = 500;

    /** @var int Seconds a run may take before it leaves the rest to the next one. */
    public const TIME_LIMIT = 300;

    /**
     * Returns the name of the task.
     *
     * @return string
     */
    public function get_name(): string {
        return get_string('task_copy_activity_log', 'local_extendednav');
    }

    /**
     * Asks for the entries before a time to be copied.
     *
     * @param int $before The plugin keeps its own entries from this time on.
     */
    public static function start(int $before): void {
        global $DB;

        if ($DB->get_manager()->table_exists('logstore_standard_log')) {
            set_config(self::PENDING, $before, 'local_extendednav');
            \core\task\manager::queue_adhoc_task(new self(), true);
        }
    }

    /**
     * Whether some entries are still to be copied.
     *
     * @return bool
     */
    public static function is_pending(): bool {
        return (int)get_config('local_extendednav', self::PENDING) > 0;
    }

    /**
     * Copies entries while the time of the run lasts, and leaves the rest to another run.
     */
    public function execute(): void {
        mtrace('Activity log of the navigation: ' . self::copy(time() + self::TIME_LIMIT) . ' entries copied.');
        if (self::is_pending()) {
            \core\task\manager::queue_adhoc_task(new self());
        }
    }

    /**
     * Copies the entries, a day at a time, from the newest to the oldest.
     *
     * @param int $until The run stops after this time, and the next one goes on from there.
     * @return int Entries copied.
     */
    public static function copy(int $until = PHP_INT_MAX): int {
        global $DB;

        $to = (int)get_config('local_extendednav', self::PENDING);
        if ($to <= 0) {
            return 0;
        }
        // The oldest entry of the log, read from the index on the time; the ones the clean-up would delete are not copied.
        $oldest = $DB->get_manager()->table_exists('logstore_standard_log')
            ? (int)$DB->get_field_sql('SELECT MIN(timecreated) FROM {logstore_standard_log}') : 0;
        $oldest = $oldest === 0 ? $to : max($oldest, clean_activity_log::keeps_from());

        $copied = 0;
        while ($to > $oldest && time() < $until) {
            $from = max($to - self::WINDOW, $oldest);
            $transaction = $DB->start_delegated_transaction();
            $copied += self::copy_between($from, $to);
            set_config(self::PENDING, $from, 'local_extendednav');
            $transaction->allow_commit();
            $to = $from;
        }
        if ($to <= $oldest) {
            unset_config(self::PENDING, 'local_extendednav');
        }
        return $copied;
    }

    /**
     * Copies the entries of a piece of time.
     *
     * @param int $from Its start, included.
     * @param int $to Its end, not included.
     * @return int Entries copied.
     */
    private static function copy_between(int $from, int $to): int {
        global $DB;

        $records = $DB->get_recordset_sql(
            'SELECT id, action, objectid, userid, timecreated, ip, other
               FROM {logstore_standard_log}
              WHERE courseid = 0 AND anonymous = 0 AND timecreated >= :from AND timecreated < :to AND component = :component
           ORDER BY timecreated, id',
            ['from' => $from, 'to' => $to, 'component' => 'local_extendednav']
        );
        $copied = 0;
        $entries = [];
        foreach ($records as $record) {
            $other = \logstore_standard\log\store::decode_other($record->other);
            if (!is_array($other) || !in_array($record->action, log::ACTIONS, true)) {
                continue;
            }
            $entries[] = log::entry(
                $record->action,
                (int)$record->objectid,
                (int)$record->userid,
                (int)$record->timecreated,
                (string)$record->ip,
                $other
            );
            if (count($entries) === self::BATCH) {
                $DB->insert_records(log::TABLE, $entries);
                $copied += count($entries);
                $entries = [];
            }
        }
        $records->close();
        if ($entries) {
            $DB->insert_records(log::TABLE, $entries);
        }
        return $copied + count($entries);
    }
}
