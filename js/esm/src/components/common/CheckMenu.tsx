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
 * A menu of checkboxes that filters a list: its button says what it filters, the one value chosen or how many are.
 *
 * @module     local_extendednav/components/common/CheckMenu
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useId} from 'react';
import {splitValues, toggleValue} from '../../lib/values';
import Menu from './Menu';

/** A value the menu offers. */
export interface CheckOption {
    value: string;
    label: string;
    /** The rows that have it, once they are known. */
    count?: number;
}

interface CheckMenuProps {
    name: string;
    label: string;
    options: CheckOption[];
    /** The values chosen, separated by commas. */
    value: string;
    onChange: (value: string) => void;
}

/**
 * What the button says for the values chosen.
 *
 * @param label What the menu filters.
 * @param options The values it offers.
 * @param chosen The values chosen.
 * @returns The words.
 */
const describe = (label: string, options: CheckOption[], chosen: string[]): string => {
    if (chosen.length > 1) {
        return `${label}: ${chosen.length}`;
    }
    return options.find((option) => option.value === chosen[0])?.label ?? label;
};

/**
 * Draws the menu.
 *
 * @param props What it filters, the values it offers and the ones chosen.
 * @returns The menu.
 */
export default function CheckMenu({name, label, options, value, onChange}: CheckMenuProps) {
    const id = useId();
    const chosen = splitValues(value);
    const order = options.map((option) => option.value);
    return <Menu
        name={name}
        label={label}
        button={<span data-region="menu-label">{describe(label, options, chosen)}</span>}
        active={chosen.length > 0}
        onClear={() => onChange('')}
    >
        {() => options.map((option) => <label key={option.value} className="dropdown-item" htmlFor={`${id}-${option.value}`}>
            <input
                type="checkbox"
                className="form-check-input"
                id={`${id}-${option.value}`}
                data-option={option.value}
                checked={chosen.includes(option.value)}
                onChange={(event) => onChange(toggleValue(value, option.value, event.target.checked, order))}
            />
            <span>{option.label}</span>
            <span className="badge text-bg-secondary ms-auto">{option.count}</span>
        </label>)}
    </Menu>;
}
