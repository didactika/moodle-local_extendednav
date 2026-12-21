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
 * What takes the place of the rows of a list that has none: the first time, or after a search or a filter.
 *
 * @module     local_extendednav/components/common/EmptyState
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import type {ReactNode} from 'react';
import {useText} from '../../text';
import Icon from './Icon';

/** What a list with nothing in it says. */
export interface EmptyStateProps {
    icon: string;
    title: string;
    text: string;
    /** What can be done about it. */
    children?: ReactNode;
}

/**
 * Says that the list has nothing in it.
 *
 * @param props The icon, the words and what can be done.
 * @returns The message.
 */
export default function EmptyState({icon, title, text, children}: EmptyStateProps) {
    return <div className="d-flex flex-column align-items-center gap-2 px-4 py-5 text-center">
        <span className="icon-box"><Icon name={icon} /></span>
        <p className="fw-bold mb-0">{title}</p>
        <p className="text-muted mb-0">{text}</p>
        {children}
    </div>;
}

/**
 * Says that nothing matches the search and the filters, with a button that clears them.
 *
 * @param props What clears them.
 * @returns The message.
 */
export function NoResults({onClear}: {onClear: () => void}) {
    const text = useText();
    return <EmptyState icon="a/search" title={text('empty_search_title')} text={text('empty_search_text')}>
        <button
            type="button"
            className="btn btn-outline-secondary"
            data-action="clearfilters"
            onClick={(event) => {
                // The button goes away with the message, so the focus goes to the search.
                event.currentTarget.closest('.card')?.querySelector<HTMLElement>('[data-region="search"]')?.focus();
                onClear();
            }}
        >{text('clear_filters')}</button>
    </EmptyState>;
}
