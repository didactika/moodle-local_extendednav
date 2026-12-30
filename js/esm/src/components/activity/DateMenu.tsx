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
 * The menu that filters the activity log by its dates: the usual periods and, under them, the first and the last day.
 *
 * @module     local_extendednav/components/activity/DateMenu
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useId} from 'react';
import {changeDay, findPreset, presetPeriod, PRESETS, today} from '../../lib/dates';
import type {Period} from '../../lib/dates';
import {useText} from '../../text';
import type {Text} from '../../types';
import Menu from '../common/Menu';

/**
 * What the button says: the usual period chosen, the two days or the one of them that bounds the list.
 *
 * @param period The days.
 * @param text The texts of the screen.
 * @param timezone The time zone the usual periods are counted in.
 * @returns The words.
 */
const describe = (period: Period, text: Text, timezone: string): string => {
    const {datefrom, dateto} = period;
    const preset = findPreset(period, today(timezone));
    if (preset) {
        return text(`filter_date_${preset}`);
    }
    if (datefrom && dateto) {
        return text('filter_date_range', {from: datefrom, to: dateto});
    }
    if (datefrom) {
        return text('filter_date_since', datefrom);
    }
    return dateto ? text('filter_date_until', dateto) : text('activity_filter_date');
};

/**
 * Draws the menu.
 *
 * @param props The days that bound the list, the time zone they are read in and what to do with others.
 * @returns The menu.
 */
export default function DateMenu({period, timezone, onChange}: {
    period: Period;
    timezone: string;
    onChange: (period: Period) => void;
}) {
    const text = useText();
    const id = useId();
    const days = [
        {name: 'datefrom', label: text('activity_from')},
        {name: 'dateto', label: text('activity_to')},
    ] as const;
    return <Menu
        name="date"
        label={text('activity_filter_date')}
        button={<span data-region="menu-label">{describe(period, text, timezone)}</span>}
        active={period.datefrom !== '' || period.dateto !== ''}
        onClear={() => onChange({datefrom: '', dateto: ''})}
    >
        {(close) => <>
            {PRESETS.map((preset) => <button
                key={preset}
                type="button"
                className="dropdown-item"
                data-preset={preset}
                onClick={() => {
                    close();
                    onChange(presetPeriod(preset, today(timezone)));
                }}
            >{text(`filter_date_${preset}`)}</button>)}
            <span className="dropdown-divider d-block" />
            <span className="d-flex gap-2 px-3 pt-1 pb-2">
                {days.map(({name, label}) => <span key={name} className="d-block flex-fill">
                    <label className="small mb-1" htmlFor={`${id}-${name}`}>{label}</label>
                    <input
                        className="form-control form-control-sm"
                        type="date"
                        id={`${id}-${name}`}
                        name={name}
                        value={period[name]}
                        onChange={(event) => onChange(changeDay(period, {[name]: event.target.value}))}
                    />
                </span>)}
            </span>
        </>}
    </Menu>;
}
