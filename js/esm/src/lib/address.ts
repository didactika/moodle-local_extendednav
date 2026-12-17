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
 * The state of a list in the address of the page, so a link or a reload comes back to the same list.
 *
 * @module     local_extendednav/lib/address
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import type {ListState} from '../types';
import {PAGE_SIZES} from './paging';

/**
 * Reads the state of a list from a query string.
 *
 * @param query The query string.
 * @param defaults The state the list starts from, which says the keys there are and the type of each.
 * @returns The state, with the defaults for what the query string does not say or says wrong.
 */
export const readState = <S extends ListState>(query: string, defaults: S): S => {
    const params = new URLSearchParams(query);
    const entries = Object.entries(defaults).map(([key, initial]) => {
        const value = params.get(key);
        if (value === null) {
            return [key, initial];
        }
        return [key, typeof initial === 'number' ? Math.max(0, Math.trunc(Number(value)) || 0) : value];
    });
    const state = Object.fromEntries(entries) as S;
    return PAGE_SIZES.includes(state.perpage) ? state : {...state, perpage: defaults.perpage};
};

/**
 * Writes the state of a list into an address, leaving out what equals the defaults.
 *
 * @param address The address.
 * @param state The state.
 * @param defaults The state the list starts from.
 * @returns The address with the state; what is not of the list stays as it was.
 */
export const writeState = <S extends ListState>(address: string, state: S, defaults: S): string => {
    const url = new URL(address);
    Object.entries(state).forEach(([key, value]) => {
        if (value === defaults[key as keyof S] || value === '') {
            url.searchParams.delete(key);
        } else {
            url.searchParams.set(key, String(value));
        }
    });
    return url.toString();
};
