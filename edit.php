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
 * Adds or edits a navigation node, for the whole site or as an exception for a category or a course.
 *
 * @package    local_extendednav
 * @copyright  2026 Didactika.org
 * @author     Miguel Rivas Morantes <miguelrivasmorantes@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

use local_extendednav\local\navigation\access_guard;
use local_extendednav\local\navigation\context_scope;
use local_extendednav\local\node\access;
use local_extendednav\local\node\display;
use local_extendednav\local\node\inheritance;
use local_extendednav\local\listing\nodes;
use local_extendednav\local\node\manager;
use local_extendednav\local\node\repository;
use local_extendednav\menu_manager;

require_once(__DIR__ . '/../../config.php');
require_once($CFG->libdir . '/adminlib.php');

$id = optional_param('id', 0, PARAM_INT);
$menukey = optional_param('menu', 'primary', PARAM_ALPHANUMEXT);
$contextid = optional_param('contextid', 0, PARAM_INT);
$nodekey = optional_param('nodekey', '', PARAM_ALPHANUMEXT);
// A new node starts in the level of the list it was added from, such as a category of the site administration.
$parentkey = optional_param('parent', '', PARAM_ALPHANUMEXT);

$node = $id ? $DB->get_record('local_extendednav', ['id' => $id], '*', MUST_EXIST) : null;
if ($node) {
    $menukey = $node->menu;
    $contextid = (int)$node->contextid;
    if (inheritance::of($node) === inheritance::CONTENT) {
        // The row only gives the node its place: the form starts from the node the context sees.
        $nodekey = (string)$node->nodekey;
        $node = null;
        $id = 0;
    }
}
$menu = menu_manager::get_menu($menukey);
if ($menu === null) {
    $menukey = 'primary';
    $menu = menu_manager::get_menu($menukey);
}
if ($contextid !== 0 && !nodes::supports_scopes($menukey)) {
    $contextid = 0;
}

// A node of a category, a course or an activity is changed by whoever manages the navigations of that context, on its pages;
// the nodes of the site, in the site administration.
$scope = $contextid ? context_scope::from_id($contextid) : null;
$locked = [];
if ($scope !== null) {
    $scope->login();
    $scope->require_manage();
    // A node of its own needs the capability that adds them; the fields of each kind of change, the one of that kind.
    if (!$id && $nodekey === '' && !$scope->can('addnodes')) {
        require_capability('local/extendednav:addnodes', $scope->context());
    }
    $locked = $scope->locked_fields();
    if (count($locked) === count(array_merge(...array_values(context_scope::CHANGES)))) {
        require_capability('local/extendednav:changevisibility', $scope->context());
    }
    $PAGE->set_pagelayout('admin');
} else {
    $contextid = 0;
    admin_externalpage_setup('local_extendednav_manage');
}

// A node that a category or a course only inherits is changed with an exception: the form starts from the node it sees, and
// saving it gives the scope a row of its own, unless nothing was changed.
$inherited = null;
if ($node === null && $contextid !== 0 && $nodekey !== '') {
    $inherited = nodes::get_scope_nodes($menukey, $contextid)[$nodekey] ?? null;
}

$params = ['menu' => $menukey] + ($contextid ? ['contextid' => $contextid] : []) + ($id ? ['id' => $id] : [])
    + ($nodekey !== '' && !$id ? ['nodekey' => $nodekey] : []);
$url = new moodle_url('/local/extendednav/edit.php', $params);
$PAGE->set_url($url);
// Find Moodle's items, so the form shows their titles in the current language.
$menu->ensure_synced();
$heading = get_string($id ? 'edit_node' : 'add_node', 'local_extendednav') . ' (' . $menu->get_name() . ')';
$PAGE->set_title($heading);
$PAGE->set_heading($heading);

$manageurl = $scope !== null ? $scope->url($menukey) : new moodle_url('/local/extendednav/manage.php', ['menu' => $menukey]);
$source = $node ?? $inherited;
$form = new \local_extendednav\form\node_form(
    $url,
    ['menu' => $menukey, 'node' => $source, 'contextid' => $contextid, 'locked' => $locked]
);

if ($source) {
    $formdata = clone $source;
    $formdata->roles = access::split_list($source->roles);
    $formdata->langs = access::split_list($source->langs);
    // Offer Moodle's default size when the node is switched to a pop-up.
    $formdata->popupwidth = $source->popupwidth ?? display::DEFAULT_WIDTH;
    $formdata->popupheight = $source->popupheight ?? display::DEFAULT_HEIGHT;
    $formdata->contextid = $contextid;
    // The row that is being created has no id yet.
    $formdata->id = $node ? $node->id : 0;
    $form->set_data($formdata);
} else {
    $form->set_data((object)['contextid' => $contextid, 'parentkey' => $parentkey]);
}

if ($form->is_cancelled()) {
    redirect($manageurl);
} else if ($data = $form->get_data()) {
    if ($source && $menu->is_native($source->nodekey)) {
        $data->nodekey = $source->nodekey;
    }
    $record = manager::prepare($data, $menukey);
    $record->contextid = $contextid;
    // What the user may not change keeps the value it had, whatever the request said.
    foreach ($locked as $field) {
        $record->$field = $source ? ($source->$field ?? null) : null;
    }

    if ($contextid !== 0) {
        $record->id = $node ? $node->id : 0;
        manager::save_scoped($record);
    } else if ($node) {
        $record->id = $node->id;
        manager::update($record);
        if ((string)($record->parentkey ?? '') !== (string)($node->parentkey ?? '')) {
            manager::place_after_parent_change($node, (string)($record->parentkey ?? ''));
        }
        // Keep submenu items attached when a parent is renamed.
        if ($record->nodekey !== $node->nodekey) {
            $children = $DB->get_records(
                'local_extendednav',
                ['menu' => $menukey, 'parentkey' => $node->nodekey, 'contextid' => 0]
            );
            foreach ($children as $child) {
                manager::update((object)['id' => $child->id, 'parentkey' => $record->nodekey]);
            }
        }
    } else {
        manager::create($record);
    }

    if (
        $contextid === 0 && access_guard::check_fallbacks(repository::get_all())
            === access_guard::FALLBACKS_BLOCKED_FOR_SOME
    ) {
        \core\notification::warning(get_string('warn_fallbacks_blocked_for_some', 'local_extendednav'));
    }
    // Moodle shows a tab or a category of the site administration only once it holds a page: a new one opens in the list, to add
    // its pages.
    if ($id === 0 && $menukey === \local_extendednav\menu\admintree::KEY && trim((string)$record->url) === '') {
        $manageurl->param('parent', $record->nodekey);
        redirect(
            $manageurl,
            get_string('tree_category_empty_saved', 'local_extendednav', format_string($record->title)),
            null,
            \core\output\notification::NOTIFY_INFO
        );
    }
    redirect($manageurl, get_string('node_saved', 'local_extendednav'), null, \core\output\notification::NOTIFY_SUCCESS);
}

echo $OUTPUT->header();
// In the container of the plugin, so the fields, the selects and their menus follow the design system.
echo html_writer::start_div('len');
$form->display();
echo html_writer::end_div();
$PAGE->requires->js_call_amd('local_extendednav/local/select_menu', 'init');
echo $OUTPUT->footer();
