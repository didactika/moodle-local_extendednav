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
 * What the tests of the screens share: the web services, the AMD modules of Moodle and the texts, all pretended.
 *
 * @module     local_extendednav/tests/helpers
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {configure} from '@testing-library/react';
import {readFileSync} from 'fs';
import {resolve} from 'path';
import {fetchOne} from '@moodle/lms/core/ajax';

// A busy machine, such as one of the continuous integration, takes longer than the second that is waited by default.
configure({asyncUtilTimeout: 5000});
jest.setTimeout(20000);

declare const M: {util: object};

/** The toasts shown, as their words and their colour. */
export const toasts: [string, string][] = [];

/** The web services called, in order, without the component of their names. */
export const calls = (): [string, Record<string, unknown>][] => (fetchOne as jest.Mock).mock.calls
    .map(([{methodname, args}]) => [methodname.replace('local_extendednav_', ''), args]);

/**
 * Answers the web services.
 *
 * @param answers What each one answers, by its name without the component, given its arguments.
 */
export const answer = (answers: Record<string, (args: Record<string, unknown>) => unknown>): void => {
    (fetchOne as jest.Mock).mockImplementation(async({methodname, args}) =>
        answers[methodname.replace('local_extendednav_', '')](args));
};

/** A dialog of Moodle, with the elements the screens draw in. */
class FakeModal {
    root: HTMLElement;

    listeners: (() => void)[] = [];

    constructor(title: string) {
        this.root = document.createElement('div');
        this.root.setAttribute('role', 'dialog');
        this.root.innerHTML = `<h2>${title}</h2><div data-region="body"></div><div data-region="footer"></div>`;
    }

    static async create({title}: {title: string}): Promise<FakeModal> {
        return new FakeModal(title);
    }

    getRoot() {
        return {'0': this.root, on: (_: string, listener: () => void) => this.listeners.push(listener)};
    }

    async show(): Promise<void> {
        // As in Moodle, a foot with nothing in it when the dialog opens stays hidden.
        const foot = this.root.querySelector<HTMLElement>('[data-region="footer"]') as HTMLElement;
        foot.hidden = foot.children.length === 0;
        document.body.append(this.root);
    }

    hide(): void {
        this.listeners.forEach((listener) => listener());
    }

    destroy(): void {
        this.root.remove();
        this.hide();
    }
}

/**
 * Gives every element a width, which jsdom does not work out.
 *
 * @param width The width, in pixels.
 */
export const resize = (width: number): void => {
    Object.defineProperty(HTMLElement.prototype, 'clientWidth', {configurable: true, value: width});
};

/**
 * Prepares the browser and the modules of Moodle for a test.
 */
export const prepare = (): void => {
    Object.assign(M.util, {'image_url': (name: string, component: string) => `https://example.com/${component}/${name}`});
    resize(1000);
    toasts.length = 0;
    window.history.replaceState(null, '', '/');
    globalThis.ResizeObserver = jest.fn(() => ({observe: jest.fn(), unobserve: jest.fn(), disconnect: jest.fn()}));
    mockAmdModule('core/modal', FakeModal);
    mockAmdModule('core/toast', {add: async(message: string, {type}: {type: string}) => toasts.push([message, type])});
    mockAmdModule('local_extendednav/local/select_menu', {init: () => undefined});
    mockAmdModule('local_extendednav/local/tips', {init: () => undefined});
};

/**
 * The English texts of a component, read from its language file.
 *
 * @param file The file.
 * @returns The texts by name.
 */
const texts = (file: string): Record<string, string> => Object.fromEntries(
    Array.from(readFileSync(file, 'utf-8').matchAll(/^\$string\['([^']+)'\] = '((?:[^'\\]|\\.)*)';/gm))
        .map(([, name, text]) => [name, text.replace(/\\(.)/g, '$1')]),
);

/** The texts of every screen, in English, as the server sends them, with an icon for any name. */
export const strings: Record<string, string> = {
    ...texts(resolve(__dirname, '../../../lang/en/local_extendednav.php')),
    ...Object.fromEntries(
        Object.entries(texts(resolve('public/lang/en/moodle.php'))).map(([name, text]) => [`moodle:${name}`, text]),
    ),
};
