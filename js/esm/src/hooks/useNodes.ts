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
 * The list of the nodes of a navigation with what is done in it: selecting them, showing, hiding and deleting them, and giving them
 * another order. What needs an answer first is a question, which the page shows in a dialog.
 *
 * @module     local_extendednav/hooks/useNodes
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useRef, useState} from 'react';
import type {RefObject} from 'react';
import Pending from '@moodle/lms/core/pending';
import type {ActionSwitch, Question} from '../components/common/ConfirmDialog';
import {ACTIONS} from '../lib/nodes';
import type {ActionName} from '../lib/nodes';
import {describeError, toast} from '../moodle';
import {deleteNodes, discoverNodes, getNodes, moveNode, placeNodes, resetOrder, setVisibility} from '../repository';
import {useText} from '../text';
import type {NodeRow, NodesAnswer, Scope} from '../types';
import {useList} from './useList';
import type {ListControl} from './useList';

/** The state the list starts from: every node at once, so they can be ordered. */
const DEFAULTS = {search: '', status: '', origin: '', restriction: '', parent: '', page: 0, perpage: 0};

/** What the list of nodes asks for. */
export type NodesState = typeof DEFAULTS;

/** What the list works on. */
interface NodesOptions extends Scope {
    /** Whether the navigation is listed as folders. */
    tree: boolean;
    /** Whether a node can be hidden from administrators and its address blocked. */
    canrestrict: boolean;
    /** A page that shows the navigation, or empty. */
    sample: string;
}

/** The list and what can be done with it. */
export interface NodesControl {
    list: ListControl<NodesState, NodesAnswer>;
    /** The element of the list. */
    root: RefObject<HTMLElement | null>;
    rows: NodeRow[];
    selected: ReadonlySet<string>;
    /** The rows that can be selected, and the ones that are. */
    selectable: NodeRow[];
    chosen: NodeRow[];
    /** The strings of taking a node away: in the site it is deleted, elsewhere it goes back to what it inherits. */
    removing: ActionWords;
    question: Question | null;
    closeQuestion: () => void;
    select: (row: NodeRow, on: boolean) => void;
    selectAll: (on: boolean) => void;
    update: (changes: Partial<NodesState>) => void;
    type: (value: string) => void;
    act: (action: ActionName, rows: NodeRow[], trigger: HTMLElement) => void;
    show: (row: NodeRow) => void;
    move: (row: NodeRow, direction: -1 | 1) => void;
    place: (keys: string[], before: string, after: string) => void;
    findNodes: () => Promise<void>;
    discover: () => Promise<void>;
    askOrder: (trigger: HTMLElement) => void;
}

/** The strings of the dialog of an action. */
interface ActionWords {
    title: string;
    text: string;
    button: string;
}

const DELETE: ActionWords = {title: 'delete_nodes_title', text: 'delete_nodes_text', button: 'moodle:delete'};
const RESET: ActionWords = {title: 'reset_nodes_title', text: 'reset_nodes_text', button: 'reset'};

/**
 * Keeps the list of the nodes of a navigation.
 *
 * @param options The navigation, its context and what can be done in it.
 * @returns The list and what can be done with it.
 */
export const useNodes = ({menu, contextid, tree, canrestrict, sample}: NodesOptions): NodesControl => {
    const text = useText();
    const scope: Scope = {menu, contextid};
    const root = useRef<HTMLElement>(null);
    const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
    const [question, setQuestion] = useState<Question | null>(null);
    const list = useList<NodesState, NodesAnswer>(DEFAULTS, ({status, parent, ...state}) => getNodes({
        ...scope,
        ...state,
        visibility: status,
        parent: tree ? parent : '',
        page: 0,
        perpage: 0,
    }));
    const rows = list.answer?.rows ?? [];
    const selectable = rows.filter((row) => !row.virtual);
    const clearSelection = (): void => setSelected(new Set());
    const removing = contextid === 0 ? DELETE : RESET;
    const words: Record<ActionName, ActionWords> = {
        show: {title: 'show_nodes_title', text: 'show_nodes_text', button: 'moodle:show'},
        hide: {title: 'hide_nodes_title', text: 'hide_nodes_text', button: 'moodle:hide'},
        'delete': removing,
    };

    /**
     * Runs a task and says in a toast what it did or why it failed.
     *
     * @param task The task, which returns what to say once it is done.
     */
    const attempt = async(task: () => Promise<string>): Promise<void> => {
        const pending = new Pending('local_extendednav/manage:change');
        try {
            void toast(await task());
        } catch (error) {
            void toast(describeError(error), 'danger');
        } finally {
            pending.resolve();
        }
    };

    /**
     * Runs an action on some nodes and draws the list again.
     *
     * @param action What is done.
     * @param nodekeys The nodes.
     * @param options The switches of the dialog, by key: hideadmins and blockaccess, when it has them.
     * @returns What to say once it is done.
     */
    const run = async(action: ActionName, nodekeys: string[], options: Record<string, boolean> = {}): Promise<string> => {
        if (action === 'delete') {
            await deleteNodes(scope, nodekeys);
        } else {
            const option = (key: string): number => (key in options ? Number(options[key]) : -1);
            await setVisibility(scope, {
                nodekeys,
                visibility: action === 'show' ? 1 : 0,
                hideadmins: option('hideadmins'),
                blockaccess: option('blockaccess'),
            });
        }
        await list.reload();
        clearSelection();
        return text('nodes_changed', nodekeys.length);
    };

    /**
     * The switches of hiding some nodes: it can also reach the administrators and block the address, for whoever may restrict them.
     *
     * @param reached The nodes it hides.
     * @returns The switches.
     */
    const hideSwitches = (reached: NodeRow[]): ActionSwitch[] => {
        if (!canrestrict) {
            return [];
        }
        // In the site administration a node is hidden from administrators too, unless they choose otherwise.
        const switches = [{
            key: 'hideadmins',
            label: text('hide_nodes_admins'),
            help: text('hide_nodes_admins_help'),
            checked: menu === 'admin',
        }];
        // Only a node with an address of the site can block it: a submenu, a section or an external link has none.
        if (reached.some((row) => row.blockable)) {
            switches.push({
                key: 'blockaccess',
                label: text('hide_nodes_block'),
                help: text('hide_nodes_block_help'),
                checked: false,
            });
        }
        return switches;
    };

    const act = (action: ActionName, targets: NodeRow[], trigger: HTMLElement): void => {
        const {allowed, icon, tone} = ACTIONS[action];
        const reached = targets.filter((row) => row[allowed]);
        const subject = reached.length === 1 ? reached[0].title : text('nodes_count_label', reached.length);
        setQuestion({
            title: text(words[action].title, subject),
            text: text(words[action].text),
            button: text(words[action].button),
            icon,
            tone,
            switches: action === 'hide' ? hideSwitches(reached) : [],
            skipped: targets.filter((row) => !row[allowed]).map((row) => row.title),
            trigger,
            action: async(options) => {
                void toast(await run(action, reached.map((row) => row.nodekey), options));
            },
        });
    };

    const move = async(row: NodeRow, direction: -1 | 1): Promise<void> => {
        await attempt(async() => {
            await moveNode(scope, row.nodekey, direction);
            await list.reload();
            return text('nodes_changed', 1);
        });
        // The handle keeps the focus where its row went, so the arrows go on moving it.
        root.current?.querySelector<HTMLElement>(`[data-region="handle"][data-key="${row.nodekey}"]`)?.focus();
    };

    return {
        list,
        root,
        rows,
        selected,
        selectable,
        chosen: selectable.filter((row) => selected.has(row.nodekey)),
        removing,
        question,
        closeQuestion: () => setQuestion(null),
        select: (row, on) => setSelected((before) => {
            const after = new Set(before);
            if (on) {
                after.add(row.nodekey);
            } else {
                after.delete(row.nodekey);
            }
            return after;
        }),
        selectAll: (on) => setSelected(new Set(on ? selectable.map((row) => row.nodekey) : [])),
        // What was selected is of the list as it was, so another view of it forgets it.
        update: (changes) => {
            clearSelection();
            void list.update(changes);
        },
        type: (value) => {
            clearSelection();
            list.type(value);
        },
        act,
        // Showing a node only takes it back: it asks nothing.
        show: (row) => void attempt(() => run('show', [row.nodekey])),
        move: (row, direction) => void move(row, direction),
        place: (keys, before, after) => void attempt(async() => {
            await placeNodes(scope, keys, before, after);
            await list.reload();
            return text('nodes_changed', keys.length);
        }),
        // The page is loaded in the background, which records the nodes it shows, and the list is drawn again.
        findNodes: () => attempt(async() => {
            await fetch(sample, {credentials: 'same-origin'});
            const answer = await list.reload();
            return text('nodes_found', answer?.total ?? 0);
        }),
        // The most recent activities of the kind are looked at for the items of their navigation.
        discover: () => attempt(async() => {
            const {activities, found} = await discoverNodes(menu);
            await list.reload();
            return activities ? text('discover_done', {activities, found}) : text('discover_none');
        }),
        askOrder: (trigger) => setQuestion({
            title: text('order_reset_title'),
            text: text('order_reset_text'),
            button: text('reset'),
            icon: 'e/undo',
            trigger,
            action: async() => {
                await resetOrder(scope);
                await list.reload();
                void toast(text('saved'));
            },
        }),
    };
};
