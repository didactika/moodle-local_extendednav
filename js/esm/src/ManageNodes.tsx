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
 * The nodes of a navigation, for the whole site or for a category, a course, an activity or a user: they are searched, ordered,
 * shown, hidden and deleted here.
 *
 * @module     local_extendednav/ManageNodes
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useEffect, useRef, useState} from 'react';
import CheckMenu from './components/common/CheckMenu';
import ConfirmDialog from './components/common/ConfirmDialog';
import EmptyState from './components/common/EmptyState';
import Icon from './components/common/Icon';
import ListCard from './components/common/ListCard';
import type {Column} from './components/common/ListCard';
import Origins, {OriginBar} from './components/common/Origins';
import Screen from './components/common/Screen';
import Toolbar from './components/common/Toolbar';
import Head, {Power} from './components/manage/Head';
import type {HeadUrls} from './components/manage/Head';
import LevelPath from './components/manage/LevelPath';
import NodeRows from './components/manage/NodeRows';
import RestrictionsDialog from './components/manage/RestrictionsDialog';
import SelectionBar from './components/manage/SelectionBar';
import {useNodes} from './hooks/useNodes';
import type {NodesControl} from './hooks/useNodes';
import {withParams} from './lib/nodes';
import {useText} from './text';
import type {NodeRow, Origin, ScreenProps} from './types';

/** What clears every filter; the level open stays. */
const CLEARED = {search: '', status: '', origin: '', restriction: ''};

/** The visibilities of a node, each with the string that says it and its count. */
const VISIBILITIES = [
    {value: '1', label: 'vis_all', count: 'visible'},
    {value: '2', label: 'vis_roles', count: 'roles'},
    {value: '0', label: 'vis_hidden', count: 'hidden'},
];

/** The group of the list, not a category, that gathers the pages of the top of the site administration. */
const GENERAL = 'admingeneral';

/** What the page receives. */
export interface ManageNodesProps {
    menu: string;
    contextid: number;
    /** What the page is for: site, category, course, activity or user. */
    scope: string;
    name: string;
    description: string;
    /** The navigations beside this one; the page of an activity has only one, and lists none. */
    origins: Origin[];
    /** Whether the navigations take a select instead of a column. */
    compact: boolean;
    /** Whether the navigation is listed as folders. */
    tree: boolean;
    canrestrict: boolean;
    candiscover: boolean;
    /** Whether the order of its own that a context gives the navigation can be taken away. */
    canorder: boolean;
    /** Whether the changes of the navigation are applied, on the page of the whole site. */
    enabled: boolean;
    /** Whether the whole plugin is off, which rules every navigation. */
    pluginoff: boolean;
    urls: HeadUrls & {
        /** The form of a node, for the scope of the page. */
        edit: string;
        status: string;
        /** The categories and courses that change the navigation, where they can. */
        exceptions: string;
        /** A page that shows the navigation, so its nodes can be found from the empty list. */
        sample: string;
    };
    restrictions: {key: string; label: string}[];
}

/**
 * The checkbox that selects every node listed.
 *
 * @param props How many nodes can be selected, how many are, and what to do.
 * @returns The checkbox.
 */
function SelectAll({total, chosen, onChange}: {total: number; chosen: number; onChange: (on: boolean) => void}) {
    const text = useText();
    const box = useRef<HTMLInputElement>(null);
    useEffect(() => {
        if (box.current) {
            box.current.indeterminate = chosen > 0 && chosen < total;
        }
    }, [chosen, total]);
    return <input
        ref={box}
        type="checkbox"
        className="form-check-input"
        data-region="selectpage"
        title={text('moodle:selectall')}
        aria-label={text('moodle:selectall')}
        checked={total > 0 && chosen === total}
        disabled={total === 0}
        onChange={(event) => onChange(event.target.checked)}
    />;
}

/**
 * The button of the empty list that finds the nodes of a navigation from a page that shows it.
 *
 * @param props The address of the page and what finds the nodes.
 * @returns The button, and a link to the page.
 */
function FindNodes({url, onFind}: {url: string; onFind: () => Promise<void>}) {
    const text = useText();
    const [finding, setFinding] = useState(false);
    return <div className="d-flex flex-wrap justify-content-center gap-2 mt-2">
        <button
            type="button"
            className="btn btn-primary"
            data-action="loadsample"
            disabled={finding}
            onClick={() => {
                setFinding(true);
                void onFind().finally(() => setFinding(false));
            }}
        ><Icon name="i/reload" /> {text('find_nodes')}</button>
        <a className="btn btn-outline-secondary" href={url} target="_blank" rel="noopener">
            <Icon name="i/externallink" /> {text('open_sample_page')}
        </a>
    </div>;
}

/**
 * The search and the filters of the list.
 *
 * @param props The list, the kinds of restriction there are and what clears them all.
 * @returns The row over the list.
 */
function Filters({nodes, restrictions, filtered, onClear}: {
    nodes: NodesControl;
    restrictions: ManageNodesProps['restrictions'];
    filtered: boolean;
    onClear: () => void;
}) {
    const text = useText();
    const {list} = nodes;
    const counts = list.answer?.counts ?? {};
    const filters = [
        {
            key: 'status' as const,
            label: text('visibility'),
            options: VISIBILITIES.map(({value, label, count}) => ({value, label: text(label), count: counts[count]})),
        },
        {
            key: 'origin' as const,
            label: text('origin'),
            options: ['native', 'custom'].map((value) => ({value, label: text(`origin_${value}`), count: counts[value]})),
        },
        {
            key: 'restriction' as const,
            label: text('restriction'),
            options: restrictions.map(({key, label}) => ({value: key, label, count: counts[`r_${key}`]})),
        },
    ];
    return <Toolbar
        label={text('search_nodes')}
        typed={list.typed}
        onType={nodes.type}
        onSearch={list.searchNow}
        onClear={onClear}
        filtered={filtered}
        filters={filters.map(({key, label, options}) => ({
            key,
            active: list.state[key] !== '',
            menu: <CheckMenu
                name={key}
                label={label}
                options={options}
                value={list.state[key]}
                onChange={(value) => nodes.update({[key]: value})}
            />,
        }))}
    />;
}

/**
 * The list of the nodes, with its filters and the bar of the selection.
 *
 * @param props The list, what the page received and the address of the form of a node.
 * @returns The list.
 */
function NodeList({nodes, page, editUrl}: {nodes: NodesControl; page: ManageNodesProps; editUrl: (row: NodeRow) => string}) {
    const text = useText();
    const [explained, setExplained] = useState<{row: NodeRow; trigger: HTMLElement} | null>(null);
    const {list, chosen, selectable, act} = nodes;
    const {state, answer} = list;
    const filtered = Object.keys(CLEARED).some((key) => state[key as keyof typeof CLEARED] !== '');
    const clear = (): void => nodes.update(CLEARED);
    const opened = useRef(false);
    useEffect(() => {
        // What opens a level goes away with the one it was in, so the focus goes to the path of the level that is listed now or,
        // at the top, which has none, to the list. It stays where it is when the user has moved it meanwhile.
        if (opened.current && document.activeElement === document.body) {
            const root = nodes.root.current;
            (root?.querySelector<HTMLElement>('[data-region="path"]') ?? root)?.focus();
        }
        opened.current = false;
    }, [answer, nodes.root]);
    const open = (parent: string): void => {
        opened.current = true;
        nodes.update({parent, search: ''});
    };
    const columns: Column[] = [
        {
            name: 'handle',
            label: <span className="visually-hidden">{text('moodle:move')}</span>,
            className: 'd-none d-md-table-cell',
        },
        {name: 'select', label: <SelectAll total={selectable.length} chosen={chosen.length} onChange={nodes.selectAll} />},
        {name: 'title', label: text('title')},
        {name: 'visibility', label: text('visibility'), className: 'd-none d-md-table-cell'},
        {name: 'url', label: text('url'), className: 'd-none d-xl-table-cell'},
        {
            name: 'actions',
            label: <span className="visually-hidden">{text('moodle:actions')}</span>,
            className: 'text-end text-nowrap',
        },
    ];
    return <section
        ref={nodes.root}
        data-region="list"
        tabIndex={-1}
        aria-label={text('search_nodes')}
        // The page leaves room at its foot for the floating bar, so the bar never covers the last rows.
        style={chosen.length > 0 ? {paddingBottom: '5.5rem'} : undefined}
    >
        <ListCard
            list={list}
            caption={text('list_caption_nodes')}
            columns={columns}
            rows={<NodeRows
                rows={nodes.rows}
                selected={nodes.selected}
                reorderable={answer?.reorderable ?? false}
                editUrl={editUrl}
                onSelect={nodes.select}
                onOpen={open}
                onExplain={(row, trigger) => setExplained({row, trigger})}
                onAction={(action, row, trigger) => (action === 'show' ? nodes.show(row) : act(action, [row], trigger))}
                onMove={nodes.move}
                onPlace={nodes.place}
            />}
            empty={page.tree && state.parent
                ? <EmptyState icon="i/folder" title={text('empty_level_title')} text={text('empty_level_text')} />
                : <EmptyState icon="t/hide" title={text('empty_nodes_title')} text={text('empty_nodes_text')}>
                    {page.urls.sample && <FindNodes url={page.urls.sample} onFind={nodes.findNodes} />}
                </EmptyState>}
            filtered={filtered}
            onClear={clear}
            toolbar={<Filters nodes={nodes} restrictions={page.restrictions} filtered={filtered} onClear={clear} />}
            // There is no path at the top of the folders, nor in a search, which looks in every level.
            head={page.tree && !filtered && answer !== null && answer.path.length > 0 && <LevelPath
                top={page.name}
                path={answer.path}
                onOpen={open}
            />}
            foot={<div className="px-3 py-2 border-top small text-muted" data-region="foot" role="status">
                {text('results_count', answer?.total ?? 0)}
            </div>}
        />
        <SelectionBar
            rows={chosen}
            labels={{show: text('show_selected'), hide: text('hide_selected'), 'delete': text(nodes.removing.button)}}
            onAction={(action, trigger) => act(action, chosen, trigger)}
            onClear={() => nodes.selectAll(false)}
        />
        {explained && <RestrictionsDialog {...explained} editurl={editUrl(explained.row)} onClose={() => setExplained(null)} />}
    </section>;
}

/**
 * What the head of the page says under the name of the navigation.
 *
 * @param props What the page received, whether its context gives the navigation an order of its own, and what takes it away.
 * @returns The notices.
 */
function Notices({page, ownorder, onResetOrder}: {
    page: ManageNodesProps;
    ownorder: boolean;
    onResetOrder: (trigger: HTMLElement) => void;
}) {
    const text = useText();
    const {urls, contextid, pluginoff, canorder} = page;
    return <>
        {contextid === 0 && pluginoff && <div className="alert alert-secondary mb-0" role="status" data-region="pluginoff">
            {text('manage_plugin_off')} <a href={urls.status}>{text('status_page')}</a>
        </div>}
        {urls.exceptions && <p className="small text-muted mb-0" data-region="scope">
            {text('exceptions_where')} <a href={urls.exceptions}>{text('exceptions_overview')}</a>
        </p>}
        {canorder && ownorder && <p className="small text-muted mb-0" role="status" data-region="ownorder">
            {text('order_own')} <button
                type="button"
                className="btn btn-link btn-sm p-0 align-baseline"
                data-action="resetorder"
                onClick={(event) => onResetOrder(event.currentTarget)}
            >{text('order_reset')}</button>
        </p>}
    </>;
}

/**
 * The page.
 *
 * @param props The navigation, its context and what can be done in it.
 * @returns The page.
 */
function Page(props: ManageNodesProps) {
    const {menu, contextid, name, tree, urls, compact, pluginoff} = props;
    const sitewide = contextid === 0;
    const nodes = useNodes({menu, contextid, tree, canrestrict: props.canrestrict, sample: urls.sample});
    const [on, setOn] = useState(props.enabled);
    const {state, answer} = nodes.list;
    // What is added while a category is open goes in it. General is a group of the list: what is added there goes to the top.
    const parent = state.parent === GENERAL ? '' : state.parent;
    const add = urls.add && tree ? withParams(urls.add, {parent}) : urls.add;
    const editUrl = (row: NodeRow): string =>
        withParams(urls.edit, sitewide || row.exception ? {id: row.id} : {nodekey: row.nodekey});
    // The column says which navigations are off, and this one may have just been switched.
    const origins = sitewide
        ? props.origins.map((origin) => (origin.key === menu ? {...origin, off: !on || pluginoff} : origin))
        : props.origins;
    const others = origins.length > 1;

    return <div className="len" data-region="manage" data-scope={props.scope}>
        <p className="text-muted mb-0">{props.description}</p>
        {others && <OriginBar origins={origins} />}
        <Head
            name={name}
            urls={{...urls, add}}
            power={sitewide && <Power menu={menu} on={on} locked={pluginoff} onChange={setOn} />}
            onDiscover={props.candiscover ? nodes.discover : undefined}
        >
            <Notices page={props} ownorder={answer?.ownorder ?? false} onResetOrder={nodes.askOrder} />
        </Head>
        <div data-region="layout" data-compact={compact ? '1' : undefined}>
            {others && <Origins origins={origins} compact={compact} />}
            <div className="d-grid gap-3" data-region="origin">
                <NodeList nodes={nodes} page={props} editUrl={editUrl} />
            </div>
        </div>
        {nodes.question && <ConfirmDialog question={nodes.question} onClose={nodes.closeQuestion} />}
    </div>;
}

/**
 * The page with its texts.
 *
 * @param props What the server sends.
 * @returns The page.
 */
export default function ManageNodes({strings, ...props}: ManageNodesProps & ScreenProps) {
    return <Screen strings={strings}><Page {...props} /></Screen>;
}
