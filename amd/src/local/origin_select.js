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
 * The selects of the navigations (the one of a narrow screen and the one of the kinds of activity): each opens the one chosen.
 *
 * @module     local_extendednav/local/origin_select
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

/**
 * Wires the selects of a page.
 *
 * @param {HTMLElement|null} page The page.
 */
export const init = (page) => {
    page?.addEventListener('change', (event) => {
        const select = event.target.closest('[data-region="originselect"]');
        if (select?.value) {
            window.location.assign(select.value);
        }
    });
};
