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
 * The web services of the plugin, one function for each. What a call returns and who may make it is in db/services.php.
 *
 * A scope says which navigation changes and where: {menu, contextid}, with the context 0 for the whole site.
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
 * The arguments of a list with its search as the web services take it: plain text, where a < would start a tag.
 *
 * @param {Object} args The arguments.
 * @returns {Object}
 */
const searching = (args) => ({...args, search: (args.search ?? '').replaceAll('<', '')});

/**
 * The nodes of a navigation.
 *
 * @param {Object} args The scope, the search, the filters, the page and the rows per page.
 * @returns {Promise<Object>}
 */
export const getNodes = (args) => call('get_nodes', searching(args));

/**
 * One page of the activity log of a navigation.
 *
 * @param {Object} args The navigation, the search, the filters, the order, the page and the rows per page.
 * @returns {Promise<Object>}
 */
export const getActivity = (args) => call('get_activity', searching(args));

/**
 * One page of the categories, courses and activities that change a navigation.
 *
 * @param {Object} args The search, the kinds, the page and the rows per page.
 * @returns {Promise<Object>}
 */
export const getExceptions = (args) => call('get_exceptions', searching(args));

/**
 * One page of the kinds of activity.
 *
 * @param {Object} args What each kind opens, the search, the page and the rows per page.
 * @returns {Promise<Object>}
 */
export const getKinds = (args) => call('get_kinds', searching(args));

/**
 * Shows or hides nodes.
 *
 * @param {Object} scope The navigation and its context.
 * @param {Object} change The nodekeys, the visibility and, when hiding, hideadmins and blockaccess.
 * @returns {Promise<Object>}
 */
export const setVisibility = (scope, change) => call('set_visibility', {...scope, ...change});

/**
 * Deletes nodes of the site, or gives back to a context what it inherits.
 *
 * @param {Object} scope The navigation and its context.
 * @param {string[]} nodekeys The nodes.
 * @returns {Promise<Object>}
 */
export const deleteNodes = (scope, nodekeys) => call('delete_nodes', {...scope, nodekeys});

/**
 * Moves a node one place among its siblings.
 *
 * @param {Object} scope The navigation and its context.
 * @param {string} nodekey The node.
 * @param {number} direction -1 to move it up, 1 to move it down.
 * @returns {Promise<Object>}
 */
export const moveNode = (scope, nodekey, direction) => call('move_node', {...scope, nodekey, direction});

/**
 * Places nodes beside one of their siblings.
 *
 * @param {Object} scope The navigation and its context.
 * @param {string[]} nodekeys The nodes.
 * @param {string} beforekey The sibling they go before, or empty.
 * @param {string} afterkey The sibling they go after, or empty.
 * @returns {Promise<Object>}
 */
export const placeNodes = (scope, nodekeys, beforekey, afterkey) => call('place_node',
    {...scope, nodekeys, beforekey, afterkey});

/**
 * Takes away the order a context gave a navigation.
 *
 * @param {Object} scope The navigation and its context.
 * @returns {Promise<Object>}
 */
export const resetOrder = (scope) => call('reset_order', scope);

/**
 * Looks at the activities of one kind for the items of their navigation.
 *
 * @param {string} menu The navigation of the kind.
 * @returns {Promise<Object>} How many activities were looked at and how many items were found.
 */
export const discoverNodes = (menu) => call('discover_nodes', {menu});

/**
 * Turns the changes of one navigation on or off.
 *
 * @param {string} menu The navigation.
 * @param {boolean} value Whether they are applied.
 * @returns {Promise<Object>}
 */
export const setEnabled = (menu, value) => call('set_enabled', {menu, value});

/**
 * Counts the nodes of a navigation that block a page, for the whole site and in its exceptions.
 *
 * @param {string} menu The navigation.
 * @returns {Promise<number>}
 */
export const countBlocking = async(menu) => {
    const {navigations} = await call('get_navigations', {});
    return navigations.find(({key}) => key === menu)?.blocking ?? 0;
};

/**
 * Turns the whole plugin on or off.
 *
 * @param {boolean} value Whether it is on.
 * @returns {Promise<Object>}
 */
export const setPluginEnabled = (value) => call('set_plugin_enabled', {value});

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
