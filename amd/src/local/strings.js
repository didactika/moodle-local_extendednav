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
 * The strings of a page, loaded at once and read by their key.
 *
 * @module     local_extendednav/local/strings
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {getStrings} from 'core/str';

/**
 * Loads strings.
 *
 * @param {Array<string|Object>} strings Each a key of the plugin, or {key, component, param}, where the component is the plugin
 *     when it is left out.
 * @returns {Promise<Object>} Each text by its key.
 */
export const loadStrings = async(strings) => {
    const requests = strings.map((string) => ({
        component: 'local_extendednav',
        ...(typeof string === 'string' ? {key: string} : string),
    }));
    const texts = await getStrings(requests);
    return Object.fromEntries(requests.map(({key}, index) => [key, texts[index]]));
};
