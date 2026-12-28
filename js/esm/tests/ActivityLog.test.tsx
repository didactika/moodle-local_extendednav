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
 * Tests of the activity log.
 *
 * @module     local_extendednav/tests/ActivityLog
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {fireEvent, render, screen, waitFor, within} from '@testing-library/react';
import ActivityLog from '../src/ActivityLog';
import {presetPeriod, today} from '../src/lib/dates';
import {answer, calls, prepare, resize, strings} from './helpers';

const entry = {
    id: 7, time: 'Today, 10:00', actionlabel: 'Changed', tone: 'info', nodekey: 'home', editurl: '', user: 'Ana Ruiz', userurl: '',
    ip: '', changedfields: 'Title', changes: [{field: 'Title', before: 'Home', after: 'Start'}],
};

const draw = () => render(<ActivityLog strings={strings} menu="primary" name="Primary navigation" origins={[]} copying={false}
    timezone="Australia/Perth" />);

describe('ActivityLog', () => {
    beforeEach(() => {
        prepare();
        answer({'get_activity': () => ({total: 1, counts: {created: 0, updated: 1, deleted: 0}, rows: [entry]})});
    });

    it('starts with the newest entries and turns the order around', async() => {
        draw();
        await screen.findByText('home');
        expect(calls()[0][1]).toEqual({
            menu: 'primary', search: '', status: '', datefrom: '', dateto: '', direction: 'desc', page: 0, perpage: 12,
        });

        fireEvent.click(screen.getByRole('button', {name: strings['moodle:time']}));
        await waitFor(() => expect(calls()).toHaveLength(2));
        expect(calls()[1][1].direction).toBe('asc');
        expect(screen.getByRole('columnheader', {name: strings['moodle:time']})).toHaveAttribute('aria-sort', 'ascending');
    });

    it('filters by a usual period, says it and clears it', async() => {
        draw();
        await screen.findByText('home');
        fireEvent.click(screen.getByRole('button', {name: strings.activity_filter_date}));
        fireEvent.click(screen.getByText(strings.filter_date_week, {selector: '[data-preset]'}));

        await waitFor(() => expect(calls()[1][1]).toMatchObject(presetPeriod('week', today('Australia/Perth'))));
        const menu = document.querySelector('[data-menu="date"] [data-region="menu-label"]');
        expect(menu).toHaveTextContent(strings.filter_date_week);

        fireEvent.click(screen.getByTitle(`${strings['moodle:clear']}: ${strings.activity_filter_date}`));
        await waitFor(() => expect(calls()[2][1]).toMatchObject({datefrom: '', dateto: ''}));
        expect(menu).toHaveTextContent(strings.activity_filter_date);
    });

    it('puts the filters in one menu when they do not fit beside the search', async() => {
        resize(100);
        draw();
        await screen.findByText('home');
        const group = screen.getByRole('button', {name: strings['moodle:filters']});
        expect(screen.queryByRole('button', {name: strings.activity_filter_action})).toBeNull();

        fireEvent.click(group);
        fireEvent.click(screen.getByRole('button', {name: strings.activity_filter_action}));
        fireEvent.click(screen.getByLabelText(/^Deleted/));
        await waitFor(() => expect(calls()[1][1]).toMatchObject({status: 'deleted'}));
        expect(group).toHaveTextContent(`${strings['moodle:filters']} (1)`);

        // Escape closes the menu inside first, and then the group.
        fireEvent.keyDown(document.body, {key: 'Escape'});
        expect(group).toHaveAttribute('aria-expanded', 'true');
        fireEvent.keyDown(document.body, {key: 'Escape'});
        expect(group).toHaveAttribute('aria-expanded', 'false');
        expect(group).toHaveFocus();
    });

    it('opens what changed in a dialog', async() => {
        draw();
        fireEvent.click(await screen.findByRole('button', {name: 'Title'}));
        const dialog = await screen.findByRole('dialog');
        expect(within(dialog).getByText('Today, 10:00 · Ana Ruiz')).toBeInTheDocument();
        expect(within(dialog).getByText('Start')).toBeInTheDocument();
    });
});
