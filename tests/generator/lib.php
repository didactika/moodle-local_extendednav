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

use local_extendednav\local\node\manager;

/**
 * Test data generator for local_extendednav.
 *
 * @package    local_extendednav
 * @category   test
 * @copyright  2026 Didactika.org
 * @author     Eduardo Estrada <eduardodavidestrada1@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class local_extendednav_generator extends component_generator_base {
    /** @var bool Whether Moodle's primary navigation items have been found in this test. */
    private bool $nativesready = false;

    /**
     * Turns on every item Moodle can add to the primary navigation and finds them as the administrator.
     *
     * Only settings this Moodle version has are changed (Home and My courses can be turned off from 5.3).
     */
    public function ensure_native_nodes(): void {
        global $CFG, $USER;

        if ($this->nativesready) {
            return;
        }
        foreach (['enablemyhome', 'enabledashboard', 'enablemycourses'] as $name) {
            if (isset($CFG->$name) && empty($CFG->$name)) {
                set_config($name, 1);
            }
        }
        $previous = $USER;
        \local_extendednav\menu\primary::reset_discovery();
        \core\session\manager::set_user(get_admin());
        \local_extendednav\menu_manager::get_menu('primary')->sync_native_nodes(false);
        \core\session\manager::set_user($previous);
        \local_extendednav\menu\primary::reset_discovery();
        $this->nativesready = true;
    }

    /**
     * Resets the generator between tests.
     */
    public function reset() {
        $this->nativesready = false;
    }

    /**
     * Creates a node, or updates the core node with the same key.
     *
     * @param array $data Node fields; 'menu' defaults to primary, 'visibility' to 1.
     * @return \stdClass The saved record.
     */
    public function create_node(array $data): \stdClass {
        global $DB;

        $menu = $data['menu'] ?? 'primary';
        if ($menu === 'primary') {
            $this->ensure_native_nodes();
        }
        $record = manager::prepare($data + ['visibility' => 1], $menu);
        if (isset($data['sortorder'])) {
            $record->sortorder = (int)$data['sortorder'];
        }

        $existing = $DB->get_record('local_extendednav', [
            'menu' => $menu,
            'nodekey' => $record->nodekey,
            'contextid' => (int)($record->contextid ?? 0),
        ]);
        if ($existing) {
            $record->id = $existing->id;
            return manager::update($record, false);
        }
        return manager::create($record, false);
    }
}
