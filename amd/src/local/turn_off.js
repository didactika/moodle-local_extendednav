// This file is part of Moodle - http://moodle.org/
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
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * Turns a navigation off, asking first when its nodes block pages: those pages can be opened while it is off.
 *
 * @module     local_extendednav/local/turn_off
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {confirmAction} from 'local_extendednav/local/action_dialog';
import {countBlocking} from 'local_extendednav/local/repository';

/** Strings of the question, all of local_extendednav. */
export const STRINGS = ['navigation_turn_off_title', 'navigation_turn_off', 'status_confirm_yes'];

/**
 * Turns a navigation off.
 *
 * @param {string} menu Key of the navigation.
 * @param {HTMLElement} trigger Element that gets the focus back.
 * @param {Object} strings The texts of STRINGS, by name.
 * @param {Function} action Saves the change.
 * @returns {Promise<void>} Resolves when it is saved, or when the question is open.
 */
export const turnOff = async(menu, trigger, strings, action) => {
    if (await countBlocking(menu) === 0) {
        await action();
        return;
    }
    await confirmAction({
        title: strings.navigation_turn_off_title,
        text: strings.navigation_turn_off,
        button: strings.status_confirm_yes,
        tone: 'danger',
        icon: 'i/warning',
        trigger,
        action,
    });
};
