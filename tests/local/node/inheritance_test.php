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

use local_extendednav\external\change_nodes;
use local_extendednav\external\get_nodes;
use local_extendednav\external\manage_navigation;
use local_extendednav\local\io\exporter;
use local_extendednav\local\io\importer;
use local_extendednav\local\io\scope;
use local_extendednav\local\listing\exceptions;
use local_extendednav\local\listing\nodes;
use local_extendednav\menu_manager;
use local_extendednav\task\settle_exceptions;

#[\PHPUnit\Framework\Attributes\CoversClass(inheritance::class)]
#[\PHPUnit\Framework\Attributes\CoversClass(manager::class)]
#[\PHPUnit\Framework\Attributes\CoversClass(settle_exceptions::class)]
/**
 * Tests of what a category or a course keeps following from around it, and of what counts as an exception.
 *
 * @package    local_extendednav
 * @category   test
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 * @covers     \local_extendednav\local\node\inheritance
 * @covers     \local_extendednav\local\node\manager
 * @covers     \local_extendednav\task\settle_exceptions
 */
final class inheritance_test extends \advanced_testcase {
    /**
     * Records five nodes of the navigation of the courses and makes a course in a category.
     *
     * @return int[] The contexts of the course and of its category.
     */
    private function prepare(): array {
        $this->resetAfterTest();
        $this->setAdminUser();
        scope::reset();
        $seen = [];
        foreach (['one', 'two', 'three', 'four', 'five'] as $key) {
            $seen[$key] = (object)['text' => ucfirst($key), 'action' => '/' . $key . '/'];
        }
        menu_manager::get_menu('course')->record_seen($seen);
        $category = $this->getDataGenerator()->create_category(['name' => 'Sciences']);
        $course = $this->getDataGenerator()->create_course(['category' => $category->id, 'shortname' => 'PHY']);
        return [
            (int)\context_course::instance($course->id)->id,
            (int)\context_coursecat::instance($category->id)->id,
        ];
    }

    /**
     * Returns the keys a context shows, in order.
     *
     * @param int $contextid Context id, 0 for the site.
     * @return string[]
     */
    private function order(int $contextid): array {
        return array_keys(nodes::get_scope_nodes('course', $contextid));
    }

    /**
     * Changes the title of a node of the site.
     *
     * @param string $nodekey Node key.
     * @param string $title Title.
     */
    private function rename_on_the_site(string $nodekey, string $title): void {
        manager::update((object)['id' => repository::get_menu_nodes_by_key('course')[$nodekey]->id, 'title' => $title]);
    }

    /**
     * Counts the rows of a context.
     *
     * @param int $contextid Context id.
     * @return int
     */
    private function count_rows(int $contextid): int {
        global $DB;

        return $DB->count_records('local_extendednav', ['contextid' => $contextid]);
    }

    /**
     * Returns what the overview says of a context in the navigation of the courses.
     *
     * @param int $contextid Context id.
     * @return string[]|null The kinds of change, or null when the context is not listed.
     */
    private function overview(int $contextid): ?array {
        $row = array_column(exceptions::get()['rows'], null, 'contextid')[$contextid] ?? null;
        return $row === null ? null : $row['navigations'][0]['changes'];
    }

    /**
     * Writes rows as the versions up to 2.1.0 did: whole copies of the nodes the context saw, numbered.
     *
     * @param int $contextid Context id.
     * @param array $changes Fields each copy changes, by node key, in the order of the rows.
     * @param bool $numbered Whether an order was saved, which numbered them; otherwise each copy kept the number it had.
     */
    private function copy_as_before(int $contextid, array $changes, bool $numbered): void {
        global $DB;

        $seen = nodes::get_scope_nodes('course', $contextid);
        $position = 0;
        foreach ($changes as $nodekey => $fields) {
            $row = isset($seen[$nodekey]) ? clone $seen[$nodekey] : manager::prepare(['nodekey' => $nodekey], 'course');
            unset($row->id);
            $row = (object)($fields + ['contextid' => $contextid, 'inherits' => 0, 'timecreated' => 1, 'timemodified' => 1]
                + (array)$row + ['sortorder' => 99]);
            $row->sortorder = $numbered ? $position++ : $row->sortorder;
            $DB->insert_record('local_extendednav', $row);
        }
        repository::purge();
    }

    /**
     * A node hidden and shown again is as the site has it: the course is no exception, whatever the node kept, unused.
     */
    public function test_a_node_shown_again_is_no_exception(): void {
        [$course] = $this->prepare();

        manager::set_visibility('course', $course, ['two'], access::VISIBILITY_HIDDEN, 1);
        $this->assertSame(['1 node'], $this->overview($course));
        manager::set_visibility('course', $course, ['two'], access::VISIBILITY_ALL);

        $this->assertSame(0, $this->count_rows($course));
        $this->assertNull($this->overview($course));

        manager::set_visibility('course', $course, ['two'], access::VISIBILITY_ALL);
        $this->assertSame(0, $this->count_rows($course), 'Showing a node already shown changes nothing.');
    }

    /**
     * A node the course changes keeps the place it has, and the others follow the site.
     */
    public function test_a_changed_node_keeps_its_place(): void {
        [$course] = $this->prepare();

        manager::set_visibility('course', $course, ['three'], access::VISIBILITY_HIDDEN);

        $this->assertSame(['one', 'two', 'three', 'four', 'five'], $this->order($course));
        manager::move('course', 0, 'three', -1);
        $this->assertSame(['one', 'three', 'two', 'four', 'five'], $this->order($course), 'It moves with the site.');
        $this->assertSame(access::VISIBILITY_HIDDEN, (int)nodes::get_scope_nodes('course', $course)['three']->visibility);
        $this->assertFalse(nodes::get('course', $course)['ownorder']);
    }

    /**
     * Moving one node changes the order and no node: they all keep following the site.
     */
    public function test_moving_a_node_changes_only_the_order(): void {
        [$course] = $this->prepare();

        manager::move('course', $course, 'five', -1);

        $this->assertSame(['one', 'two', 'three', 'five', 'four'], $this->order($course));
        $this->assertSame(['Order changed'], $this->overview($course));
        $list = nodes::get('course', $course);
        $this->assertTrue($list['ownorder']);
        $this->assertSame([], array_filter(array_column($list['rows'], 'exception')));

        $this->rename_on_the_site('one', 'Start');
        $this->assertSame('Start', nodes::get_scope_nodes('course', $course)['one']->title);

        manager::move('course', $course, 'five', 1);
        $this->assertSame(0, $this->count_rows($course), 'Back in its place, nothing is left.');
        $this->assertNull($this->overview($course));
    }

    /**
     * The order and the nodes are two changes: each is made and undone without the other.
     */
    public function test_the_order_and_the_nodes_are_apart(): void {
        [$course] = $this->prepare();
        manager::place('course', $course, ['five'], 'one');
        manager::set_visibility('course', $course, ['two'], access::VISIBILITY_HIDDEN);
        $moved = ['five', 'one', 'two', 'three', 'four'];

        $this->assertSame($moved, $this->order($course));
        $this->assertSame(['1 node', 'Order changed'], $this->overview($course));

        $this->assertSame(1, change_nodes::delete('course', $course, ['two'])['count']);
        $this->assertSame(access::VISIBILITY_ALL, (int)nodes::get_scope_nodes('course', $course)['two']->visibility);
        $this->assertSame($moved, $this->order($course), 'A node goes back to the site and keeps its place.');

        manager::set_visibility('course', $course, ['two'], access::VISIBILITY_HIDDEN);
        $this->assertSame(1, change_nodes::reset_order('course', $course)['count']);
        $this->assertSame(['one', 'two', 'three', 'four', 'five'], $this->order($course));
        $this->assertSame(access::VISIBILITY_HIDDEN, (int)nodes::get_scope_nodes('course', $course)['two']->visibility);
        $this->assertSame(['1 node'], $this->overview($course));
        $this->assertSame(0, change_nodes::reset_order('course', $course)['count']);
    }

    /**
     * The site has no order to go back to.
     */
    public function test_the_site_inherits_no_order(): void {
        $this->prepare();

        $this->expectException(\invalid_parameter_exception::class);
        change_nodes::reset_order('course', 0);
    }

    /**
     * Whoever may not order the nodes of a course cannot take its order away.
     */
    public function test_resetting_the_order_takes_the_capability(): void {
        [$course] = $this->prepare();
        $this->setUser($this->getDataGenerator()->create_user());

        $this->expectException(\moodle_exception::class);
        change_nodes::reset_order('course', $course);
    }

    /**
     * A course follows the order of its category until it has its own, and a node only the course has counts as one node.
     */
    public function test_a_category_and_a_node_of_the_course(): void {
        [$course, $category] = $this->prepare();
        manager::move('course', $category, 'two', -1);
        $this->assertSame(['two', 'one', 'three', 'four', 'five'], $this->order($course));
        $this->assertNull($this->overview($course));

        $saved = manage_navigation::save_node('course', $course, 'lab', ['title' => 'Laboratory', 'url' => '/lab.php']);
        $this->assertTrue($saved['created']);
        $this->assertSame(['1 node'], $this->overview($course));

        manager::place('course', $course, ['lab'], '');
        $this->assertSame(['two', 'one', 'three', 'four', 'five', 'lab'], $this->order($course));
        $this->assertSame(['1 node', 'Order changed'], $this->overview($course));
        $this->assertSame(['Order changed'], $this->overview($category));
    }

    /**
     * Saving the form of a node without changing it makes no exception, and undoing a change by hand takes it away.
     */
    public function test_saving_a_node_as_it_is(): void {
        [$course] = $this->prepare();

        $saved = manage_navigation::save_node('course', $course, 'one');
        $this->assertFalse($saved['created']);
        $this->assertSame(0, $this->count_rows($course));

        $this->assertTrue(manage_navigation::save_node('course', $course, 'one', ['title' => 'Start'])['created']);
        $this->assertSame('Start', nodes::get_scope_nodes('course', $course)['one']->title);
        $this->assertFalse(manage_navigation::save_node('course', $course, 'one', ['title' => ''])['created']);
        $this->assertSame(0, $this->count_rows($course));

        manager::move('course', $course, 'five', -1);
        $this->assertTrue(manage_navigation::save_node('course', $course, 'one', ['title' => 'Start'])['created']);
        $this->assertSame(['one', 'two', 'three', 'five', 'four'], $this->order($course));
        $this->assertSame(['1 node', 'Order changed'], $this->overview($course));
    }

    /**
     * A change made on purpose stays when the site makes the same one, so it is still there if the site goes back.
     */
    public function test_a_change_the_site_makes_too_stays(): void {
        [$course] = $this->prepare();
        manager::set_visibility('course', $course, ['two'], access::VISIBILITY_HIDDEN);
        manager::set_visibility('course', 0, ['two'], access::VISIBILITY_HIDDEN);
        manager::set_visibility('course', $course, ['three'], access::VISIBILITY_HIDDEN);
        manager::set_visibility('course', 0, ['two'], access::VISIBILITY_ALL);

        $this->assertSame(access::VISIBILITY_HIDDEN, (int)nodes::get_scope_nodes('course', $course)['two']->visibility);
    }

    /**
     * What the versions up to 2.1.0 left: a copy of each node after moving one, and the copy of a node hidden and shown again.
     */
    public function test_the_copies_of_before_are_settled(): void {
        [$moved, $category] = $this->prepare();
        $new = fn(): int => (int)\context_course::instance($this->getDataGenerator()->create_course()->id)->id;
        $hidden = ['visibility' => access::VISIBILITY_HIDDEN];

        // One node moved and another hidden; one hidden and shown; one hidden; a node of the course moved to the third place.
        $this->copy_as_before($moved, ['one' => [], 'three' => [], 'two' => $hidden, 'four' => [], 'five' => []], true);
        $shown = $new();
        $this->copy_as_before($shown, ['three' => []], false);
        $hides = $new();
        $this->copy_as_before($hides, ['three' => $hidden], false);
        $owns = $new();
        $lab = ['title' => 'Laboratory', 'url' => '/lab.php'];
        $this->copy_as_before($owns, ['one' => [], 'two' => [], 'lab' => $lab, 'three' => [], 'four' => [], 'five' => []], true);
        $back = $new();
        $this->copy_as_before($back, ['one' => [], 'two' => [], 'three' => [], 'four' => [], 'five' => []], true);
        $this->copy_as_before($category, ['four' => []], false);
        // A copy from before the site changed the node cannot be told from a change of the course.
        $old = $new();
        $this->copy_as_before($old, ['one' => ['title' => 'Old title'], 'two' => []], false);

        settle_exceptions::start();
        ob_start();
        $this->runAdhocTasks(settle_exceptions::class);
        ob_end_clean();

        $this->assertSame(['1 node', 'Order changed'], $this->overview($moved));
        $this->assertSame(['one', 'three', 'two', 'four', 'five'], $this->order($moved));
        $this->assertNull($this->overview($shown));
        $this->assertSame(['1 node'], $this->overview($hides));
        $this->assertSame(['one', 'two', 'three', 'four', 'five'], $this->order($hides));
        $this->assertSame(['1 node', 'Order changed'], $this->overview($owns));
        $this->assertSame(['one', 'two', 'lab', 'three', 'four', 'five'], $this->order($owns));
        $this->assertNull($this->overview($back));
        $this->assertNull($this->overview($category));
        $this->assertSame(['1 node'], $this->overview($old));

        $this->rename_on_the_site('one', 'Start');
        $this->assertSame('Start', nodes::get_scope_nodes('course', $moved)['one']->title, 'It follows the site again.');

        $scopes = array_map(static fn(int $id): array => ['course', $id], [$moved, $shown, $hides, $owns, $back, $old]);
        $this->assertSame(0, inheritance::settle($scopes), 'Done once, there is nothing left to do.');
    }

    /**
     * The task also deletes what is left of the contexts deleted before the plugin did it.
     */
    public function test_the_contexts_deleted_before(): void {
        global $DB;

        [$contextid] = $this->prepare();
        $this->copy_as_before($contextid, ['one' => ['title' => 'Other title']], false);
        $DB->insert_record('local_extendednav', ['menu' => 'course', 'nodekey' => 'one', 'contextid' => $contextid + 100000]);

        settle_exceptions::start();
        $this->expectOutputRegex('/1 rows of deleted contexts removed/');
        $this->runAdhocTasks(settle_exceptions::class);

        $rows = $DB->get_fieldset_select('local_extendednav', 'contextid', 'contextid <> 0');
        $this->assertSame([$contextid], array_map('intval', $rows));
    }

    /**
     * A context the task has not reached yet is settled by the first change made in it.
     */
    public function test_a_change_settles_its_context(): void {
        [$course] = $this->prepare();
        $this->copy_as_before($course, ['two' => [], 'one' => [], 'three' => [], 'four' => [], 'five' => []], true);

        manager::set_visibility('course', $course, ['three'], access::VISIBILITY_HIDDEN);

        $this->assertSame(['1 node', 'Order changed'], $this->overview($course));
        $this->assertSame(['two', 'one', 'three', 'four', 'five'], $this->order($course));
    }

    /**
     * The queries that settle many courses do not grow with them.
     */
    public function test_settling_many_courses_takes_few_queries(): void {
        global $DB;

        $this->prepare();
        $measure = function (int $count) use ($DB): int {
            $scopes = [];
            for ($i = 0; $i < $count; $i++) {
                $context = \context_course::instance($this->getDataGenerator()->create_course()->id);
                $this->copy_as_before($context->id, ['two' => [], 'one' => [], 'three' => []], true);
                $scopes[] = ['course', $context->id];
            }
            \context_helper::reset_caches();
            $before = $DB->perf_get_queries();
            $this->assertSame(3 * $count, inheritance::settle($scopes));
            return $DB->perf_get_queries() - $before;
        };

        $few = $measure(2);
        $this->assertLessThanOrEqual($few + 2, $measure(20));
    }

    /**
     * A file says what its nodes inherit, and comes back as it was.
     */
    public function test_a_file_keeps_the_order_and_the_nodes_apart(): void {
        global $DB;

        [$course] = $this->prepare();
        manager::move('course', $course, 'five', -1);
        manager::set_visibility('course', $course, ['two'], access::VISIBILITY_HIDDEN);
        $order = $this->order($course);
        $file = \local_extendednav\yaml::parse(exporter::export_file(['course'], [$course]));
        $DB->delete_records('local_extendednav', ['contextid' => $course]);
        repository::purge();

        $result = (new importer('course', true))->import($file['nodes']);

        $this->assertSame([], $result['errors']);
        $this->assertSame($order, $this->order($course));
        $this->assertSame(['1 node', 'Order changed'], $this->overview($course));
        $this->rename_on_the_site('one', 'Start');
        $this->assertSame('Start', nodes::get_scope_nodes('course', $course)['one']->title);
    }

    /**
     * The nodes of the whole site, given to a course from a file, leave it as it was, as they change nothing.
     */
    public function test_a_file_of_the_site_given_to_a_course(): void {
        [$course] = $this->prepare();
        $file = \local_extendednav\yaml::parse(exporter::export_file(['course']));

        $result = (new importer('course', true, [$course]))->import($file['nodes']);

        $this->assertSame([], $result['errors']);
        $this->assertNull($this->overview($course));
    }

    /**
     * The list of the nodes says whether the order is of the course, in the form of the description.
     */
    public function test_the_list_says_the_order_is_its_own(): void {
        [$course] = $this->prepare();
        $list = fn(): array => \core_external\external_api::clean_returnvalue(
            get_nodes::execute_returns(),
            get_nodes::execute('course', $course)
        );

        $this->assertFalse($list()['ownorder']);
        manager::move('course', $course, 'five', -1);
        $this->assertTrue($list()['ownorder']);
        $described = \core_external\external_api::clean_returnvalue(
            \local_extendednav\external\get_exceptions::execute_returns(),
            \local_extendednav\external\get_exceptions::execute()
        );
        $this->assertTrue($described['rows'][0]['navigations'][0]['ordered']);
        $this->assertSame(0, $described['rows'][0]['total']);
    }
}
