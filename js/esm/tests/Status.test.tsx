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
 * Tests of the page of the state of the navigations.
 *
 * @module     local_extendednav/tests/Status
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {fireEvent, render, screen, waitFor, within} from '@testing-library/react';
import Status from '../src/Status';
import {answer, calls, prepare, strings, toasts} from './helpers';

const row = (key: string, enabled: boolean) => ({
    key, enabled, name: key, description: `${key} navigation`, url: `https://example.com/${key}`, icon: 'i/home', component: 'core',
});

const draw = (pluginenabled = true) => render(<Status
    strings={strings}
    pluginenabled={pluginenabled}
    upgradepending={false}
    groups={[{id: 'site', label: 'Whole site', rows: [row('primary', true), row('usermenu', false)]}]}
/>);

describe('Status', () => {
    beforeEach(prepare);

    it('turns a navigation on and counts it', async() => {
        answer({'set_enabled': () => ({})});
        draw();
        expect(screen.getByText('1 of 2 on')).toBeInTheDocument();

        fireEvent.click(screen.getByLabelText('Apply the changes of usermenu navigation'));

        expect(await screen.findByText('2 of 2 on')).toBeInTheDocument();
        await waitFor(() => expect(toasts).toEqual([[strings.saved, 'success']]));
        expect(calls()).toEqual([['set_enabled', {menu: 'usermenu', value: true}]]);
    });

    it('puts a switch back when it could not be saved', async() => {
        answer({'get_navigations': () => ({navigations: [{key: 'primary', blocking: 0}]}), 'set_enabled': () => {
            throw new Error('No connection');
        }});
        draw();

        fireEvent.click(screen.getByLabelText('Apply the changes of primary navigation'));

        await waitFor(() => expect(toasts).toEqual([['No connection', 'danger']]));
        expect(screen.getByText('1 of 2 on')).toBeInTheDocument();
        expect(screen.getByLabelText('Apply the changes of primary navigation')).toBeChecked();
    });

    it('asks before turning off a navigation that blocks pages', async() => {
        answer({'get_navigations': () => ({navigations: [{key: 'primary', blocking: 2}]}), 'set_enabled': () => ({})});
        draw();
        const primary = screen.getByLabelText('Apply the changes of primary navigation');

        fireEvent.click(primary);
        const dialog = await screen.findByRole('dialog');
        expect(within(dialog).getByText(strings.navigation_turn_off)).toBeInTheDocument();
        expect(primary).toBeChecked();
        expect(calls()).toEqual([['get_navigations', {}]]);

        fireEvent.click(within(dialog).getByText(strings.status_confirm_yes));

        await waitFor(() => expect(primary).not.toBeChecked());
        expect(calls()[1]).toEqual(['set_enabled', {menu: 'primary', value: false}]);
        await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    });

    it('asks before turning the whole plugin off, and locks the other switches', async() => {
        answer({'set_plugin_enabled': () => ({})});
        draw();
        const plugin = document.getElementById('len-status-plugin') as HTMLInputElement;

        fireEvent.click(plugin);
        const dialog = await screen.findByRole('dialog');
        expect(plugin).toBeChecked();
        expect(calls()).toEqual([]);

        fireEvent.click(within(dialog).getByText(strings.status_confirm_yes));

        await waitFor(() => expect(plugin).not.toBeChecked());
        expect(calls()).toEqual([['set_plugin_enabled', {value: false}]]);
        expect(screen.queryByRole('dialog')).toBeNull();
        expect(screen.getByLabelText('Apply the changes of primary navigation')).toBeDisabled();
        expect(screen.getByText(strings.status_plugin_off)).toBeInTheDocument();
    });
});
