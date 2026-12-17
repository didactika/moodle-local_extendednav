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
 * Every web service the screens call.
 *
 * @module     local_extendednav/repository
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {fetchOne} from '@moodle/lms/core/ajax';
import type {ActivityRow, ExceptionRow, KindRow, ListAnswer, NodesAnswer, Scope} from './types';

/**
 * Calls a web service of the plugin.
 *
 * @param name Its name, without the component.
 * @param args Its arguments.
 * @returns What it answers.
 */
const call = <T>(name: string, args: object = {}): Promise<T> =>
    fetchOne<T>({methodname: `local_extendednav_${name}`, args: {...args}});

/**
 * The arguments of a list with its search as the web services take it: plain text, where a < would start a tag.
 *
 * @param args The arguments.
 * @returns The arguments with the search cleaned.
 */
const searching = <T extends {search: string}>(args: T): T => ({...args, search: args.search.split('<').join('')});

/** What the list of nodes asks for. */
export interface NodesQuery extends Scope {
    search: string;
    visibility: string;
    origin: string;
    restriction: string;
    parent: string;
    page: number;
    perpage: number;
}

/** What the activity log asks for. */
export interface ActivityQuery {
    menu: string;
    search: string;
    status: string;
    datefrom: string;
    dateto: string;
    direction: string;
    page: number;
    perpage: number;
}

/** What the list of the exceptions asks for. */
export interface ExceptionsQuery {
    search: string;
    kind: string;
    page: number;
    perpage: number;
}

/** What the list of the kinds of activity asks for. */
export interface KindsQuery {
    opens: string;
    search: string;
    page: number;
    perpage: number;
}

/** A change of the visibility of some nodes; -1 leaves an option of the node as it is. */
export interface VisibilityChange {
    nodekeys: string[];
    visibility: number;
    hideadmins: number;
    blockaccess: number;
}

/**
 * The nodes of a navigation.
 *
 * @param args The scope, the search, the filters, the page and the rows per page.
 * @returns One page of nodes.
 */
export const getNodes = (args: NodesQuery): Promise<NodesAnswer> => call('get_nodes', searching(args));

/**
 * One page of the activity log of a navigation.
 *
 * @param args The navigation, the search, the filters, the order, the page and the rows per page.
 * @returns One page of entries.
 */
export const getActivity = (args: ActivityQuery): Promise<ListAnswer<ActivityRow>> => call('get_activity', searching(args));

/**
 * One page of the categories, courses and activities that change a navigation.
 *
 * @param args The search, the kinds, the page and the rows per page.
 * @returns One page of contexts.
 */
export const getExceptions = (args: ExceptionsQuery): Promise<ListAnswer<ExceptionRow>> => call('get_exceptions', searching(args));

/**
 * One page of the kinds of activity.
 *
 * @param args What each kind opens, the search, the page and the rows per page.
 * @returns One page of kinds.
 */
export const getKinds = (args: KindsQuery): Promise<ListAnswer<KindRow>> => call('get_kinds', searching(args));

/**
 * Shows or hides nodes.
 *
 * @param scope The navigation and its context.
 * @param change The nodes, their visibility and, when hiding, whether administrators see them and their address is blocked.
 * @returns Resolves when they have changed.
 */
export const setVisibility = (scope: Scope, change: VisibilityChange): Promise<unknown> =>
    call('set_visibility', {...scope, ...change});

/**
 * Deletes nodes of the site, or gives back to a context what it inherits.
 *
 * @param scope The navigation and its context.
 * @param nodekeys The nodes.
 * @returns Resolves when they are gone.
 */
export const deleteNodes = (scope: Scope, nodekeys: string[]): Promise<unknown> => call('delete_nodes', {...scope, nodekeys});

/**
 * Moves a node one place among its siblings.
 *
 * @param scope The navigation and its context.
 * @param nodekey The node.
 * @param direction -1 to move it up, 1 to move it down.
 * @returns Resolves when it has moved.
 */
export const moveNode = (scope: Scope, nodekey: string, direction: -1 | 1): Promise<unknown> =>
    call('move_node', {...scope, nodekey, direction});

/**
 * Places nodes beside one of their siblings.
 *
 * @param scope The navigation and its context.
 * @param nodekeys The nodes.
 * @param beforekey The sibling they go before, or empty.
 * @param afterkey The sibling they go after, or empty.
 * @returns Resolves when they are there.
 */
export const placeNodes = (scope: Scope, nodekeys: string[], beforekey: string, afterkey: string): Promise<unknown> =>
    call('place_node', {...scope, nodekeys, beforekey, afterkey});

/**
 * Takes away the order a context gave a navigation.
 *
 * @param scope The navigation and its context.
 * @returns Resolves when the order is the inherited one.
 */
export const resetOrder = (scope: Scope): Promise<unknown> => call('reset_order', scope);

/**
 * Looks at the activities of one kind for the items of their navigation.
 *
 * @param menu The navigation of the kind.
 * @returns How many activities were looked at and how many items were found.
 */
export const discoverNodes = (menu: string): Promise<{activities: number; found: number}> => call('discover_nodes', {menu});

/**
 * Turns the changes of one navigation on or off.
 *
 * @param menu The navigation.
 * @param value Whether they are applied.
 * @returns Resolves when it is saved.
 */
export const setEnabled = (menu: string, value: boolean): Promise<unknown> => call('set_enabled', {menu, value});

/**
 * Counts the nodes of a navigation that block a page, for the whole site and in its exceptions.
 *
 * @param menu The navigation.
 * @returns How many there are.
 */
export const countBlocking = async(menu: string): Promise<number> => {
    const {navigations} = await call<{navigations: {key: string; blocking: number}[]}>('get_navigations', {});
    return navigations.find(({key}) => key === menu)?.blocking ?? 0;
};

/**
 * Turns the whole plugin on or off.
 *
 * @param value Whether it is on.
 * @returns Resolves when it is saved.
 */
export const setPluginEnabled = (value: boolean): Promise<unknown> => call('set_plugin_enabled', {value});
