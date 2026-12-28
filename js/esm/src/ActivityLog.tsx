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
 * The activity log of a navigation: who created, changed or deleted each node, and when.
 *
 * @module     local_extendednav/ActivityLog
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useState} from 'react';
import ChangesDialog from './components/activity/ChangesDialog';
import DateMenu from './components/activity/DateMenu';
import CheckMenu from './components/common/CheckMenu';
import EmptyState from './components/common/EmptyState';
import ListCard from './components/common/ListCard';
import Origins, {OriginBar} from './components/common/Origins';
import Screen from './components/common/Screen';
import Toolbar from './components/common/Toolbar';
import {useList} from './hooks/useList';
import {DEFAULT_PAGE_SIZE} from './lib/paging';
import {getActivity} from './repository';
import {useText} from './text';
import type {ActivityRow, Origin, ScreenProps} from './types';

/** The state the list starts from. */
const DEFAULTS = {
    search: '', status: '', datefrom: '', dateto: '', sort: 'time', direction: 'desc', page: 0, perpage: DEFAULT_PAGE_SIZE,
};

/** What clears every filter. */
const CLEARED = {search: '', status: '', datefrom: '', dateto: ''};

/** What the page receives. */
export interface ActivityLogProps {
    menu: string;
    name: string;
    origins: Origin[];
    /** Whether the entries from before the plugin kept its own log are still being copied. */
    copying: boolean;
    /** The time zone the days of the filter are read in. */
    timezone: string;
}

/**
 * An entry of the log.
 *
 * @param props The entry and what opens its changes.
 * @returns The row.
 */
function Row({row, onChanges}: {row: ActivityRow; onChanges: (button: HTMLElement) => void}) {
    const text = useText();
    const badge = <span className={`badge rounded-pill text-bg-${row.tone}`}>{row.actionlabel}</span>;
    return <tr>
        <td className="text-nowrap">{row.time}</td>
        <th scope="row">
            <span className="d-flex flex-column overflow-hidden">
                {row.editurl
                    ? <a className="text-truncate" href={row.editurl}><code>{row.nodekey}</code></a>
                    : <code className="text-truncate" title={row.nodekey}>{row.nodekey}</code>}
                {row.changedfields && <button
                    type="button"
                    className="btn btn-link p-0 small text-start text-truncate"
                    data-action="changes"
                    title={text('changes_of', row.nodekey)}
                    onClick={(event) => onChanges(event.currentTarget)}
                >{row.changedfields}</button>}
                <span className="d-flex d-md-none align-items-center gap-2 small text-muted text-truncate">
                    {badge}<span className="text-truncate">{row.user}</span>
                </span>
            </span>
        </th>
        <td className="d-none d-md-table-cell">{badge}</td>
        <td className="d-none d-md-table-cell text-nowrap">{row.userurl ? <a href={row.userurl}>{row.user}</a> : '-'}</td>
        <td className="d-none d-lg-table-cell text-nowrap">{row.ip || '-'}</td>
    </tr>;
}

/**
 * The page.
 *
 * @param props The navigation and the others beside it.
 * @returns The page.
 */
function Page({menu, name, origins, copying, timezone}: ActivityLogProps) {
    const text = useText();
    const list = useList(DEFAULTS, ({sort: _, ...state}) => getActivity({
        ...state,
        menu,
        direction: state.direction === 'asc' ? 'asc' : 'desc',
    }));
    const [opened, setOpened] = useState<{row: ActivityRow; trigger: HTMLElement} | null>(null);
    const {state, answer} = list;
    const counts = answer?.counts ?? {};
    const dated = state.datefrom !== '' || state.dateto !== '';
    const filtered = state.search !== '' || state.status !== '' || dated;
    const clear = (): void => void list.update(CLEARED);
    const direction = state.direction === 'asc' ? 'asc' : 'desc';

    return <div className="len" data-region="activity">
        <OriginBar origins={origins} />
        <div className="d-grid gap-3" data-region="head">
            <h2 className="h4 fw-bold mb-0">{name}</h2>
            {copying && <div className="alert alert-info mb-0" role="status">{text('activity_copying')}</div>}
        </div>
        <div data-region="layout">
            <Origins origins={origins} />
            <div className="d-grid gap-3" data-region="origin">
                <section data-region="list" aria-label={text('activity_log')}>
                    <ListCard
                        list={list}
                        caption={text('list_caption_activity')}
                        columns={[
                            {
                                name: 'time',
                                label: text('moodle:time'),
                                sort: {
                                    direction,
                                    onToggle: () => void list.update({direction: direction === 'asc' ? 'desc' : 'asc'}),
                                },
                            },
                            {name: 'node', label: text('activity_node')},
                            {name: 'action', label: text('moodle:action'), className: 'd-none d-md-table-cell'},
                            {name: 'user', label: text('moodle:user'), className: 'd-none d-md-table-cell'},
                            {name: 'ip', label: text('moodle:ip_address'), className: 'd-none d-lg-table-cell'},
                        ]}
                        rows={answer?.rows.map((row) => <Row
                            key={row.id}
                            row={row}
                            onChanges={(trigger) => setOpened({row, trigger})}
                        />)}
                        empty={<EmptyState
                            icon="i/report"
                            title={text('activity_empty_title')}
                            text={text('activity_empty_text')}
                        />}
                        filtered={filtered}
                        onClear={clear}
                        toolbar={<Toolbar
                            label={text('activity_search')}
                            typed={list.typed}
                            onType={list.type}
                            onSearch={list.searchNow}
                            onClear={clear}
                            filtered={filtered}
                            filters={[
                                {
                                    key: 'status',
                                    active: state.status !== '',
                                    menu: <CheckMenu
                                        name="status"
                                        label={text('activity_filter_action')}
                                        value={state.status}
                                        onChange={(status) => void list.update({status})}
                                        options={['created', 'updated', 'deleted'].map((value) => ({
                                            value,
                                            label: text(`action_${value}`),
                                            count: counts[value],
                                        }))}
                                    />,
                                },
                                {
                                    key: 'date',
                                    active: dated,
                                    menu: <DateMenu
                                        period={{datefrom: state.datefrom, dateto: state.dateto}}
                                        timezone={timezone}
                                        onChange={(period) => void list.update(period)}
                                    />,
                                },
                            ]}
                        />}
                    />
                </section>
            </div>
        </div>
        {opened && <ChangesDialog {...opened} onClose={() => setOpened(null)} />}
    </div>;
}

/**
 * The page with its texts.
 *
 * @param props What the server sends.
 * @returns The page.
 */
export default function ActivityLog({strings, ...props}: ActivityLogProps & ScreenProps) {
    return <Screen strings={strings}><Page {...props} /></Screen>;
}
