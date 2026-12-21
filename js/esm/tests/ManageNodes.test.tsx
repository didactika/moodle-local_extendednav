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
 * Tests of the page where the nodes of a navigation are managed.
 *
 * @module     local_extendednav/tests/ManageNodes
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {createEvent, fireEvent, render, screen, waitFor, within} from '@testing-library/react';
import ManageNodes from '../src/ManageNodes';
import type {ManageNodesProps} from '../src/ManageNodes';
import type {NodeRow} from '../src/types';
import {answer, calls, prepare, strings, toasts} from './helpers';

const node = (id: number, title: string, changes: Partial<NodeRow> = {}): NodeRow => ({
    id, title, nodekey: title.toLowerCase(), parentkey: '', 'native': true, url: '/', icon: '', withicons: false, depth: 0,
    haschildren: false, virtual: false, scopenote: '', exception: false, visibility: 1, visibilitylabel: 'Visible to everyone',
    visibilitydetail: 'Everyone sees it.', tone: 'success', flags: [], blockable: true, canhide: true, canshow: false,
    canedit: true, candelete: true, ...changes,
});

const nodes = [node(1, 'First'), node(2, 'Second'), node(3, 'Third', {canhide: false, canshow: true, candelete: false})];

const props: ManageNodesProps = {
    menu: 'primary', contextid: 0, scope: 'site', name: 'Primary navigation', description: 'What it is for', compact: false,
    tree: false, canrestrict: true, candiscover: false, canorder: false, enabled: true, pluginoff: false, restrictions: [],
    origins: ['primary', 'usermenu'].map((key) => ({
        key, name: key, 'short': key, url: `https://example.com/${key}`, active: key === 'primary', icon: 'i/home',
        component: 'core', off: false,
    })),
    urls: {
        add: 'https://example.com/edit.php?menu=primary', edit: 'https://example.com/edit.php?menu=primary', 'import': '',
        'export': '', status: '', exceptions: '', sample: '',
    },
};

const list = (rows: NodeRow[], more = {}) => ({
    total: rows.length, counts: {}, rows, reorderable: true, ownorder: false, path: [], ...more,
});
const draw = (changes: Partial<ManageNodesProps> = {}) => render(<ManageNodes strings={strings} {...props} {...changes} />);
const keys = () => Array.from(document.querySelectorAll('tbody tr')).map((row) => row.getAttribute('data-key'));
const named = (name: string) => screen.getByRole('button', {name});

describe('ManageNodes', () => {
    beforeEach(() => {
        prepare();
        answer({'get_nodes': () => list(nodes), 'set_visibility': () => ({}), 'delete_nodes': () => ({})});
    });

    it('asks before hiding a node, with its switches', async() => {
        draw();
        await screen.findByText('First');
        fireEvent.click(named('Hide First'));
        const dialog = await screen.findByRole('dialog');
        expect(within(dialog).getByText('Hide First?')).toBeInTheDocument();
        fireEvent.click(within(dialog).getByLabelText(strings.hide_nodes_admins));
        fireEvent.click(within(dialog).getByRole('button', {name: 'Hide'}));

        await waitFor(() => expect(toasts).toHaveLength(1));
        expect(calls().filter(([name]) => name === 'set_visibility')).toEqual([['set_visibility', {
            menu: 'primary', contextid: 0, nodekeys: ['first'], visibility: 0, hideadmins: 1, blockaccess: 0,
        }]]);
        expect(screen.queryByRole('dialog')).toBeNull();
    });

    it('offers no switches to whoever may not restrict the nodes', async() => {
        draw({canrestrict: false});
        await screen.findByText('First');
        fireEvent.click(named('Hide First'));
        const dialog = await screen.findByRole('dialog');
        expect(within(dialog).queryByRole('switch')).toBeNull();
        fireEvent.click(within(dialog).getByRole('button', {name: 'Hide'}));
        await waitFor(() => expect(toasts).toHaveLength(1));
        expect(calls()[1][1]).toMatchObject({hideadmins: -1, blockaccess: -1});
    });

    it('disables what cannot be done on a node, without a tooltip', async() => {
        const locked = {canhide: false, canshow: false, canedit: false, candelete: false};
        const hidden = node(3, 'Third', {...locked, visibility: 0});
        answer({'get_nodes': () => list([node(1, 'First'), node(2, 'Second', locked), hidden])});
        draw();
        await screen.findByText('First');
        ['Hide Second', 'Edit Second', 'Delete Second', 'Show Third'].forEach((name) => {
            const button = screen.getByRole('button', {name});
            expect(button).toBeDisabled();
            expect(button).not.toHaveAttribute('title');
        });
    });

    it('shows a node at once', async() => {
        draw();
        await screen.findByText('First');
        fireEvent.click(named('Show Third'));
        await waitFor(() => expect(calls()[1]).toEqual(['set_visibility', {
            menu: 'primary', contextid: 0, nodekeys: ['third'], visibility: 1, hideadmins: -1, blockaccess: -1,
        }]));
        expect(screen.queryByRole('dialog')).toBeNull();
    });

    it('acts on the nodes selected and says which ones it leaves', async() => {
        draw();
        await screen.findByText('First');
        const bar = document.querySelector('[data-region="floatbar"]') as HTMLElement;
        expect(bar).not.toBeVisible();

        fireEvent.click(screen.getByLabelText(strings['moodle:selectall']));
        expect(bar).toBeVisible();
        expect(within(bar).getByText('3 selected')).toBeInTheDocument();
        fireEvent.click(within(bar).getByRole('button', {name: 'Delete'}));

        const dialog = await screen.findByRole('dialog');
        expect(within(dialog).getByText('Delete 2 nodes?')).toBeInTheDocument();
        expect(within(dialog).getByText('1 of the selected nodes are left as they are:')).toBeInTheDocument();
        expect(within(dialog).getByText('Third')).toBeInTheDocument();
        fireEvent.click(within(dialog).getByRole('button', {name: 'Delete'}));

        await waitFor(() => expect(bar).not.toBeVisible());
        expect(calls()[1]).toEqual(['delete_nodes', {menu: 'primary', contextid: 0, nodekeys: ['first', 'second']}]);
    });

    it('keeps the dialog open with the reason when the action fails', async() => {
        answer({'get_nodes': () => list(nodes), 'delete_nodes': () => {
            throw new Error('Not allowed');
        }});
        draw();
        await screen.findByText('First');
        fireEvent.click(named('Delete First'));
        const dialog = await screen.findByRole('dialog');
        fireEvent.click(within(dialog).getByRole('button', {name: 'Delete'}));
        expect(await within(dialog).findByText('Not allowed')).toBeInTheDocument();
        expect(within(dialog).getByRole('button', {name: 'Delete'})).toBeEnabled();
    });

    it('moves a node with the arrows of its handle, which keeps the focus', async() => {
        let order = nodes;
        answer({
            'get_nodes': () => list(order),
            'move_node': () => {
                order = [nodes[1], nodes[0], nodes[2]];
                return {};
            },
        });
        draw();
        await screen.findByText('First');
        fireEvent.keyDown(named('Drag First to move it'), {key: 'ArrowDown'});

        await waitFor(() => expect(keys()).toEqual(['second', 'first', 'third']));
        expect(calls()[1]).toEqual(['move_node', {menu: 'primary', contextid: 0, nodekey: 'first', direction: 1}]);
        await waitFor(() => expect(named('Drag First to move it')).toHaveFocus());
    });

    it('places the nodes dragged beside the one they are dropped on', async() => {
        answer({'get_nodes': () => list(nodes), 'place_node': () => ({})});
        draw();
        await screen.findByText('First');
        const row = (key: string) => document.querySelector(`tr[data-key="${key}"]`) as HTMLElement;
        fireEvent.pointerDown(named('Drag First to move it'));
        expect(row('first')).toHaveAttribute('draggable', 'true');

        const dataTransfer = {setData: jest.fn()};
        fireEvent.dragStart(row('first'), {dataTransfer});
        // In jsdom every row is at 0 and has no height, so the pointer under it is in its second half.
        const over = createEvent.dragOver(row('third'), {dataTransfer});
        Object.defineProperty(over, 'clientY', {value: 5});
        fireEvent(row('third'), over);
        expect(over.defaultPrevented).toBe(true);
        expect(row('third')).toHaveAttribute('data-drop', 'after');
        const drop = createEvent.drop(row('third'), {dataTransfer});
        Object.defineProperty(drop, 'clientY', {value: 5});
        fireEvent(row('third'), drop);

        await waitFor(() => expect(calls()[1]).toEqual(['place_node', {
            menu: 'primary', contextid: 0, nodekeys: ['first'], beforekey: '', afterkey: 'third',
        }]));
        expect(row('third')).not.toHaveAttribute('data-drop');
    });

    it('opens a folder, adds in it and goes back by the path', async() => {
        answer({'get_nodes': ({parent}) => (parent
            ? list([node(5, 'Inside', {parentkey: 'users'})], {path: [{key: 'users', title: 'Users'}]})
            : list([node(4, 'Users', {haschildren: true})]))});
        draw({tree: true});
        const folder = await screen.findByRole('button', {name: 'Users'});
        expect(screen.queryByRole('navigation', {name: strings.tree_path})).toBeNull();
        folder.focus();
        fireEvent.click(folder);

        expect(await screen.findByText('Inside')).toBeInTheDocument();
        expect(screen.getByRole('navigation', {name: strings.tree_path})).toHaveFocus();
        expect(calls()[1][1]).toMatchObject({parent: 'users'});
        expect(screen.getByText(strings.add_node).closest('a')).toHaveAttribute('href', `${props.urls.add}&parent=users`);

        const top = within(document.querySelector('[data-region="path"]') as HTMLElement).getByRole('button');
        top.focus();
        fireEvent.click(top);
        await waitFor(() => expect(keys()).toEqual(['users']));
        expect(screen.queryByRole('navigation', {name: strings.tree_path})).toBeNull();
        expect(document.querySelector('[data-region="list"]')).toHaveFocus();
    });

    it('gives a context back the order it inherits', async() => {
        let ownorder = true;
        answer({'get_nodes': () => list(nodes, {ownorder}), 'reset_order': () => {
            ownorder = false;
            return {};
        }});
        draw({contextid: 9, scope: 'course', canorder: true});
        fireEvent.click(await screen.findByText(strings.order_reset));
        fireEvent.click(within(await screen.findByRole('dialog')).getByRole('button', {name: strings.reset}));
        await waitFor(() => expect(screen.queryByText(strings.order_reset)).toBeNull());
        expect(calls()[1]).toEqual(['reset_order', {menu: 'primary', contextid: 9}]);
    });

    it('turns the navigation off and says so in the column', async() => {
        answer({
            'get_nodes': () => list(nodes),
            'get_navigations': () => ({navigations: [{key: 'primary', blocking: 0}]}),
            'set_enabled': () => ({}),
        });
        draw();
        await screen.findByText('First');
        fireEvent.click(named(strings.navigation_on));
        expect(await screen.findByRole('button', {name: strings.navigation_off, pressed: false})).toBeInTheDocument();
        const column = document.querySelector('[data-region="origins"] [data-key="primary"]') as HTMLElement;
        expect(within(column).getByText(strings.navigation_off)).toBeInTheDocument();
    });

    it('asks before turning off a navigation that blocks pages', async() => {
        answer({
            'get_nodes': () => list(nodes),
            'get_navigations': () => ({navigations: [{key: 'primary', blocking: 1}]}),
            'set_enabled': () => ({}),
        });
        draw();
        await screen.findByText('First');
        fireEvent.click(named(strings.navigation_on));
        const dialog = await screen.findByRole('dialog');
        expect(named(strings.navigation_on)).toBeInTheDocument();
        fireEvent.click(within(dialog).getByRole('button', {name: strings.status_confirm_yes}));
        expect(await screen.findByRole('button', {name: strings.navigation_off, pressed: false})).toBeInTheDocument();
    });
});
