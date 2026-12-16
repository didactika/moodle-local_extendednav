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
 * The navigations of one category, course or activity: what it changes for itself and for everything inside it, starting
 * from what the site and the contexts around it set. Reached from the menu of the category, the course or the activity.
 *
 * @package    local_extendednav
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

use local_extendednav\local\listing\nodes;
use local_extendednav\local\navigation\context_scope;
use local_extendednav\local\navigation\sample_page;
use local_extendednav\menu_manager;
use local_extendednav\output\screen;

require_once(__DIR__ . '/../../config.php');

$contextid = required_param('contextid', PARAM_INT);
$scope = context_scope::from_id($contextid);
if ($scope === null) {
    throw new moodle_exception('err_scope_context', 'local_extendednav');
}
// In the activity, in the course, or in the site with the category as the context of the page.
require_login($scope->course(), false, $scope->cm());
if ($scope->kind() === 'category') {
    $PAGE->set_context($scope->context());
    $PAGE->set_category_by_id($scope->context()->instanceid);
} else if ($scope->is_user()) {
    $PAGE->set_context($scope->context());
}
$scope->require_view();

$menus = $scope->menus();
$menukey = optional_param('menu', reset($menus), PARAM_ALPHANUMEXT);
if (!in_array($menukey, $menus, true)) {
    $menukey = reset($menus);
}
$menu = menu_manager::get_menu($menukey);

$PAGE->set_url($scope->url($menukey));
// The page of an activity keeps the layout of the pages of the activity, with its header and its navigation.
$PAGE->set_pagelayout($scope->is_activity() ? 'incourse' : 'admin');
if ($scope->is_activity()) {
    // The description of the activity says nothing about its navigation.
    $PAGE->activityheader->set_attrs(['description' => '', 'hidecompletion' => true]);
}
if ($scope->is_user()) {
    // The page Preferences of a user, arranged by that user or by whoever manages the navigation of the site.
    $own = $scope->is_current_user();
    $title = $own ? get_string('personal_preferences', 'local_extendednav')
        : get_string('personal_preferences_of', 'local_extendednav', $scope->name());
    $PAGE->set_title($title);
    $PAGE->set_heading($scope->name());
    // Moodle builds the breadcrumb itself, Preferences and the item of the plugin that opens this page.
} else {
    $PAGE->set_title(get_string('context_navigation', 'local_extendednav') . ' - ' . $scope->name());
    $PAGE->set_heading($scope->name());
    $PAGE->navbar->add(get_string('context_navigation', 'local_extendednav'), $PAGE->url);
}
// Moving a file in and out of the preferences of one user belongs to whoever manages the navigation of the site.
$canfiles = $scope->is_user() ? has_capability('local/extendednav:manage', context_system::instance()) : $scope->can_manage();

$params = ['menu' => $menukey, 'contextid' => $contextid];
$sample = sample_page::for_navigation($menukey);
$address = static fn(string $script): string => (new moodle_url('/local/extendednav/' . $script, $params))->out(false);
if ($scope->is_user()) {
    $description = $scope->is_current_user() ? 'personal_preferences_desc' : 'personal_preferences_desc_of';
} else {
    $description = 'context_desc';
}

echo $OUTPUT->header();
echo (new screen('ManageNodes', [
    'menu' => $menukey,
    'contextid' => $contextid,
    'scope' => $scope->kind(),
    'name' => $menu->get_name(),
    'description' => get_string($description, 'local_extendednav', $scope->name()),
    'origins' => menu_manager::get_origins($menukey, '/local/extendednav/context.php', ['contextid' => $contextid], $menus),
    // A select, so the list keeps the width of the page beside the index of the course.
    'compact' => true,
    'tree' => nodes::is_tree($menukey),
    // Hiding from administrators and blocking the address restrict a node: they take the capability of the restrictions.
    'canrestrict' => $scope->can('changeconditions'),
    'candiscover' => false,
    'canorder' => $scope->can('changeorder'),
    'enabled' => true,
    'pluginoff' => false,
    'urls' => [
        // Adding, importing and exporting take the capabilities that change the navigations of the context.
        'add' => $scope->can('addnodes') ? $address('edit.php') : '',
        'edit' => $address('edit.php'),
        // What this category, course or activity changes, to a file and from one.
        'import' => $canfiles ? $address('import.php') : '',
        'export' => $canfiles || !$scope->is_user() ? $address('export.php') : '',
        'status' => '',
        'exceptions' => '',
        'sample' => $sample ? $sample->out(false) : '',
    ],
    // The kinds of restriction the menu Restriction of the list offers.
    'restrictions' => nodes::restriction_options(),
], ['region' => 'manage', 'scope' => $scope->kind()]))->render();
echo $OUTPUT->footer();
