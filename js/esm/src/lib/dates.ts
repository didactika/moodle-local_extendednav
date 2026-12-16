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
 * The periods a list is filtered by, as a date field writes the days: year-month-day.
 *
 * @module     local_extendednav/lib/dates
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

/** The first and the last day of a period, each empty when it has no bound. */
export interface Period {
    datefrom: string;
    dateto: string;
}

/** The usual periods, in the order the menu lists them. */
export const PRESETS = ['today', 'week', 'month', 'last30'] as const;

export type Preset = (typeof PRESETS)[number];

/**
 * A day as a date field writes it.
 *
 * @param date The day.
 * @returns The day, as year-month-day.
 */
const iso = (date: Date): string =>
    [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');

/**
 * The days of a usual period.
 *
 * @param preset The period.
 * @param today The day it is counted from.
 * @returns Its first and its last day.
 */
export const presetPeriod = (preset: Preset, today = new Date()): Period => {
    const back = (days: number): Date => new Date(today.getFullYear(), today.getMonth(), today.getDate() - days);
    const first = {
        today,
        week: back(6),
        month: new Date(today.getFullYear(), today.getMonth(), 1),
        last30: back(29),
    }[preset];
    return {datefrom: iso(first), dateto: iso(today)};
};

/**
 * Which usual period two days are.
 *
 * @param period The two days.
 * @param today The day the periods are counted from.
 * @returns The period, or undefined when they are none of them.
 */
export const findPreset = ({datefrom, dateto}: Period, today = new Date()): Preset | undefined => PRESETS.find((preset) => {
    const days = presetPeriod(preset, today);
    return days.datefrom === datefrom && days.dateto === dateto;
});

/**
 * A period with one of its days changed, never the wrong way round: when the day just chosen passes the other one, the other one
 * moves to it.
 *
 * @param period The period as it was.
 * @param change The day chosen.
 * @returns The period.
 */
export const changeDay = (period: Period, change: Partial<Period>): Period => {
    const next = {...period, ...change};
    if (next.datefrom === '' || next.dateto === '' || next.datefrom <= next.dateto) {
        return next;
    }
    const day = change.datefrom ?? change.dateto ?? '';
    return {datefrom: day, dateto: day};
};
