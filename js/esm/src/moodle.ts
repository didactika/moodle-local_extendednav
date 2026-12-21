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
 * What the screens take from the AMD modules of Moodle: its toasts and its dialogs.
 *
 * @module     local_extendednav/moodle
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {requireAsync} from '@moodle/lms/core/amd';

/** The module of the toasts. */
interface ToastModule {
    add(message: string, options: {type: string; closeButton: boolean}): Promise<unknown>;
}

/**
 * Loads an AMD module, whether it exports one value or several.
 *
 * @param name The name of the module.
 * @returns The module.
 */
export const loadModule = async<T extends object>(name: string): Promise<T> => {
    const module = await requireAsync<T | {'default': T}>(name);
    return 'default' in module ? module.default : module;
};

/**
 * Shows the result of an action in a toast.
 *
 * @param message What happened.
 * @param type The colour of the toast.
 * @returns Resolves when it is shown.
 */
export const toast = async(message: string, type: 'success' | 'danger' = 'success'): Promise<void> => {
    const module = await loadModule<ToastModule>('core/toast');
    await module.add(message, {type, closeButton: true});
};

/**
 * What a failed call says.
 *
 * @param error The error of the call.
 * @returns Its message.
 */
export const describeError = (error: unknown): string => {
    if (error !== null && typeof error === 'object' && 'message' in error && error.message) {
        return String(error.message);
    }
    return String(error);
};
