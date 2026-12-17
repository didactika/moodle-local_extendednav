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

namespace local_extendednav\privacy;

use core_privacy\local\request\approved_contextlist;
use core_privacy\local\request\approved_userlist;
use core_privacy\local\request\userlist;
use core_privacy\local\request\writer;
use local_extendednav\local\node\log;
use local_extendednav\local\node\manager;

#[\PHPUnit\Framework\Attributes\CoversClass(\local_extendednav\privacy\provider::class)]
/**
 * Tests for what the privacy API does with the activity log. The preferences of a user are tested with their navigation.
 *
 * @package    local_extendednav
 * @category   test
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 * @covers     \local_extendednav\privacy\provider
 */
final class provider_test extends \core_privacy\tests\provider_testcase {
    /**
     * Creates a node as a user.
     *
     * @param string $key Key of the node.
     * @return \stdClass The user.
     */
    private function author(string $key): \stdClass {
        global $DB;

        $user = $this->getDataGenerator()->create_user();
        $this->setUser($user);
        manager::create(manager::prepare(['nodekey' => $key, 'title' => $key, 'url' => '/my/'], 'primary'));
        $DB->set_field(log::TABLE, 'ip', '192.0.2.1', ['userid' => $user->id]);
        return $user;
    }

    /**
     * The changes a user made are listed and exported.
     */
    public function test_the_changes_of_a_user_are_exported(): void {
        $this->resetAfterTest();
        $user = $this->author('help');
        $this->author('other');
        $site = \context_system::instance();

        $contextids = array_map('intval', provider::get_contexts_for_userid((int)$user->id)->get_contextids());
        $this->assertSame([(int)$site->id], $contextids);
        $userlist = new userlist($site, 'local_extendednav');
        provider::get_users_in_context($userlist);
        $this->assertCount(2, $userlist);

        $this->export_context_data_for_user((int)$user->id, $site, 'local_extendednav');
        $data = writer::with_context($site)->get_data([get_string('pluginname', 'local_extendednav'),
            get_string('activity_log', 'local_extendednav')]);
        $this->assertCount(1, $data->changes);
        $this->assertSame('help', $data->changes[0]->item);
        $this->assertSame('192.0.2.1', $data->changes[0]->ip);
    }

    /**
     * Deleting the data of a user keeps the entries of the log, without the user and their address.
     */
    public function test_a_user_is_taken_off_the_log(): void {
        global $DB;

        $this->resetAfterTest();
        $one = $this->author('one');
        $two = $this->author('two');
        $three = $this->author('three');
        $site = \context_system::instance();

        provider::delete_data_for_user(new approved_contextlist($one, 'local_extendednav', [$site->id]));
        $this->assertSame([], $DB->get_records(log::TABLE, ['userid' => $one->id]));
        $entry = $DB->get_record(log::TABLE, ['nodekey' => 'one'], '*', MUST_EXIST);
        $this->assertSame(0, (int)$entry->userid);
        $this->assertNull($entry->ip);

        provider::delete_data_for_users(new approved_userlist($site, 'local_extendednav', [$two->id]));
        $this->assertFalse($DB->record_exists(log::TABLE, ['userid' => $two->id]));
        $this->assertTrue($DB->record_exists(log::TABLE, ['userid' => $three->id]));

        provider::delete_data_for_all_users_in_context($site);
        $this->assertSame(0, $DB->count_records_select(log::TABLE, 'userid > 0 OR ip IS NOT NULL'));
        $this->assertSame(3, $DB->count_records(log::TABLE));
    }
}
