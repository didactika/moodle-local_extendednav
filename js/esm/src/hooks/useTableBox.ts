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
 * The box of the table of a list: it takes the height the window leaves it, its columns stay still whatever the table holds, and
 * another view of the list starts at its first row.
 *
 * @module     local_extendednav/hooks/useTableBox
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useCallback, useEffect, useLayoutEffect, useRef} from 'react';
import type {RefObject} from 'react';

/** The least height of a box, in pixels (18rem), however short the window is. */
const LEAST = 288;

/** The room left under a box, in pixels, for the margin of the page. */
const ROOM = 24;

/**
 * Gives a box the height the window leaves it, with what its card has under it.
 *
 * @param box The box.
 */
const fitHeight = (box: HTMLElement): void => {
    // A box that is hidden, while the empty state takes its place, keeps the height measured while it was shown.
    const card = box.closest<HTMLElement>('.card');
    if (!card || box.hidden) {
        return;
    }
    const {top, bottom} = box.getBoundingClientRect();
    const below = Math.max(0, card.getBoundingClientRect().bottom - bottom);
    // On the card, so the empty state that may take the place of the table and of its pager has the same height.
    card.style.setProperty('--dd-table-h', `${Math.max(LEAST, window.innerHeight - (top + window.scrollY) - below - ROOM)}px`);
    card.style.setProperty('--dd-foot-h', `${below}px`);
};

/**
 * Keeps the box of a table.
 *
 * @param drawn Whether the table has rows drawn.
 * @param view The view of the list: another one starts at its first row, the same one drawn again stays put.
 * @returns The ref of the box.
 */
export const useTableBox = (drawn: boolean, view: string): RefObject<HTMLDivElement | null> => {
    const ref = useRef<HTMLDivElement>(null);
    const measured = useRef<number | null>(null);

    // The width the browser gives each column the first time is kept, so a filter, an order or another page never moves them. They
    // are measured again when the box has changed width.
    const keepColumns = useCallback((): void => {
        const box = ref.current;
        const table = box?.querySelector('table');
        if (!box || !table || box.hidden || (measured.current !== null && Math.abs(measured.current - box.clientWidth) <= 1)) {
            return;
        }
        const heads = Array.from(table.tHead?.rows[0]?.cells ?? []);
        table.style.tableLayout = '';
        heads.forEach((head) => {
            head.style.width = '';
        });
        const widths = heads.map((head) => head.getBoundingClientRect().width);
        heads.forEach((head, index) => {
            head.style.width = `${widths[index]}px`;
        });
        table.style.tableLayout = 'fixed';
        measured.current = box.clientWidth;
    }, []);

    useLayoutEffect(() => {
        if (drawn) {
            keepColumns();
        }
    });

    useLayoutEffect(() => {
        if (ref.current) {
            ref.current.scrollTop = 0;
        }
    }, [view]);

    useEffect(() => {
        const fit = (): void => {
            if (ref.current) {
                fitHeight(ref.current);
                if (measured.current !== null) {
                    keepColumns();
                }
            }
        };
        fit();
        // Measured again when the window changes size, or when what is above the box finishes drawing and moves it.
        const observer = new ResizeObserver(fit);
        observer.observe(document.body);
        const card = ref.current?.closest('.card');
        if (card) {
            observer.observe(card);
        }
        window.addEventListener('resize', fit);
        return () => {
            observer.disconnect();
            window.removeEventListener('resize', fit);
        };
    }, [keepColumns]);

    return ref;
};
