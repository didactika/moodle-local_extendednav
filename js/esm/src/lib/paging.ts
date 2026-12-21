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
 * The pages of a list.
 *
 * @module     local_extendednav/lib/paging
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

/** The sizes a page of a list may have, 0 being every row at once. */
export const PAGE_SIZES = [12, 24, 48, 96, 0];

/** The size a list starts with. */
export const DEFAULT_PAGE_SIZE = 12;

/**
 * Which rows a page shows.
 *
 * @param page The page, from 0.
 * @param perpage Rows per page, 0 for all of them.
 * @param total How many rows there are.
 * @returns The first and the last row, counted from 1, and the last page there is.
 */
export const pageRange = (page: number, perpage: number, total: number): {from: number; to: number; lastpage: number} => {
    const size = perpage > 0 ? perpage : Math.max(total, 1);
    const lastpage = Math.max(0, Math.ceil(total / size) - 1);
    const start = Math.min(page, lastpage) * size;
    return {from: total ? start + 1 : 0, to: Math.min(total, start + size), lastpage};
};

/**
 * The sizes a pager offers for a list: the ones smaller than the list, besides all of it.
 *
 * @param total How many rows there are.
 * @returns The sizes.
 */
export const offeredSizes = (total: number): number[] => PAGE_SIZES.filter((size) => size === 0 || size < total);

/**
 * The size a pager shows: all of the list when every row fits on the page.
 *
 * @param perpage Rows per page, 0 for all of them.
 * @param total How many rows there are.
 * @returns The size, always one of the offered ones.
 */
export const shownSize = (perpage: number, total: number): number => (perpage > 0 && perpage < total ? perpage : 0);
