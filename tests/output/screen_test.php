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

namespace local_extendednav\output;

#[\PHPUnit\Framework\Attributes\CoversClass(screen::class)]
/**
 * Tests for the screens drawn with React.
 *
 * @package    local_extendednav
 * @category   test
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 * @covers     \local_extendednav\output\screen
 */
final class screen_test extends \advanced_testcase {
    /**
     * Every screen, by its name.
     *
     * @return array[]
     */
    public static function screen_provider(): array {
        $cases = [];
        foreach (screen::names() as $name) {
            $cases[$name] = [$name];
        }
        return $cases;
    }

    /**
     * A screen has its component built, and sends texts and icons that exist: a missing one raises a debugging message.
     *
     * @param string $name The component.
     * @dataProvider screen_provider
     */
    #[\PHPUnit\Framework\Attributes\DataProvider('screen_provider')]
    public function test_screen_sends_its_texts(string $name): void {
        global $PAGE;

        $screen = new screen($name);
        $strings = $screen->get_react_component_props($PAGE->get_renderer('core'))->strings;

        $this->assertDebuggingNotCalled();
        $this->assertSame('local_extendednav/' . $name, $screen->get_react_component_name());
        $this->assertFileExists(__DIR__ . '/../../js/esm/build/' . $name . '.js');
        $this->assertSame(get_string('try_again', 'local_extendednav'), $strings['try_again']);
        $this->assertStringContainsString('<', $strings['pix:core/i/warning']);
        foreach ($strings as $key => $text) {
            $this->assertNotSame('', $text, $key);
            $this->assertStringStartsNotWith('[[', $text, $key);
        }
    }

    /**
     * The places of the values of a text are left for the component.
     */
    public function test_texts_keep_the_places_of_their_values(): void {
        global $PAGE;

        $strings = (new screen('ManageNodes'))->get_react_component_props($PAGE->get_renderer('core'))->strings;

        $this->assertStringContainsString('{$a}', $strings['edit_node_named']);
    }

    /**
     * The icons named in what the component receives are sent too, however deep they are, except the one of an activity.
     */
    public function test_icons_of_the_props_are_sent(): void {
        global $PAGE;

        $props = ['groups' => [['rows' => [['icon' => 'i/home'], ['icon' => 'monologo']]]]];
        $sent = (new screen('Status', $props))->get_react_component_props($PAGE->get_renderer('core'));

        $this->assertSame($props['groups'], $sent->groups);
        $this->assertArrayHasKey('pix:core/i/home', $sent->strings);
        $this->assertArrayNotHasKey('pix:core/monologo', $sent->strings);
    }

    /**
     * The page has the element of the component with the placeholder inside, which can be found by the attributes of the screen.
     */
    public function test_render_holds_the_place_of_the_screen(): void {
        $html = (new screen('ManageNodes', ['menu' => 'primary'], ['region' => 'manage', 'scope' => 'site']))->render();

        $document = new \DOMDocument();
        $document->loadHTML('<meta charset="utf-8">' . $html, LIBXML_NOERROR);
        $path = new \DOMXPath($document);
        $placeholder = $path->query('//div[@data-react-component]/div[@data-region="manage" and @data-scope="site"]');
        $this->assertCount(1, $placeholder);
        $this->assertStringContainsString('len', $placeholder->item(0)->getAttribute('class'));
    }

    /**
     * Only the screens of the plugin can be drawn.
     */
    public function test_unknown_screen_is_refused(): void {
        $this->expectException(\coding_exception::class);
        new screen('Nothing');
    }
}
