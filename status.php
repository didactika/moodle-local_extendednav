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

/**
 * The state of every navigation in one page: a switch for each, and the switch of the whole plugin, which turns them all off
 * at once without forgetting the state of each. The switches save through web services, so the page does not reload.
 *
 * @package    local_extendednav
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

use local_extendednav\menu_manager;

require_once(__DIR__ . '/../../config.php');
require_once($CFG->libdir . '/adminlib.php');

admin_externalpage_setup('local_extendednav_status');

echo $OUTPUT->header();
echo $OUTPUT->heading(get_string('status_page', 'local_extendednav'));
echo $OUTPUT->render_from_template('local_extendednav/status/page', menu_manager::get_status_context());
$PAGE->requires->js_call_amd('local_extendednav/status/index', 'init', ['[data-region="status"]']);
echo $OUTPUT->footer();
