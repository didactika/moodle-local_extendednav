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

namespace local_extendednav\external;

use core_external\external_function_parameters;
use core_external\external_multiple_structure;
use core_external\external_single_structure;
use core_external\external_value;
use local_extendednav\local\listing\kinds;

/**
 * One page of the kinds of activity, each with its own navigation.
 *
 * @package    local_extendednav
 * @category   external
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
final class get_kinds extends node_service {
    /**
     * Describes the function parameters.
     *
     * @return external_function_parameters
     */
    public static function execute_parameters(): external_function_parameters {
        return new external_function_parameters([
            'opens' => new external_value(
                PARAM_ALPHA,
                'What each kind opens: manage, its navigation, or activity, the activity log of it.',
                VALUE_DEFAULT,
                'manage'
            ),
            'search' => new external_value(PARAM_TEXT, 'Words of the name of a kind.', VALUE_DEFAULT, ''),
            'page' => new external_value(PARAM_INT, 'Page, from 0.', VALUE_DEFAULT, 0),
            'perpage' => new external_value(PARAM_INT, 'Rows per page, from 1 to 100, or 0 for all.', VALUE_DEFAULT, 12),
        ]);
    }

    /**
     * Returns one page of the list.
     *
     * @param string $opens manage or activity.
     * @param string $search Words of a name.
     * @param int $page Page, from 0.
     * @param int $perpage Rows per page, 0 for every row.
     * @return array
     */
    public static function execute(string $opens = 'manage', string $search = '', int $page = 0, int $perpage = 12): array {
        $params = self::validate_parameters(self::execute_parameters(), compact('opens', 'search', 'page', 'perpage'));
        self::require_manage();
        if (!isset(kinds::PAGES[$params['opens']])) {
            throw new \invalid_parameter_exception('A kind opens manage or activity.');
        }
        if ($params['page'] < 0 || $params['perpage'] < 0 || $params['perpage'] > kinds::MAX_PAGE_SIZE) {
            throw new \invalid_parameter_exception('Page must be non-negative and perpage between 0 and 100.');
        }
        return kinds::get($params['opens'], $params['search'], $params['page'], $params['perpage']);
    }

    /**
     * Describes the function result.
     *
     * @return external_single_structure
     */
    public static function execute_returns(): external_single_structure {
        $text = static fn(string $description): external_value => new external_value(PARAM_RAW, $description);
        return new external_single_structure([
            'total' => new external_value(PARAM_INT, 'Kinds that match the search.'),
            'rows' => new external_multiple_structure(new external_single_structure([
                'key' => new external_value(PARAM_ALPHANUMEXT, 'Key of the navigation of the kind.'),
                'name' => $text('Name of the kind.'),
                'component' => new external_value(PARAM_COMPONENT, 'Module of the kind.'),
                'url' => $text('Page the kind opens.'),
                'activities' => new external_value(PARAM_INT, 'Activities of the site of that kind.'),
                'usage' => $text('How much the site uses it, in words.'),
                'itemslabel' => $text('How many items its navigation has, in words.'),
                'changes' => new external_multiple_structure(new external_single_structure([
                    'label' => $text('A kind of change and how many items have it.'),
                ]), 'What the site changes in its navigation.'),
                'exceptions' => new external_value(PARAM_INT, 'Categories, courses and activities that change it on their own.'),
                'lastchange' => $text('When it was last changed, or empty.'),
                'off' => new external_value(PARAM_BOOL, 'Whether its changes are not applied.'),
            ])),
        ]);
    }
}
