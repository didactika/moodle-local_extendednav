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
 * The kinds of activity of the site, each with what its navigation changes. A kind opens its nodes or its activity log, as the page
 * that lists them says.
 *
 * @module     local_extendednav/Kinds
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useCallback} from 'react';
import EmptyState from './components/common/EmptyState';
import Icon from './components/common/Icon';
import ListCard from './components/common/ListCard';
import Origins, {OriginBar} from './components/common/Origins';
import Screen from './components/common/Screen';
import Toolbar from './components/common/Toolbar';
import {useList} from './hooks/useList';
import {DEFAULT_PAGE_SIZE} from './lib/paging';
import {getKinds} from './repository';
import {useText} from './text';
import type {KindRow, ListState, Origin, ScreenProps} from './types';

/** The state the list starts from. */
const DEFAULTS = {search: '', page: 0, perpage: DEFAULT_PAGE_SIZE};

/** What the page receives. */
export interface KindsProps {
    /** What a kind opens: manage or activity. */
    opens: string;
    name: string;
    description: string;
    origins: Origin[];
}

/**
 * A kind of activity.
 *
 * @param props Its row.
 * @returns The row.
 */
function Row({row}: {row: KindRow}) {
    const text = useText();
    const none = <span className="text-muted">—</span>;
    return <tr data-key={row.key}>
        <th scope="row">
            <span className="d-flex align-items-center gap-2">
                <span className="text-muted" data-region="nodeicon"><Icon name="monologo" component={row.component} /></span>
                <span className="d-flex flex-column overflow-hidden">
                    <span className="d-flex align-items-center gap-2">
                        <a className="fw-bold text-truncate" href={row.url} title={row.name}>{row.name}</a>
                        {row.off && <span className="badge rounded-pill text-bg-secondary">{text('navigation_off')}</span>}
                    </span>
                    <span className="small text-muted fw-normal text-truncate" title={row.usage}>{row.usage}</span>
                </span>
            </span>
        </th>
        <td className="d-none d-md-table-cell">
            <span className="d-inline-flex flex-wrap align-items-center gap-1">
                <span className="small text-muted me-1">{row.itemslabel}</span>
                {row.changes.map(({label}) => <span key={label} className="badge rounded-pill text-bg-light">{label}</span>)}
            </span>
        </td>
        <td className="text-end d-none d-md-table-cell">{row.exceptions || none}</td>
        <td className="text-end text-nowrap d-none d-lg-table-cell">{row.lastchange || none}</td>
    </tr>;
}

/**
 * The page.
 *
 * @param props What each kind opens and the navigations beside them.
 * @returns The page.
 */
function Page({opens, name, description, origins}: KindsProps) {
    const text = useText();
    const list = useList(DEFAULTS, useCallback((state: ListState) => getKinds({opens, ...state}), [opens]));
    return <div className="len" data-region="kinds">
        {description && <p className="text-muted mb-0">{description}</p>}
        <OriginBar origins={origins} />
        <div className="d-grid gap-3" data-region="head">
            <h2 className="h4 fw-bold mb-0">{name}</h2>
            <p className="small text-muted mb-0">{text('kinds_desc')}</p>
        </div>
        <div data-region="layout">
            <Origins origins={origins} />
            <div className="d-grid gap-3" data-region="origin">
                <section data-region="list" aria-label={text('kinds_caption')}>
                    <ListCard
                        list={list}
                        caption={text('kinds_caption')}
                        columns={[
                            {name: 'kind', label: text('kinds_kind')},
                            {name: 'changes', label: text('kinds_changes'), className: 'd-none d-md-table-cell'},
                            {name: 'exceptions', label: text('kinds_exceptions'), className: 'text-end d-none d-md-table-cell'},
                            {name: 'lastchange', label: text('kinds_lastchange'), className: 'text-end d-none d-lg-table-cell'},
                        ]}
                        rows={list.answer?.rows.map((row) => <Row key={row.key} row={row} />)}
                        empty={<EmptyState icon="i/activities" title={text('noresults')} text="" />}
                        filtered={list.state.search !== ''}
                        onClear={() => void list.update({search: ''})}
                        toolbar={<Toolbar
                            label={text('kinds_search')}
                            typed={list.typed}
                            onType={list.type}
                            onSearch={list.searchNow}
                        />}
                    />
                </section>
            </div>
        </div>
    </div>;
}

/**
 * The page with its texts.
 *
 * @param props What the server sends.
 * @returns The page.
 */
export default function Kinds({strings, ...props}: KindsProps & ScreenProps) {
    return <Screen strings={strings}><Page {...props} /></Screen>;
}
