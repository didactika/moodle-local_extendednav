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

namespace local_extendednav\external;

use core_external\external_api;
use local_extendednav\local\node\manager;

#[\PHPUnit\Framework\Attributes\CoversClass(\local_extendednav\external\get_kinds::class)]
#[\PHPUnit\Framework\Attributes\CoversClass(\local_extendednav\local\listing\kinds::class)]
/**
 * Tests for the list of the kinds of activity.
 *
 * @package    local_extendednav
 * @category   test
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 * @covers     \local_extendednav\external\get_kinds
 * @covers     \local_extendednav\local\listing\kinds
 */
final class get_kinds_test extends \advanced_testcase {
    /**
     * The kinds the site uses come first, with their use and what the site changes, and the rest follow.
     */
    public function test_the_kinds_in_use_come_first(): void {
        $this->resetAfterTest();
        $this->setAdminUser();
        $course = $this->getDataGenerator()->create_course();
        $this->getDataGenerator()->create_module('wiki', ['course' => $course->id]);
        $this->getDataGenerator()->create_module('wiki', ['course' => $course->id]);
        manager::create(manager::prepare(['nodekey' => 'help', 'title' => 'Help', 'url' => '/my/'], 'mod_wiki'));

        $result = external_api::clean_returnvalue(get_kinds::execute_returns(), get_kinds::execute());

        $first = $result['rows'][0];
        $this->assertSame('mod_wiki', $first['key']);
        $this->assertSame(2, $first['activities']);
        $this->assertSame([['label' => get_string('kinds_added', 'local_extendednav', 1)]], $first['changes']);
        $this->assertNotSame('', $first['lastchange']);
        $this->assertStringContainsString('/local/extendednav/manage.php?menu=mod_wiki', $first['url']);
        $this->assertSame(0, $result['rows'][1]['activities']);
        $this->assertStringContainsString('/local/extendednav/activity.php', get_kinds::execute('activity')['rows'][0]['url']);
    }

    /**
     * The list comes in pages that together have every kind once, or whole when no size is asked for.
     */
    public function test_the_pages(): void {
        $this->resetAfterTest();
        $this->setAdminUser();

        $all = get_kinds::execute('manage', '', 0, 0);
        $this->assertCount($all['total'], $all['rows']);
        $this->assertGreaterThan(12, $all['total']);
        $this->assertCount(12, get_kinds::execute()['rows']);

        $keys = [];
        for ($page = 0; $page * 10 < $all['total']; $page++) {
            $result = get_kinds::execute('manage', '', $page, 10);
            $this->assertSame($all['total'], $result['total']);
            array_push($keys, ...array_column($result['rows'], 'key'));
        }
        $this->assertSame(array_column($all['rows'], 'key'), $keys);
    }

    /**
     * The search finds a kind by words of its name, whatever their case and accents.
     */
    public function test_the_search(): void {
        $this->resetAfterTest();
        $this->setAdminUser();

        $this->assertSame(['mod_forum'], array_column(get_kinds::execute('manage', ' FÓRUM ')['rows'], 'key'));
        $nothing = get_kinds::execute('manage', 'nothing like this');
        $this->assertSame(0, $nothing['total']);
        $this->assertSame([], $nothing['rows']);
    }

    /**
     * A page the plugin does not have is refused.
     */
    public function test_what_a_kind_opens_is_checked(): void {
        $this->resetAfterTest();
        $this->setAdminUser();

        $this->expectException(\invalid_parameter_exception::class);
        get_kinds::execute('elsewhere');
    }

    /**
     * Whoever may not manage the navigation cannot read the list.
     */
    public function test_the_capability_is_required(): void {
        $this->resetAfterTest();
        $this->setUser($this->getDataGenerator()->create_user());

        $this->expectException(\required_capability_exception::class);
        get_kinds::execute();
    }
}
