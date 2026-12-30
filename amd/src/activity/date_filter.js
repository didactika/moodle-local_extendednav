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
 * The menu of the date of the activity log: the usual periods and the two days that bound any other one.
 *
 * @module     local_extendednav/activity/date_filter
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import Selectors from 'local_extendednav/local/selectors';
import {loadStrings} from 'local_extendednav/local/strings';

/**
 * A day as a date field writes it.
 *
 * @param {Date} date The day.
 * @returns {string} The day, as year-month-day.
 */
const iso = (date) => [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')]
    .join('-');

/**
 * The current day in a time zone, as a date whose local year, month and day are those of that day. A zone the browser does not
 * know gives the day of the browser.
 *
 * @param {string} timezone The name of the zone.
 * @returns {Date} The day.
 */
const today = (timezone) => {
    const now = new Date();
    try {
        const parts = new Intl.DateTimeFormat('en-CA', {timeZone: timezone, year: 'numeric', month: '2-digit', day: '2-digit'})
            .formatToParts(now);
        const part = (type) => Number(parts.find((item) => item.type === type).value);
        return new Date(part('year'), part('month') - 1, part('day'));
    } catch (error) {
        if (error instanceof RangeError) {
            return now;
        }
        throw error;
    }
};

/**
 * The usual periods, counted from today.
 *
 * @param {Date} today The day they are counted from.
 * @returns {Object<string, string[]>} The first and the last day of each period.
 */
const periods = (today) => {
    const back = (days) => new Date(today.getFullYear(), today.getMonth(), today.getDate() - days);
    return {
        today: [iso(today), iso(today)],
        week: [iso(back(6)), iso(today)],
        month: [iso(new Date(today.getFullYear(), today.getMonth(), 1)), iso(today)],
        last30: [iso(back(29)), iso(today)],
    };
};

/**
 * Two days that bound a period, never the wrong way round: when the day just chosen passes the other one, the other one moves to
 * it.
 *
 * @param {string} from The first day, or empty.
 * @param {string} to The last day, or empty.
 * @param {string} changed Which of the two was just chosen: from or to.
 * @returns {string[]} The two days, in order.
 */
const orderedDays = (from, to, changed) => {
    if (from === '' || to === '' || from <= to) {
        return [from, to];
    }
    return changed === 'from' ? [from, from] : [to, to];
};

/**
 * Wires the menu.
 *
 * @param {HTMLElement} menu The element of the menu.
 * @param {Object} options What it works on.
 * @param {Function} options.state Returns the state of the list, with datefrom and dateto.
 * @param {Function} options.change Called with the days chosen: {datefrom, dateto}.
 * @param {string} options.timezone The time zone the usual periods are counted in.
 * @returns {Promise<{paint: Function}>} Draws the menu for the state, and returns whether it narrows the list.
 */
export const init = async(menu, {state, change, timezone}) => {
    const toggle = menu.querySelector(Selectors.menu.toggle);
    const panel = menu.querySelector(Selectors.menu.panel);
    const clear = menu.querySelector(Selectors.menu.clear);
    const from = menu.querySelector('input[name="datefrom"]');
    const to = menu.querySelector('input[name="dateto"]');
    const t = await loadStrings([
        {key: 'filter_date_range', param: {from: '{from}', to: '{to}'}},
        {key: 'filter_date_since', param: '{n}'},
        {key: 'filter_date_until', param: '{n}'},
    ]);

    /**
     * Opens or closes the menu.
     *
     * @param {boolean} show Whether it opens.
     */
    const open = (show) => {
        panel.hidden = !show;
        toggle.setAttribute('aria-expanded', show ? 'true' : 'false');
    };

    toggle.addEventListener('click', () => open(panel.hidden));
    menu.addEventListener('click', (event) => {
        const preset = event.target.closest('[data-preset]');
        if (preset) {
            const [datefrom, dateto] = periods(today(timezone))[preset.dataset.preset];
            open(false);
            change({datefrom, dateto});
        }
    });
    from.addEventListener('change', () => {
        const [datefrom, dateto] = orderedDays(from.value, state().dateto || '', 'from');
        change({datefrom, dateto});
    });
    to.addEventListener('change', () => {
        const [datefrom, dateto] = orderedDays(state().datefrom || '', to.value, 'to');
        change({datefrom, dateto});
    });
    clear.addEventListener('click', () => {
        open(false);
        change({datefrom: '', dateto: ''});
        toggle.focus();
    });
    // The menu closes with a press outside it, never with the one on its own button, and with Escape in the capture phase,
    // before Bootstrap 5 looks at the keys of every dropdown menu.
    document.addEventListener('pointerdown', (event) => {
        if (event.target instanceof Node && !menu.contains(event.target)) {
            open(false);
        }
    });
    window.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !panel.hidden) {
            event.stopPropagation();
            open(false);
            toggle.focus();
        }
    }, true);

    return {
        // The button says the period chosen, the two days or one of them, tinted and with its cross while it narrows the list.
        paint: () => {
            const {datefrom, dateto} = state();
            const found = Object.entries(periods(today(timezone))).find(([, days]) => days[0] === datefrom && days[1] === dateto);
            const label = toggle.querySelector(Selectors.menu.label);
            let text = label.dataset.label;
            if (found) {
                text = menu.querySelector(`[data-preset="${found[0]}"]`).textContent.trim();
            } else if (datefrom && dateto) {
                text = t.filter_date_range.replace('{from}', datefrom).replace('{to}', dateto);
            } else if (datefrom) {
                text = t.filter_date_since.replace('{n}', datefrom);
            } else if (dateto) {
                text = t.filter_date_until.replace('{n}', dateto);
            }
            const active = Boolean(datefrom || dateto);
            label.textContent = text;
            toggle.classList.toggle('border-primary', active);
            clear.hidden = !active;
            from.value = datefrom || '';
            to.value = dateto || '';
            return active;
        },
    };
};
