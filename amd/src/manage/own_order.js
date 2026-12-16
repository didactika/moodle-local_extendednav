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
 * The notice of a category, a course, an activity or a user whose nodes have an order of their own, with the button that goes
 * back to the order around it.
 *
 * @module     local_extendednav/manage/own_order
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {confirmAction} from 'local_extendednav/local/action_dialog';
import {resetOrder} from 'local_extendednav/local/repository';
import {toast} from 'local_extendednav/local/ui';

/** The parts of the page the module works on. */
const Selectors = {
    notice: '[data-region="ownorder"]',
    reset: '[data-action="resetorder"]',
};

/**
 * Wires the notice, when the page has one.
 *
 * @param {Object} options What the notice works on.
 * @param {HTMLElement} options.page The page.
 * @param {List} options.list The list of nodes.
 * @param {Object} options.scope The navigation and its context.
 * @param {Object} options.t The strings of the page.
 * @returns {{paint: Function}} Shows or hides the notice for a response of the list.
 */
export const init = ({page, list, scope, t}) => {
    const notice = page.querySelector(Selectors.notice);
    const button = notice?.querySelector(Selectors.reset);
    button?.addEventListener('click', () => confirmAction({
        title: t.order_reset_title,
        text: t.order_reset_text,
        button: t.reset,
        icon: 'e/undo',
        trigger: button,
        action: async() => {
            await resetOrder(scope);
            await list.load();
            toast(t.saved);
        },
    }));
    return {
        paint: (response) => {
            if (notice) {
                notice.hidden = !response.ownorder;
            }
        },
    };
};
