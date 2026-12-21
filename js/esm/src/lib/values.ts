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

/**
 * The values a menu of checkboxes filters by, kept in the state of the list as one text.
 *
 * @module     local_extendednav/lib/values
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

/**
 * The values of a filter.
 *
 * @param value The value of the state, separated by commas.
 * @returns The values.
 */
export const splitValues = (value: string): string[] => value.split(',').filter(Boolean);

/**
 * Adds a value to a filter or takes it away, with the values in the order the menu lists them.
 *
 * @param value The value of the state, separated by commas.
 * @param option The value to add or take away.
 * @param on Whether it is added.
 * @param order Every value of the menu, in its order.
 * @returns The value of the state.
 */
export const toggleValue = (value: string, option: string, on: boolean, order: string[]): string => {
    const chosen = new Set(splitValues(value));
    if (on) {
        chosen.add(option);
    } else {
        chosen.delete(option);
    }
    return order.filter((item) => chosen.has(item)).join(',');
};
