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
 * The kinds of activity of the site: a search and the list, page by page. Each kind opens its navigation.
 *
 * @module     local_extendednav/kinds/index
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import List from 'local_extendednav/local/list';
import {init as fitTables} from 'local_extendednav/local/fit_tables';
import {init as initOriginSelect} from 'local_extendednav/local/origin_select';
import {getKinds} from 'local_extendednav/local/repository';

/**
 * Starts the list.
 *
 * @param {string} selector Selector of the element of the list.
 * @returns {Promise<List>}
 */
export const init = async(selector) => {
    fitTables();
    const root = document.querySelector(selector);
    const {opens} = JSON.parse(root.dataset.config);
    initOriginSelect(root.closest('[data-region="kinds"]'));
    const list = new List(root, {
        fetch: getKinds,
        template: 'local_extendednav/kinds/table',
        defaults: {search: '', page: 0, perpage: 12},
        args: ({search, page, perpage}) => ({opens, search, page, perpage}),
    });
    await list.init();
    return list;
};
