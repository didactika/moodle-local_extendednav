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
 * Lists, orders, shows, hides and deletes the nodes of a navigation, for the whole site or as an exception for a category or a
 * course. The rows load and change through web services, so the page does not reload.
 *
 * @package    local_extendednav
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

use local_extendednav\local\listing\nodes;
use local_extendednav\local\navigation\context_scope;
use local_extendednav\local\navigation\sample_page;
use local_extendednav\menu\admintree;
use local_extendednav\menu_manager;
use local_extendednav\output\screen;

require_once(__DIR__ . '/../../config.php');
require_once($CFG->libdir . '/adminlib.php');

admin_externalpage_setup('local_extendednav_manage');

$menukey = optional_param('menu', 'primary', PARAM_ALPHANUMEXT);
// The navigations of a category or a course are changed on the page of that context.
$contextid = optional_param('contextid', 0, PARAM_INT);
if ($contextid && ($scope = context_scope::from_id($contextid))) {
    redirect($scope->url($menukey));
}

// The kinds of activity are many: Activities lists them, and each opens its own navigation.
if ($menukey === menu_manager::ACTIVITIES) {
    $PAGE->set_url(new moodle_url('/local/extendednav/manage.php', ['menu' => $menukey]));
    $PAGE->navbar->add(get_string('origin_group_activity', 'local_extendednav'), $PAGE->url);
    $origins = menu_manager::get_origins($menukey, '/local/extendednav/manage.php');
    echo $OUTPUT->header();
    echo $OUTPUT->heading(get_string('manage_nodes', 'local_extendednav'));
    echo (new screen('Kinds', [
        'opens' => 'manage',
        'name' => get_string('origin_group_activity', 'local_extendednav'),
        'description' => get_string('manage_nodes_desc', 'local_extendednav'),
        'origins' => $origins,
    ], ['region' => 'kinds']))->render();
    echo $OUTPUT->footer();
    die();
}

$menu = menu_manager::get_menu($menukey);
if ($menu === null) {
    $menukey = 'primary';
    $menu = menu_manager::get_menu($menukey);
}
// The preferences of each user are arranged from that user, never from a list of every user.
$hasscopes = nodes::supports_scopes($menukey) && $menukey !== \local_extendednav\menu\preferences::KEY;

$pageurl = new moodle_url('/local/extendednav/manage.php', ['menu' => $menukey]);
$PAGE->set_url($pageurl);
// The navigation of a kind of activity is reached from Activities, which the breadcrumb of Moodle shows.
if ($menu instanceof \local_extendednav\menu\activity) {
    $PAGE->navbar->add(
        get_string('origin_group_activity', 'local_extendednav'),
        new moodle_url('/local/extendednav/manage.php', ['menu' => menu_manager::ACTIVITIES])
    );
    $PAGE->navbar->add($menu->get_short_name(), $pageurl);
}

$params = ['menu' => $menukey];
// A page that shows the navigation, so its nodes can be found from the empty list.
$sample = sample_page::for_navigation($menukey);
$address = static fn(string $script, array $more = []): string =>
    (new moodle_url('/local/extendednav/' . $script, $params + $more))->out(false);

echo $OUTPUT->header();
echo $OUTPUT->heading(get_string('manage_nodes', 'local_extendednav'));
echo (new screen('ManageNodes', [
    'menu' => $menukey,
    'contextid' => 0,
    'scope' => 'site',
    'name' => $menu->get_name(),
    'description' => get_string('manage_nodes_desc', 'local_extendednav'),
    // The navigations of the whole site, the ones of the courses and the site administration.
    'origins' => menu_manager::get_origins($menukey, '/local/extendednav/manage.php'),
    'compact' => false,
    'tree' => nodes::is_tree($menukey),
    'canrestrict' => true,
    // The navigation of a kind of activity can be looked for in the activities of the site.
    'candiscover' => $menu instanceof \local_extendednav\menu\activity,
    'canorder' => false,
    'enabled' => menu_manager::is_turned_on($menukey),
    // While the whole plugin is off its switch, on the page of the state, rules every navigation.
    'pluginoff' => !get_config('local_extendednav', 'enable_plugin'),
    'urls' => [
        'add' => $address('edit.php'),
        'edit' => $address('edit.php'),
        'import' => $address('import.php'),
        'export' => $address('export.php'),
        'exporteverything' => $address('export.php', ['everything' => 1]),
        'exportchoose' => $address('export.php', ['choose' => 1]),
        'status' => (new moodle_url('/local/extendednav/status.php'))->out(false),
        'exceptions' => $hasscopes ? $address('exceptions.php') : '',
        'sample' => $sample ? $sample->out(false) : '',
    ],
    // The kinds of restriction the menu Restriction of the list offers.
    'restrictions' => nodes::restriction_options(),
], ['region' => 'manage', 'scope' => 'site']))->render();
echo $OUTPUT->footer();
