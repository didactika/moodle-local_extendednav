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
 * The texts of a screen. The server sends them with the screen, so nothing is drawn without its words.
 *
 * @module     local_extendednav/text
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {createContext, useContext} from 'react';
import type {Text} from './types';

/**
 * Creates the function that looks a text up.
 *
 * @param strings The texts by name, with the places of their values as Moodle writes them: {$a} or {$a->name}.
 * @returns The function, which returns an empty text for a name it does not know.
 */
export const createText = (strings: Record<string, string>): Text => (name, value) => {
    const text = strings[name] ?? '';
    if (value === undefined) {
        return text;
    }
    if (typeof value === 'object') {
        return Object.entries(value).reduce((result, [key, part]) => result.split(`{$a->${key}}`).join(String(part)), text);
    }
    return text.split('{$a}').join(String(value));
};

/** The texts of the screen, for every component inside it. */
export const TextContext = createContext<Text>(createText({}));

/**
 * The texts of the screen a component is in.
 *
 * @returns The function that looks a text up.
 */
export const useText = (): Text => useContext(TextContext);
