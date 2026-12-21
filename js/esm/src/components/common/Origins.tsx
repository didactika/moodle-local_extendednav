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
 * The navigations of a page, to go from one to another: a column beside the list, or a select.
 *
 * @module     local_extendednav/components/common/Origins
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useId} from 'react';
import {redirect} from '@moodle/lms/core/location';
import {useText} from '../../text';
import type {Origin} from '../../types';
import Icon from './Icon';

/** The classes of an entry of the column. */
const ITEM = 'list-group-item list-group-item-action d-flex align-items-center gap-2';

/**
 * The select of the navigations.
 *
 * @param props The navigations.
 * @returns The select.
 */
function OriginSelect({origins}: {origins: Origin[]}) {
    const text = useText();
    const id = useId();
    return <>
        <label className="visually-hidden" htmlFor={id}>{text('navigations')}</label>
        <select
            className="form-select"
            id={id}
            data-region="originselect"
            data-searchable
            data-search-label={text('search_navigations')}
            data-noresults={text('noresults')}
            defaultValue={origins.find((origin) => origin.active)?.url}
            onChange={(event) => redirect(event.target.value)}
        >
            {origins.map((origin) => <option key={origin.key} value={origin.url}>{origin.short}</option>)}
        </select>
    </>;
}

/**
 * The select that goes over the list on a narrow screen.
 *
 * @param props The navigations.
 * @returns The select.
 */
export function OriginBar({origins}: {origins: Origin[]}) {
    const text = useText();
    return <nav className="d-lg-none" aria-label={text('navigations')} data-region="originbar">
        <OriginSelect origins={origins} />
    </nav>;
}

/**
 * The column of the navigations on a wide screen.
 *
 * @param props The navigations, and whether they take a select instead of a list.
 * @returns The column.
 */
export default function Origins({origins, compact = false}: {origins: Origin[]; compact?: boolean}) {
    const text = useText();
    return <nav className="d-none d-lg-block" aria-label={text('navigations')} data-region="origins">
        {compact ? <OriginSelect origins={origins} /> : <div className="card" data-region="originlist">
            <div className="list-group list-group-flush">
                {origins.map((origin) => <a
                    key={origin.key}
                    className={`${ITEM}${origin.active ? ' active' : ''}`}
                    href={origin.url}
                    aria-current={origin.active ? 'page' : undefined}
                    data-key={origin.key}
                >
                    <Icon name={origin.icon} component={origin.component} />
                    <span className="text-truncate">{origin.short}</span>
                    {origin.off && <span className="badge rounded-pill text-bg-secondary ms-auto">{text('navigation_off')}</span>}
                </a>)}
            </div>
        </div>}
    </nav>;
}
