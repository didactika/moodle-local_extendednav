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
 * The foot of a list: the rows per page, the rows shown and the arrows to the pages beside this one.
 *
 * @module     local_extendednav/components/common/Pager
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useId} from 'react';
import {offeredSizes, pageRange, shownSize} from '../../lib/paging';
import {useText} from '../../text';
import Icon from './Icon';

interface PagerProps {
    page: number;
    perpage: number;
    total: number;
    onChange: (changes: {page: number; perpage?: number}) => void;
}

/**
 * Draws the foot.
 *
 * @param props The page, its size, how many rows there are and what to do with a change.
 * @returns The foot.
 */
export default function Pager({page, perpage, total, onChange}: PagerProps) {
    const text = useText();
    const id = useId();
    const {from, to, lastpage} = pageRange(page, perpage, total);
    return <div className="px-3 py-2 border-top" data-region="foot" hidden={total === 0}>
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 small text-muted">
            <div className="d-none d-sm-flex align-items-center gap-2">
                <label htmlFor={id} className="mb-0">{text('rows_per_page')}</label>
                <select
                    className="form-select form-select-sm"
                    id={id}
                    data-region="perpage"
                    value={shownSize(perpage, total)}
                    onChange={(event) => onChange({page: 0, perpage: Number(event.target.value)})}
                >
                    {offeredSizes(total).map((size) => <option key={size} value={size}>{size || text('moodle:all')}</option>)}
                </select>
            </div>
            <div className="d-flex flex-wrap align-items-center gap-3 ms-auto">
                <span className="text-body text-nowrap" role="status" data-region="range">
                    {text('pager_range', {from, to, total})}
                </span>
                <div className="d-flex gap-1">
                    <button
                        type="button"
                        className="btn btn-outline-secondary btn-sm btn-icon"
                        data-action="prev"
                        title={text('previous_page')}
                        aria-label={text('previous_page')}
                        disabled={page <= 0}
                        onClick={() => onChange({page: page - 1})}
                    ><Icon name="i/previous" /></button>
                    <button
                        type="button"
                        className="btn btn-outline-secondary btn-sm btn-icon"
                        data-action="next"
                        title={text('next_page')}
                        aria-label={text('next_page')}
                        disabled={page >= lastpage}
                        onClick={() => onChange({page: page + 1})}
                    ><Icon name="i/next" /></button>
                </div>
            </div>
        </div>
    </div>;
}
