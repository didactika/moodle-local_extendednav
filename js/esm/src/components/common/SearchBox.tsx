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
 * The search of a list, with the magnifier inside the field and a button that empties it.
 *
 * @module     local_extendednav/components/common/SearchBox
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useId, useRef} from 'react';
import {useText} from '../../text';
import Icon from './Icon';

interface SearchBoxProps {
    label: string;
    value: string;
    onType: (value: string) => void;
    /** Searches without waiting, as Enter asks. */
    onSubmit: () => void;
}

/**
 * Draws the search.
 *
 * @param props What it looks for, what it holds and what to do with it.
 * @returns The search.
 */
export default function SearchBox({label, value, onType, onSubmit}: SearchBoxProps) {
    const text = useText();
    const id = useId();
    const field = useRef<HTMLInputElement>(null);
    return <form
        className="position-relative d-flex align-items-center"
        role="search"
        data-region="searchform"
        aria-label={label}
        onSubmit={(event) => {
            event.preventDefault();
            onSubmit();
        }}
    >
        <Icon name="a/search" />
        <label className="visually-hidden" htmlFor={id}>{label}</label>
        <input
            ref={field}
            className="form-control"
            type="search"
            id={id}
            data-region="search"
            placeholder={label}
            autoComplete="off"
            value={value}
            onChange={(event) => onType(event.target.value)}
        />
        {value !== '' && <button
            type="button"
            className="btn btn-link btn-icon btn-sm"
            data-action="clear-search"
            title={text('moodle:clear')}
            aria-label={text('moodle:clear')}
            onClick={() => {
                onType('');
                field.current?.focus();
            }}
        ><Icon name="e/cancel" /></button>}
    </form>;
}
