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

#[\PHPUnit\Framework\Attributes\CoversClass(\local_extendednav\task\clean_activity_log::class)]
/**
 * Tests for the task that cleans the activity log.
 *
 * @package    local_extendednav
 * @category   test
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 * @covers     \local_extendednav\task\clean_activity_log
 */
final class clean_activity_log_test extends \advanced_testcase {
    /**
     * Writes entries, as old as asked.
     *
     * @param int[] $days How many days old each entry is.
     */
    private function log(array $days): void {
        global $DB;

        $DB->insert_records(log::TABLE, array_map(
            static fn(int $age): \stdClass => log::entry('updated', 1, 2, time() - $age * DAYSECS, '', ['menu' => 'primary']),
            $days
        ));
    }

    /**
     * Only the entries older than the retention are deleted, and only while the clean-up is on.
     */
    public function test_old_entries_are_deleted(): void {
        global $DB;

        $this->resetAfterTest();
        $this->log([400, 380, 101, 99, 1]);
        set_config(clean_activity_log::RETENTION, 100 * DAYSECS, 'local_extendednav');
        $task = new clean_activity_log();

        $task->execute();
        $this->assertSame(5, $DB->count_records(log::TABLE), 'While the clean-up is off nothing is deleted.');

        set_config(clean_activity_log::ENABLED, 1, 'local_extendednav');
        $this->expectOutputRegex('/3 entries deleted/');
        $task->execute();
        $this->assertSame(2, $DB->count_records(log::TABLE));
        $this->assertSame(0, clean_activity_log::clean(clean_activity_log::keeps_from()));
    }

    /**
     * The task is off until the clean-up is turned on, and goes off again with it.
     */
    public function test_the_task_follows_the_settings(): void {
        $this->resetAfterTest();
        $task = fn() => \core\task\manager::get_scheduled_task(clean_activity_log::class);
        $this->assertTrue($task()->get_disabled(), 'It starts off.');

        set_config(clean_activity_log::ENABLED, 1, 'local_extendednav');
        set_config(clean_activity_log::RETENTION, 2 * WEEKSECS, 'local_extendednav');
        clean_activity_log::sync();
        $this->assertFalse($task()->get_disabled());

        set_config(clean_activity_log::ENABLED, 0, 'local_extendednav');
        clean_activity_log::sync();
        $this->assertTrue($task()->get_disabled());
    }
}
