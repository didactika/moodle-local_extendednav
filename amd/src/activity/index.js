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
 * The activity log of a navigation, newest first, narrowed by a search (a node key or the name of a person), by the menu of the
 * actions and by a menu of the date whose two days never go the wrong way round, as every list of the design system.
 *
 * @module     local_extendednav/activity/index
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import Modal from 'core/modal';
import Templates from 'core/templates';
import {init as initDateFilter} from 'local_extendednav/activity/date_filter';
import List from 'local_extendednav/local/list';
import {init as fitTables} from 'local_extendednav/local/fit_tables';
import {init as filterGroup} from 'local_extendednav/local/filter_group';
import {init as initOriginSelect} from 'local_extendednav/local/origin_select';
import {getActivity} from 'local_extendednav/local/repository';
import Selectors from 'local_extendednav/local/selectors';
import {loadStrings} from 'local_extendednav/local/strings';

/** Strings of the page. */
const STRINGS = ['activity_empty_title', 'activity_empty_text', 'activity_nolog', {key: 'changes_of', param: '{key}'},
    {key: 'changes_title', param: '{key}'}];

/**
 * Starts the activity log.
 *
 * @param {string} selector Selector of the element of the list.
 * @returns {Promise<List>}
 */
export const init = async(selector) => {
    // The box of the table takes the height the window leaves it.
    fitTables();
    const root = document.querySelector(selector);
    const config = JSON.parse(root.dataset.config);
    const filters = root.querySelector(Selectors.regions.filters);
    const reset = filters.querySelector(Selectors.actions.clearfilters);
    const t = await loadStrings(STRINGS);
    let haslog = true;
    let list = null;
    // When the menus do not fit beside the search they are grouped in one menu, Filters.
    const group = filterGroup(filters);
    const dates = await initDateFilter(root.querySelector('[data-menu="date"]'), {
        state: () => list.state,
        change: (days) => list.update({page: 0, ...days}),
    });

    list = new List(root, {
        fetch: getActivity,
        template: 'local_extendednav/activity/table',
        defaults: {search: '', status: '', datefrom: '', dateto: '', sort: 'time', direction: 'desc', page: 0, perpage: 12},
        args: (state) => ({
            menu: config.menu,
            search: state.search,
            status: state.status,
            datefrom: state.datefrom,
            dateto: state.dateto,
            direction: state.direction === 'asc' ? 'asc' : 'desc',
            page: state.page,
            perpage: state.perpage,
        }),
        context: (response) => {
            haslog = response.haslog;
            return {rows: response.rows.map((row) => ({...row, changeslabel: t.changes_of.replace('{key}', row.nodekey)}))};
        },
        isFiltered: (state) => Boolean(state.search || state.status || state.datefrom || state.dateto),
        cleared: {status: '', datefrom: '', dateto: ''},
        empty: () => ({
            icon: 'i/report',
            title: t.activity_empty_title,
            text: haslog ? t.activity_empty_text : t.activity_nolog,
        }),
        // The button that clears every filter is enabled while any of them is applied.
        onRender: (response, {state}) => {
            const dated = dates.paint();
            reset.disabled = !state.search && !state.status && !dated;
            group.count((state.status ? 1 : 0) + (dated ? 1 : 0));
        },
    });

    initOriginSelect(root.closest('[data-region="activity"]'));

    // The fields of a change open the dialog that gives each one before and after.
    root.addEventListener('click', async(event) => {
        const button = event.target.closest('[data-action="changes"]');
        const row = button ? list.rows.find((item) => String(item.id) === button.dataset.id) : null;
        if (!row) {
            return;
        }
        const modal = await Modal.create({
            title: t.changes_title.replace('{key}', row.nodekey),
            body: Templates.render('local_extendednav/activity/changes', {changes: row.changes, time: row.time, user: row.user}),
            removeOnClose: true,
        });
        modal.show();
    });

    await list.init();
    return list;
};
