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
 * A button that opens a menu under it. It closes with a press outside it and with Escape.
 *
 * @module     local_extendednav/components/common/Menu
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useCallback, useEffect, useRef, useState} from 'react';
import type {ReactNode} from 'react';
import {useText} from '../../text';
import Icon from './Icon';

interface MenuProps {
    /** What the menu is, as its element says it (data-menu). */
    name: string;
    label: string;
    /** What the button shows: its label when it is left out. */
    button?: ReactNode;
    /** The classes of a button that is not a select. */
    buttonClass?: string;
    buttonTitle?: string;
    /** Whether it narrows the list, which tints it. */
    active?: boolean;
    /** Clears what it narrows; it gives the menu a cross while it is active. */
    onClear?: () => void;
    className?: string;
    /** Whether the menu lines up with the end of its button. */
    end?: boolean;
    /** What the menu holds, given how to close it. */
    children: (close: () => void) => ReactNode;
}

/**
 * Draws the button and its menu.
 *
 * @param props What the button says and what the menu holds.
 * @returns The button and the menu.
 */
export default function Menu({name, label, button = label, buttonClass = 'custom-select form-select', buttonTitle, active = false,
    onClear, className = 'dropdown d-inline-flex', end = false, children}: MenuProps) {
    const text = useText();
    const [open, setOpen] = useState(false);
    const root = useRef<HTMLSpanElement>(null);
    const toggle = useRef<HTMLButtonElement>(null);
    const panel = useRef<HTMLSpanElement>(null);
    const close = useCallback(() => setOpen(false), []);

    useEffect(() => {
        if (!open) {
            return undefined;
        }
        const press = (event: PointerEvent): void => {
            if (event.target instanceof Node && !root.current?.contains(event.target)) {
                setOpen(false);
            }
        };
        // In the capture phase of the window, before Bootstrap looks at the keys of every dropdown menu of the document. A menu
        // inside this one closes first.
        const key = (event: KeyboardEvent): void => {
            if (event.key === 'Escape' && !panel.current?.querySelector('.dropdown-menu:not([hidden])')) {
                event.preventDefault();
                event.stopPropagation();
                setOpen(false);
                toggle.current?.focus();
            }
        };
        document.addEventListener('pointerdown', press);
        window.addEventListener('keydown', key, true);
        return () => {
            document.removeEventListener('pointerdown', press);
            window.removeEventListener('keydown', key, true);
        };
    }, [open]);

    const clear = `${text('moodle:clear')}: ${label}`;
    return <span className={className} data-menu={name} ref={root}>
        <button
            ref={toggle}
            type="button"
            className={`${buttonClass}${active ? ' border-primary' : ''}`}
            data-menu-toggle
            aria-haspopup="true"
            aria-expanded={open}
            aria-label={label}
            title={buttonTitle}
            onClick={() => setOpen(!open)}
        >{button}</button>
        {onClear && <button
            type="button"
            className="btn btn-link p-0"
            data-menu-clear
            hidden={!active}
            title={clear}
            aria-label={clear}
            onClick={() => {
                setOpen(false);
                onClear();
                toggle.current?.focus();
            }}
        ><Icon name="e/cancel" /></button>}
        <span
            ref={panel}
            className={`dropdown-menu show${end ? ' dropdown-menu-end' : ''}`}
            role="group"
            aria-label={label}
            hidden={!open}
        >{children(close)}</span>
    </span>;
}
