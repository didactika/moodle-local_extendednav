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
 * The web services that the forms of the plugin call, one function for each. The ones of its screens, which React draws, are in
 * js/esm/src/repository.ts.
 *
 * @module     local_extendednav/local/repository
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import Ajax from 'core/ajax';

/**
 * Calls a web service of the plugin.
 *
 * @param {string} name Its name, without the component.
 * @param {Object} args Its arguments.
 * @returns {Promise<Object>}
 */
const call = (name, args = {}) => Ajax.call([{methodname: `local_extendednav_${name}`, args}])[0];

/**
 * The icons a node can have.
 *
 * @returns {Promise<Object>} Lists keyed by tab of the picker.
 */
export const getIcons = () => call('get_icons');

/**
 * Finds what can be exported.
 *
 * @param {string} kind What is looked for.
 * @param {string} query What the user typed.
 * @returns {Promise<Object>}
 */
export const searchExport = (kind, query) => call('search_export', {kind, query});
