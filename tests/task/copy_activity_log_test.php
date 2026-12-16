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

use local_extendednav\external\get_activity;
use local_extendednav\local\node\log;

#[\PHPUnit\Framework\Attributes\CoversClass(\local_extendednav\task\copy_activity_log::class)]
#[\PHPUnit\Framework\Attributes\CoversClass(\local_extendednav\local\node\log::class)]
/**
 * Tests for the task that copies the activity log from the log of Moodle.
 *
 * @package    local_extendednav
 * @category   test
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 * @covers     \local_extendednav\task\copy_activity_log
 * @covers     \local_extendednav\local\node\log
 */
final class copy_activity_log_test extends \advanced_testcase {
    /**
     * Writes entries in the standard log of Moodle, as old as asked.
     *
     * @param int[] $days How many days old each entry is.
     * @param array $fields What differs from an entry of a node.
     */
    private function standard(array $days, array $fields = []): void {
        global $DB;

        $DB->insert_records('logstore_standard_log', array_map(static fn(int $age): array => $fields + [
            'eventname' => '\local_extendednav\event\node_updated', 'component' => 'local_extendednav', 'action' => 'updated',
            'target' => 'node', 'objecttable' => 'local_extendednav', 'objectid' => 7, 'crud' => 'u', 'edulevel' => 0,
            'contextid' => SYSCONTEXTID, 'contextlevel' => CONTEXT_SYSTEM, 'contextinstanceid' => 0, 'userid' => 2,
            'courseid' => 0, 'anonymous' => 0, 'ip' => '192.0.2.1', 'timecreated' => time() - $age * DAYSECS,
            'other' => json_encode(['menu' => 'primary', 'nodekey' => 'day' . $age,
                'changes' => [['title', 'Before', 'After']]]),
        ], $days));
    }

    /**
     * Asks for the entries before now to be copied, as the upgrade does.
     */
    private function start(): void {
        set_config(copy_activity_log::PENDING, time(), 'local_extendednav');
        \core\task\manager::queue_adhoc_task(new copy_activity_log(), true);
    }

    /**
     * Empties both logs.
     */
    private function prepare(): void {
        global $DB;

        $this->resetAfterTest();
        $this->setAdminUser();
        $DB->delete_records('logstore_standard_log');
        $DB->delete_records(log::TABLE);
    }

    /**
     * The entries of the plugin are copied once, as they were, and the log of Moodle stays as it is.
     */
    public function test_the_entries_are_copied_once(): void {
        global $DB;

        $this->prepare();
        $this->standard([400, 30, 30, 2]);
        $this->standard([30], ['component' => 'core', 'eventname' => '\core\event\user_loggedin', 'action' => 'loggedin']);
        $this->start();
        // An entry from after the plugin started to keep its own is already there.
        $this->standard([-1]);
        $this->assertTrue(copy_activity_log::is_pending());

        $this->assertSame(4, copy_activity_log::copy());

        $this->assertFalse(copy_activity_log::is_pending());
        $this->assertSame(6, $DB->count_records('logstore_standard_log'), 'The log of Moodle is only read.');
        $result = get_activity::execute('primary');
        $this->assertSame(['day2', 'day30', 'day30', 'day400'], array_column($result['rows'], 'nodekey'));
        $this->assertSame('192.0.2.1', $result['rows'][0]['ip']);
        $this->assertSame(fullname(get_admin()), $result['rows'][0]['user']);
        $this->assertSame('After', $result['rows'][0]['changes'][0]['after']);
        $this->assertSame(0, copy_activity_log::copy(), 'There is nothing left to copy.');
    }

    /**
     * A run with no time left copies nothing and asks for another one, which goes on from there.
     */
    public function test_a_run_goes_on_from_the_last_one(): void {
        global $DB;

        $this->prepare();
        $this->standard([40, 3, 1]);
        $this->start();
        $this->assertSame(0, copy_activity_log::copy(time() - 1));
        $this->assertTrue(copy_activity_log::is_pending());

        // As if a run had stopped after the entries of the last two days.
        set_config(copy_activity_log::PENDING, time() - 2 * DAYSECS, 'local_extendednav');
        $this->assertSame(2, copy_activity_log::copy());
        $this->assertFalse($DB->record_exists(log::TABLE, ['nodekey' => 'day1']));
    }

    /**
     * The task ends by itself: it leaves no other one behind when everything is copied.
     */
    public function test_the_task_ends(): void {
        global $DB;

        $this->prepare();
        $this->standard([5]);
        $this->start();
        $this->assertCount(1, \core\task\manager::get_adhoc_tasks(copy_activity_log::class));

        $this->expectOutputRegex('/1 entries copied/');
        $this->runAdhocTasks(copy_activity_log::class);

        $this->assertCount(0, \core\task\manager::get_adhoc_tasks(copy_activity_log::class));
        $this->assertSame(1, $DB->count_records(log::TABLE));
    }

    /**
     * What the clean-up would delete is not copied.
     */
    public function test_the_retention_is_kept(): void {
        global $DB;

        $this->prepare();
        $this->standard([400, 10]);
        set_config(clean_activity_log::ENABLED, 1, 'local_extendednav');
        set_config(clean_activity_log::RETENTION, 100 * DAYSECS, 'local_extendednav');
        $this->start();

        $this->assertSame(1, copy_activity_log::copy());
        $this->assertSame(1, $DB->count_records(log::TABLE));
        $this->assertFalse(copy_activity_log::is_pending());
    }

    /**
     * A day with more entries than are written at once is copied whole.
     */
    public function test_a_day_of_many_entries(): void {
        $this->prepare();
        $this->standard(array_fill(0, copy_activity_log::BATCH + 5, 3));
        $this->start();

        $this->assertSame(copy_activity_log::BATCH + 5, copy_activity_log::copy());
    }
}
