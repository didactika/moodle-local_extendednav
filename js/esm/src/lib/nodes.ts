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
 * What the list of nodes works out from its rows: which of them an action reaches and which move together.
 *
 * @module     local_extendednav/lib/nodes
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import type {NodeRow} from '../types';

/** The parts of a row that its place in the list depends on. */
type Placed = Pick<NodeRow, 'nodekey' | 'parentkey' | 'virtual'>;

/** What can be done with some nodes. */
export type ActionName = 'show' | 'hide' | 'delete';

/** What each action needs of a node, and how it looks. */
export const ACTIONS: Record<ActionName, {
    allowed: 'canshow' | 'canhide' | 'candelete';
    icon: string;
    tone: 'primary' | 'secondary' | 'danger';
}> = {
    // Moodle names its eyes by what they do: t/hide is the open eye, t/show the crossed one.
    show: {allowed: 'canshow', icon: 't/hide', tone: 'primary'},
    hide: {allowed: 'canhide', icon: 't/show', tone: 'secondary'},
    'delete': {allowed: 'candelete', icon: 't/delete', tone: 'danger'},
};

/**
 * The nodes that move with one: the selected siblings in the order of the list, when it is one of them; else only it.
 *
 * @param rows The rows of the list.
 * @param selected The keys of the nodes selected.
 * @param key The node dragged.
 * @returns The keys of the nodes.
 */
export const movingWith = (rows: Placed[], selected: string[], key: string): string[] => {
    const dragged = rows.find((row) => row.nodekey === key);
    if (!dragged || !selected.includes(key)) {
        return [key];
    }
    return rows.filter((row) => selected.includes(row.nodekey) && row.parentkey === dragged.parentkey).map((row) => row.nodekey);
};

/**
 * Whether some nodes can be dropped beside a row: only beside a sibling that does not move with them.
 *
 * @param rows The rows of the list.
 * @param moving The keys of the nodes dragged.
 * @param target The row under the pointer.
 * @returns Whether they can.
 */
export const canDrop = (rows: Placed[], moving: string[], target: Placed): boolean => {
    const dragged = rows.find((row) => row.nodekey === moving[0]);
    return dragged !== undefined && !target.virtual && !moving.includes(target.nodekey) && target.parentkey === dragged.parentkey;
};

/**
 * An address with a parameter changed.
 *
 * @param address The address.
 * @param params The parameters, by name.
 * @returns The address with them.
 */
export const withParams = (address: string, params: Record<string, string | number>): string => {
    const url = new URL(address);
    Object.entries(params).forEach(([name, value]) => url.searchParams.set(name, String(value)));
    return url.toString();
};
