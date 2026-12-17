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
 * Every category, course and activity that changes a navigation, to look them up from the site administration.
 *
 * @module     local_extendednav/Exceptions
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import CheckMenu from './components/common/CheckMenu';
import EmptyState from './components/common/EmptyState';
import Icon from './components/common/Icon';
import ListCard from './components/common/ListCard';
import Screen from './components/common/Screen';
import Toolbar from './components/common/Toolbar';
import {useList} from './hooks/useList';
import {DEFAULT_PAGE_SIZE} from './lib/paging';
import {getExceptions} from './repository';
import {useText} from './text';
import type {ExceptionRow, ScreenProps} from './types';

/** The state the list starts from. */
const DEFAULTS = {search: '', kind: '', page: 0, perpage: DEFAULT_PAGE_SIZE};

/**
 * A category, a course or an activity, with what it changes in each navigation.
 *
 * @param props Its row.
 * @returns The row.
 */
function Row({row}: {row: ExceptionRow}) {
    const text = useText();
    const open = text('exceptions_open', row.name);
    return <tr data-contextid={row.contextid}>
        <th scope="row">
            <span className="d-flex align-items-center gap-2">
                <span className="text-muted"><Icon name={row.icon} component={row.component} /></span>
                <span className="d-flex flex-column overflow-hidden">
                    <a className="fw-bold text-truncate" href={row.url} title={row.name}>{row.name}</a>
                    {row.path && <span className="small text-muted text-truncate" title={row.path}>{row.path}</span>}
                </span>
            </span>
        </th>
        <td className="d-none d-md-table-cell">
            <span className="d-inline-flex flex-wrap gap-1">
                {row.navigations.map((navigation) => <a
                    key={navigation.url}
                    className="badge rounded-pill text-bg-light text-decoration-none"
                    href={navigation.url}
                >{[navigation.name, ...navigation.changes].join(text('separator'))}</a>)}
            </span>
        </td>
        <td className="text-end text-nowrap" data-column="actions">
            <a className="btn btn-primary btn-tonal btn-icon btn-sm" href={row.url} title={open} aria-label={open}>
                <Icon name="t/edit" />
            </a>
        </td>
    </tr>;
}

/**
 * The page.
 *
 * @returns The page.
 */
function Page() {
    const text = useText();
    const list = useList(DEFAULTS, getExceptions);
    const {state, answer} = list;
    const counts = answer?.counts ?? {};
    const clear = (): void => void list.update({search: '', kind: ''});
    const filtered = state.search !== '' || state.kind !== '';

    return <div className="len" data-region="exceptions">
        <p className="text-muted">{text('exceptions_overview_desc')}</p>
        <section data-region="list" aria-label={text('exceptions_overview')}>
            <ListCard
                list={list}
                caption={text('exceptions_overview')}
                columns={[
                    {name: 'context', label: text('exceptions_context')},
                    {name: 'navigations', label: text('navigations'), className: 'd-none d-md-table-cell'},
                    {
                        name: 'actions',
                        label: <span className="visually-hidden">{text('moodle:actions')}</span>,
                        className: 'text-end',
                    },
                ]}
                rows={answer?.rows.map((row) => <Row key={row.contextid} row={row} />)}
                empty={<EmptyState
                    icon="i/withsubcat"
                    title={text('exceptions_empty_title')}
                    text={text('exceptions_empty_text')}
                />}
                filtered={filtered}
                onClear={clear}
                toolbar={<Toolbar
                    label={text('exceptions_search')}
                    typed={list.typed}
                    onType={list.type}
                    onSearch={list.searchNow}
                    onClear={clear}
                    filtered={filtered}
                    filters={[{
                        key: 'kind',
                        active: state.kind !== '',
                        menu: <CheckMenu
                            name="kind"
                            label={text('exceptions_kind')}
                            value={state.kind}
                            onChange={(kind) => void list.update({kind})}
                            options={[
                                {value: 'category', label: text('moodle:categories'), count: counts.category},
                                {value: 'course', label: text('moodle:courses'), count: counts.course},
                                {value: 'activity', label: text('moodle:activities'), count: counts.activity},
                            ]}
                        />,
                    }]}
                />}
            />
        </section>
    </div>;
}

/**
 * The page with its texts.
 *
 * @param props What the server sends.
 * @returns The page.
 */
export default function Exceptions({strings}: ScreenProps) {
    return <Screen strings={strings}><Page /></Screen>;
}
