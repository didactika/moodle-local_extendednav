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
 * Event observers for local_extendednav.
 *
 * @package    local_extendednav
 * @copyright  2026 Didactika.org
 * @author     Miguel Rivas Morantes <miguelrivasmorantes@gmail.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

defined('MOODLE_INTERNAL') || die();

$observers = [
    [
        'eventname' => '\core\event\config_log_created',
        'callback' => '\local_extendednav\observer::config_log_created',
        'internal' => false,
    ],
    [
        'eventname' => '\core\event\role_deleted',
        'callback' => '\local_extendednav\observer::role_deleted',
    ],
    [
        'eventname' => '\core\event\user_deleted',
        'callback' => '\local_extendednav\observer::user_deleted',
    ],
    [
        'eventname' => '\core\event\course_category_deleted',
        'callback' => '\local_extendednav\observer::context_deleted',
    ],
    [
        'eventname' => '\core\event\course_deleted',
        'callback' => '\local_extendednav\observer::context_deleted',
    ],
    [
        'eventname' => '\core\event\course_content_deleted',
        'callback' => '\local_extendednav\observer::context_deleted',
    ],
    [
        'eventname' => '\core\event\course_module_deleted',
        'callback' => '\local_extendednav\observer::context_deleted',
    ],
    [
        'eventname' => '\local_extendednav\event\node_created',
        'callback' => '\local_extendednav\observer::node_changed',
    ],
    [
        'eventname' => '\local_extendednav\event\node_updated',
        'callback' => '\local_extendednav\observer::node_changed',
    ],
    [
        'eventname' => '\local_extendednav\event\node_deleted',
        'callback' => '\local_extendednav\observer::node_changed',
    ],
];
