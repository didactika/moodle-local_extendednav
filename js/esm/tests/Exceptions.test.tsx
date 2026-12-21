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
 * Tests of the list of the exceptions, and with it of what every list does: it searches, filters, pages and fails.
 *
 * @module     local_extendednav/tests/Exceptions
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {act, fireEvent, render, screen, waitFor} from '@testing-library/react';
import Exceptions from '../src/Exceptions';
import {answer, calls, prepare, strings} from './helpers';

const row = (contextid: number) => ({
    contextid, name: `Course ${contextid}`, path: 'Category', icon: 'i/course', component: 'core',
    url: `https://example.com/${contextid}`,
    navigations: [{name: 'Course', changes: ['1 node', 'Order changed'], url: `https://example.com/${contextid}?menu=course`}],
});

const page = (total: number, first = 1) => ({
    total, counts: {category: 0, course: total, activity: 0}, rows: total ? [row(first)] : [],
});

describe('Exceptions', () => {
    beforeEach(prepare);

    it('says what each context changes', async() => {
        answer({'get_exceptions': () => page(1)});
        render(<Exceptions strings={strings} />);

        expect(await screen.findByText('Course 1')).toHaveAttribute('href', 'https://example.com/1');
        expect(screen.getByText('Course · 1 node · Order changed')).toBeInTheDocument();
        expect(calls()).toEqual([['get_exceptions', {search: '', kind: '', page: 0, perpage: 12}]]);
    });

    it('goes from page to page and keeps the page in the address', async() => {
        answer({'get_exceptions': ({page: at}) => page(30, Number(at) * 12 + 1)});
        render(<Exceptions strings={strings} />);
        await screen.findByText('Course 1');
        expect(screen.getByRole('button', {name: strings.previous_page})).toBeDisabled();

        fireEvent.click(screen.getByRole('button', {name: strings.next_page}));
        expect(await screen.findByText('13–24 of 30')).toBeInTheDocument();
        expect(screen.getByText('Course 13')).toBeInTheDocument();
        expect(window.location.search).toBe('?page=1');
    });

    it('goes to the last page and back to the first one', async() => {
        answer({'get_exceptions': ({page: at}) => page(30, Number(at) * 12 + 1)});
        render(<Exceptions strings={strings} />);
        await screen.findByText('Course 1');
        const arrow = (name: string) => screen.getByRole('button', {name: strings[name]});
        expect(arrow('moodle:firstpage')).toBeDisabled();

        fireEvent.click(arrow('moodle:lastpage'));
        expect(await screen.findByText('25–30 of 30')).toBeInTheDocument();
        expect(arrow('next_page')).toBeDisabled();
        expect(arrow('moodle:lastpage')).toBeDisabled();

        fireEvent.click(arrow('moodle:firstpage'));
        expect(await screen.findByText('1–12 of 30')).toBeInTheDocument();
    });

    it('searches once the typing stops, as plain text, from the first page', async() => {
        window.history.replaceState(null, '', '/?page=1');
        answer({'get_exceptions': () => page(30)});
        render(<Exceptions strings={strings} />);
        await screen.findByText('Course 1');

        const field = screen.getByPlaceholderText(strings.exceptions_search);
        fireEvent.change(field, {target: {value: 'al'}});
        fireEvent.change(field, {target: {value: 'al<gebra '}});

        await waitFor(() => expect(calls()).toHaveLength(2));
        expect(calls()[1]).toEqual(['get_exceptions', {search: 'algebra', kind: '', page: 0, perpage: 12}]);
        expect(window.location.search).toBe('?search=al%3Cgebra');
    });

    it('filters by kind, and says when nothing matches', async() => {
        answer({'get_exceptions': ({kind}) => page(kind ? 0 : 3)});
        render(<Exceptions strings={strings} />);
        await screen.findByText('Course 1');

        fireEvent.click(screen.getByRole('button', {name: strings.exceptions_kind}));
        fireEvent.click(screen.getByLabelText(/^Course categories/));

        expect(await screen.findByText(strings.empty_search_title)).toBeInTheDocument();
        expect(window.location.search).toBe('?kind=category');

        fireEvent.click(screen.getAllByText(strings.clear_filters)[0]);
        expect(await screen.findByText('Course 1')).toBeInTheDocument();
        expect(screen.getByRole('searchbox')).toHaveFocus();
        expect(window.location.search).toBe('');
    });

    it('says that there are no exceptions when nothing narrows the list', async() => {
        answer({'get_exceptions': () => page(0)});
        render(<Exceptions strings={strings} />);
        expect(await screen.findByText(strings.exceptions_empty_title)).toBeInTheDocument();
    });

    it('goes back to the last page when the one asked for no longer exists', async() => {
        window.history.replaceState(null, '', '/?page=5');
        answer({'get_exceptions': ({page: at}) => page(13, Number(at) === 1 ? 13 : 99)});
        render(<Exceptions strings={strings} />);

        expect(await screen.findByText('Course 13')).toBeInTheDocument();
        expect(screen.queryByText('Course 99')).toBeNull();
        expect(window.location.search).toBe('?page=1');
        expect(screen.getByText('13–13 of 13')).toBeInTheDocument();
    });

    it('says why it could not load, and tries again', async() => {
        let fails = true;
        answer({'get_exceptions': () => {
            if (fails) {
                throw new Error('No connection');
            }
            return page(1);
        }});
        render(<Exceptions strings={strings} />);
        expect(await screen.findByText('No connection')).toBeInTheDocument();

        fails = false;
        fireEvent.click(screen.getByText(strings.try_again));
        expect(await screen.findByText('Course 1')).toBeInTheDocument();
        expect(screen.queryByText('No connection')).toBeNull();
    });

    it('draws only the answer to the last question', async() => {
        const waiting: ((value: unknown) => void)[] = [];
        answer({'get_exceptions': () => new Promise((resolve) => waiting.push(resolve))});
        render(<Exceptions strings={strings} />);
        await act(async() => waiting[0](page(30, 1)));

        fireEvent.click(screen.getByRole('button', {name: strings.next_page}));
        fireEvent.click(screen.getByRole('button', {name: strings.next_page}));
        await act(async() => waiting[2](page(30, 25)));
        await act(async() => waiting[1](page(30, 13)));

        expect(screen.getByText('Course 25')).toBeInTheDocument();
        expect(screen.queryByText('Course 13')).toBeNull();
        expect(pendingStack.length).toBe(completeStack.length);
    });
});
