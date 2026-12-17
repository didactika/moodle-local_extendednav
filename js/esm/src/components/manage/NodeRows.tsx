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
 * The rows of the list of nodes. A row is dragged by its handle, alone or with the selected siblings, and its handle also moves it
 * with the arrow keys.
 *
 * @module     local_extendednav/components/manage/NodeRows
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useState} from 'react';
import type {DragEvent} from 'react';
import {canDrop, movingWith} from '../../lib/nodes';
import type {ActionName} from '../../lib/nodes';
import {useText} from '../../text';
import type {NodeRow} from '../../types';
import Icon from '../common/Icon';

/** What can be done with the rows. */
export interface NodeHandlers {
    editUrl: (row: NodeRow) => string;
    onSelect: (row: NodeRow, on: boolean) => void;
    onOpen: (key: string) => void;
    onExplain: (row: NodeRow, button: HTMLElement) => void;
    onAction: (name: ActionName, row: NodeRow, button: HTMLElement) => void;
    /** Moves a node one place up (-1) or down (1). */
    onMove: (row: NodeRow, direction: -1 | 1) => void;
    /** Places nodes before or after one of their siblings; the other one is empty. */
    onPlace: (keys: string[], before: string, after: string) => void;
}

/** Where a row dragged over another would land. */
interface Drop {
    key: string;
    where: 'before' | 'after';
}

/**
 * The title of a node, with its key and where it comes from.
 *
 * @param props The row and what can be done with it.
 * @returns The content of the cell.
 */
function Title({row, editUrl, onOpen}: {row: NodeRow} & Pick<NodeHandlers, 'editUrl' | 'onOpen'>) {
    const text = useText();
    const origin = row.native ? 'origin_native' : 'origin_custom';
    return <span className="d-flex align-items-center gap-2" data-depth={row.depth}>
        {/* The server draws the icon of the node, which may be any of the theme or an image. */}
        {row.withicons && <span className="text-muted" data-region="nodeicon" dangerouslySetInnerHTML={{__html: row.icon}} />}
        <span className="d-flex flex-column overflow-hidden">
            {row.haschildren ? <button
                type="button"
                className="btn btn-link p-0 fw-bold text-start d-inline-flex align-items-center gap-1 mw-100"
                data-action="openlevel"
                data-key={row.nodekey}
                title={text('open_level_named', row.title)}
                onClick={() => onOpen(row.nodekey)}
            >
                <span className="text-truncate">{row.title}</span>
                {!row.virtual && <span className="text-muted small flex-shrink-0"><Icon name="i/folder" /></span>}
            </button> : <a className="fw-bold text-truncate" href={editUrl(row)} title={row.title}>{row.title}</a>}
            {!row.virtual && <>
                <span className="small text-muted text-truncate">
                    <span
                        className={`badge rounded-pill ${row.native ? 'text-bg-light' : 'text-bg-info'}`}
                        title={text(`${origin}_help`)}
                    >{text(origin)}</span> <code>{row.nodekey}</code>{row.scopenote}
                </span>
                <span className="d-md-none mt-1 text-truncate">
                    <span className={`badge rounded-pill text-bg-${row.tone} mw-100 text-truncate align-bottom`}>
                        {row.visibilitylabel}
                    </span>
                </span>
            </>}
        </span>
    </span>;
}

/**
 * The actions of a row: the same ones in every row, disabled and without a tooltip when they cannot be done on it.
 *
 * @param props The row and what can be done with it.
 * @returns The content of the cell.
 */
function Actions({row, editUrl, onAction}: {row: NodeRow} & Pick<NodeHandlers, 'editUrl' | 'onAction'>) {
    const text = useText();
    const button = (name: ActionName, icon: string, tone: string) => {
        const label = text(`${name}_node_named`, row.title);
        return <button
            type="button"
            className={`btn btn-${tone} btn-tonal btn-icon btn-sm`}
            data-action={name}
            data-key={row.nodekey}
            title={label}
            aria-label={label}
            onClick={(event) => onAction(name, row, event.currentTarget)}
        ><Icon name={icon} /></button>;
    };
    const off = (label: string, icon: string, tone: string) => <button
        type="button"
        className={`btn btn-${tone} btn-tonal btn-icon btn-sm`}
        aria-label={text(label, row.title)}
        disabled
    ><Icon name={icon} /></button>;
    const edit = text('edit_node_named', row.title);
    let visibility = row.visibility === 0
        ? off('show_node_named', 't/hide', 'secondary')
        : off('hide_node_named', 't/show', 'secondary');
    if (row.canhide) {
        visibility = button('hide', 't/show', 'secondary');
    } else if (row.canshow) {
        visibility = button('show', 't/hide', 'secondary');
    }
    return <span className="d-inline-flex align-items-center gap-1" data-region="rowactions">
        {visibility}
        {row.canedit ? <a
            className="btn btn-primary btn-tonal btn-icon btn-sm"
            href={editUrl(row)}
            title={edit}
            aria-label={edit}
        ><Icon name="t/edit" /></a> : off('edit_node_named', 't/edit', 'primary')}
        {row.candelete ? button('delete', 't/delete', 'danger') : off('delete_node_named', 't/delete', 'danger')}
    </span>;
}

interface NodeRowsProps extends NodeHandlers {
    rows: NodeRow[];
    selected: ReadonlySet<string>;
    /** Whether the nodes can be given another order as they are listed. */
    reorderable: boolean;
}

/**
 * Draws the rows.
 *
 * @param props The rows, the ones selected and what can be done with them.
 * @returns The rows.
 */
export default function NodeRows({rows, selected, reorderable, ...handlers}: NodeRowsProps) {
    const text = useText();
    // The row whose handle is held, which is the only one that can be dragged; the ones that move; and where they would land.
    const [held, setHeld] = useState('');
    const [moving, setMoving] = useState<string[]>([]);
    const [drop, setDrop] = useState<Drop | null>(null);
    const release = (): void => {
        setHeld('');
        setMoving([]);
        setDrop(null);
    };

    const whereOver = (event: DragEvent<HTMLTableRowElement>): Drop['where'] => {
        const {top, height} = event.currentTarget.getBoundingClientRect();
        return event.clientY > top + height / 2 ? 'after' : 'before';
    };

    return rows.map((row) => {
        const key = row.nodekey;
        const drag = text('drag_node_named', row.title);
        const badge = (label: string, detail: string, tone: string) => <button
            key={label}
            type="button"
            className={`badge rounded-pill text-bg-${tone}`}
            data-action="restrictions"
            data-key={key}
            title={detail}
            onClick={(event) => handlers.onExplain(row, event.currentTarget)}
        >{label}</button>;
        const classes = [selected.has(key) && 'table-active', moving.includes(key) && 'opacity-50'].filter(Boolean).join(' ');
        return <tr
            key={key}
            className={classes || undefined}
            data-key={key}
            data-parent={row.parentkey}
            data-virtual={row.virtual ? '1' : undefined}
            data-drop={drop?.key === key ? drop.where : undefined}
            draggable={held === key || undefined}
            onDragStart={(event) => {
                const keys = movingWith(rows, [...selected], key);
                event.dataTransfer.effectAllowed = 'move';
                event.dataTransfer.setData('text/plain', keys.join(','));
                setMoving(keys);
            }}
            onDragEnd={release}
            onDragOver={(event) => {
                if (canDrop(rows, moving, row)) {
                    event.preventDefault();
                    const where = whereOver(event);
                    if (drop?.key !== key || drop.where !== where) {
                        setDrop({key, where});
                    }
                }
            }}
            onDrop={(event) => {
                if (canDrop(rows, moving, row)) {
                    event.preventDefault();
                    const after = whereOver(event) === 'after';
                    release();
                    handlers.onPlace(moving, after ? '' : key, after ? key : '');
                }
            }}
        >
            <td className="d-none d-md-table-cell" data-column="handle">
                {reorderable && !row.virtual && <button
                    type="button"
                    className="btn btn-link btn-icon btn-sm"
                    data-region="handle"
                    data-key={key}
                    title={drag}
                    aria-label={drag}
                    onPointerDown={() => setHeld(key)}
                    onPointerUp={() => setHeld('')}
                    onKeyDown={(event) => {
                        if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
                            event.preventDefault();
                            handlers.onMove(row, event.key === 'ArrowUp' ? -1 : 1);
                        }
                    }}
                ><Icon name="i/dragdrop" /></button>}
            </td>
            <td data-column="select">
                {!row.virtual && <input
                    type="checkbox"
                    className="form-check-input"
                    data-region="selectrow"
                    title={text('select_node_named', row.title)}
                    aria-label={text('select_node_named', row.title)}
                    checked={selected.has(key)}
                    onChange={(event) => handlers.onSelect(row, event.target.checked)}
                />}
            </td>
            <th scope="row" data-column="title"><Title row={row} {...handlers} /></th>
            <td className="d-none d-md-table-cell" data-column="visibility">
                {!row.virtual && <span className="d-inline-flex flex-wrap align-items-center gap-1">
                    {badge(row.visibilitylabel, row.visibilitydetail, row.tone)}
                    {row.flags.map((flag) => badge(flag.label, flag.detail, 'light'))}
                </span>}
            </td>
            <td className="d-none d-xl-table-cell" data-column="url">
                <span className="text-truncate d-block" title={row.url || undefined}>{row.url}</span>
            </td>
            <td className="text-end text-nowrap" data-column="actions">
                {!row.virtual && <Actions row={row} {...handlers} />}
            </td>
        </tr>;
    });
}
