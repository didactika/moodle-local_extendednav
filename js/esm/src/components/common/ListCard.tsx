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
 * The card of a list: what goes over the table, the table with its rows, its skeleton while it loads, and what takes its place
 * when there is nothing to show or it could not be loaded.
 *
 * @module     local_extendednav/components/common/ListCard
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useEffect} from 'react';
import type {ReactNode} from 'react';
import type {ListControl} from '../../hooks/useList';
import {useTableBox} from '../../hooks/useTableBox';
import {loadModule} from '../../moodle';
import {useText} from '../../text';
import type {ListAnswer, ListState} from '../../types';
import {NoResults} from './EmptyState';
import ErrorState from './ErrorState';
import Pager from './Pager';

/** What the card shows. */
type Stage = 'loading' | 'failed' | 'empty' | 'rows';

/** The module of the menus of the selects. */
interface SelectMenus {
    init(): void;
}

/** The rows of the skeleton. */
const SKELETON_ROWS = 6;

/** A column of the table. */
export interface Column {
    /** Which column it is, as its cells say it (data-column). */
    name: string;
    label: ReactNode;
    /** The classes of its cells, which may hide it on a narrow screen. */
    className?: string;
    /** The order of the list by this column, when it can be ordered by it. */
    sort?: {direction: 'asc' | 'desc'; onToggle: () => void};
}

interface ListCardProps<S extends ListState, A extends ListAnswer<unknown>> {
    list: ListControl<S, A>;
    /** What the table holds, for whoever does not see it. */
    caption: string;
    columns: Column[];
    /** The rows of the page drawn. */
    rows: ReactNode;
    /** What is said when the list has nothing in it. */
    empty: ReactNode;
    /** Whether a search or a filter narrows the list, and what clears them. */
    filtered: boolean;
    onClear: () => void;
    toolbar: ReactNode;
    /** What goes between the toolbar and the table. */
    head?: ReactNode;
    /** The foot, when it is not the pager. */
    foot?: ReactNode;
}

/**
 * What the card shows.
 *
 * @param answer The page drawn, if there is one.
 * @param error Why the last load failed, if it did.
 * @param slow Whether the load takes long enough to show the skeleton.
 * @returns The skeleton, why it failed, that it is empty, or the rows.
 */
const stageOf = (answer: ListAnswer<unknown> | null, error: string | null, slow: boolean): Stage => {
    if (slow) {
        return 'loading';
    }
    if (error !== null) {
        return 'failed';
    }
    if (answer === null) {
        return 'loading';
    }
    return answer.total === 0 ? 'empty' : 'rows';
};

/**
 * The head of a column, with a button when the list can be ordered by it.
 *
 * @param props The column.
 * @returns The cell.
 */
function Heading({name, label, className, sort}: Column) {
    return <th
        scope="col"
        className={className}
        data-column={name}
        data-sort={sort && name}
        aria-sort={sort && (sort.direction === 'asc' ? 'ascending' : 'descending')}
    >{sort ? <button type="button" className="btn btn-link" onClick={sort.onToggle}>{label}</button> : label}</th>;
}

/**
 * Rows of the right height, while the ones of the list arrive.
 *
 * @param props The columns of the table.
 * @returns The rows.
 */
function Skeleton({columns}: {columns: Column[]}) {
    return Array.from({length: SKELETON_ROWS}, (_, row) => <tr key={row} aria-hidden="true">
        {columns.map(({name, className}) => <td key={name} className={className} data-column={name}>
            <span className="placeholder" />
        </td>)}
    </tr>);
}

/**
 * What takes the place of the table: why it could not be loaded, or that it has nothing in it.
 *
 * @param props Which of the two, and what each says.
 * @returns The two places, one of them shown at most.
 */
function Instead({failure, nothing, onRetry}: {failure: string | null; nothing: ReactNode; onRetry: () => void}) {
    return <>
        <div data-region="empty" hidden={!nothing}>{nothing}</div>
        <div data-region="error" hidden={failure === null}>
            {failure !== null && <ErrorState message={failure} onRetry={onRetry} />}
        </div>
    </>;
}

/**
 * Draws the card.
 *
 * @param props The list, its table and what goes around it.
 * @returns The card.
 */
export default function ListCard<S extends ListState, A extends ListAnswer<unknown>>(props: ListCardProps<S, A>) {
    const {list, columns, toolbar, head} = props;
    const text = useText();
    const {answer, error, busy, slow, state, view} = list;
    const stage = stageOf(answer, error, slow);
    const nothing = stage === 'empty';
    const covered = nothing || stage === 'failed';
    const box = useTableBox(stage === 'rows', view);

    useEffect(() => {
        // The selects of the page open the menu of the design system, as in the forms of the plugin.
        void loadModule<SelectMenus>('local_extendednav/local/select_menu').then((module) => module.init());
    }, []);

    return <div className="card">
        {toolbar}
        {head}
        <div ref={box} className="table-responsive" data-region="tablewrap" aria-busy={busy || undefined} hidden={covered}>
            <table className="table w-100">
                <caption className="visually-hidden">{props.caption}</caption>
                <thead>
                    <tr>{columns.map((column) => <Heading key={column.name} {...column} />)}</tr>
                </thead>
                <tbody>
                    {stage === 'loading' ? <Skeleton columns={columns} /> : props.rows}
                </tbody>
            </table>
        </div>
        <Instead
            failure={stage === 'failed' ? error : null}
            nothing={nothing && (props.filtered ? <NoResults onClear={props.onClear} /> : props.empty)}
            onRetry={() => void list.reload()}
        />
        {!covered && answer !== null && (props.foot ?? <Pager
            page={state.page}
            perpage={state.perpage}
            total={answer.total}
            onChange={(changes) => void list.update(changes as Partial<S>)}
        />)}
        <span className="visually-hidden" role="status">{busy && slow && text('moodle:loading')}</span>
    </div>;
}
