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
 * Tests of what the screens work out on their own: pages, addresses, filters, periods, nodes and texts.
 *
 * @module     local_extendednav/tests/lib
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {readState, writeState} from '../src/lib/address';
import {changeDay, findPreset, presetPeriod, today as todayIn} from '../src/lib/dates';
import {canDrop, movingWith, withParams} from '../src/lib/nodes';
import {offeredSizes, pageRange, shownSize} from '../src/lib/paging';
import {splitValues, toggleValue} from '../src/lib/values';
import {createText} from '../src/text';

describe('paging', () => {
    it('says which rows a page shows', () => {
        expect(pageRange(0, 12, 30)).toEqual({from: 1, to: 12, lastpage: 2});
        expect(pageRange(2, 12, 30)).toEqual({from: 25, to: 30, lastpage: 2});
    });

    it('takes a page past the end to the last one', () => {
        expect(pageRange(9, 12, 30)).toEqual({from: 25, to: 30, lastpage: 2});
    });

    it('shows every row when the size is 0, and none when there are none', () => {
        expect(pageRange(0, 0, 30)).toEqual({from: 1, to: 30, lastpage: 0});
        expect(pageRange(0, 12, 0)).toEqual({from: 0, to: 0, lastpage: 0});
    });

    it('offers only the sizes smaller than the list, besides all of it', () => {
        expect(offeredSizes(30)).toEqual([12, 24, 0]);
        expect(offeredSizes(5)).toEqual([0]);
        expect(shownSize(12, 30)).toBe(12);
        expect(shownSize(48, 30)).toBe(0);
    });
});

describe('address', () => {
    const defaults = {search: '', status: '', page: 0, perpage: 12};

    it('reads the state and keeps the defaults of what is missing or wrong', () => {
        expect(readState('?search=a%20b&page=2&perpage=24&other=1', defaults))
            .toEqual({search: 'a b', status: '', page: 2, perpage: 24});
        expect(readState('?page=-3&perpage=13', defaults)).toEqual(defaults);
        expect(readState('?page=x', defaults)).toEqual(defaults);
    });

    it('writes only what differs from the defaults and keeps what is not of the list', () => {
        const address = 'https://example.com/manage.php?menu=primary&status=1';
        expect(writeState(address, {...defaults, search: 'a b', page: 1}, defaults))
            .toBe('https://example.com/manage.php?menu=primary&search=a+b&page=1');
    });
});

describe('values of a filter', () => {
    it('are kept in the order of the menu', () => {
        expect(splitValues('')).toEqual([]);
        expect(toggleValue('hidden', 'visible', true, ['visible', 'roles', 'hidden'])).toBe('visible,hidden');
        expect(toggleValue('visible,hidden', 'visible', false, ['visible', 'roles', 'hidden'])).toBe('hidden');
    });
});

describe('dates', () => {
    const today = new Date(2026, 2, 5);

    it('count the usual periods from today', () => {
        expect(presetPeriod('today', today)).toEqual({datefrom: '2026-03-05', dateto: '2026-03-05'});
        expect(presetPeriod('week', today)).toEqual({datefrom: '2026-02-27', dateto: '2026-03-05'});
        expect(presetPeriod('month', today)).toEqual({datefrom: '2026-03-01', dateto: '2026-03-05'});
        expect(presetPeriod('last30', today)).toEqual({datefrom: '2026-02-04', dateto: '2026-03-05'});
    });

    it('know a usual period by its days', () => {
        expect(findPreset(presetPeriod('last30', today), today)).toBe('last30');
        expect(findPreset({datefrom: '2026-03-02', dateto: ''}, today)).toBeUndefined();
    });

    it('are counted from the current day in the time zone they are read in', () => {
        jest.useFakeTimers({now: new Date('2026-12-28T18:47:00Z')});
        expect(presetPeriod('today', todayIn('Australia/Perth'))).toEqual({datefrom: '2026-12-29', dateto: '2026-12-29'});
        expect(presetPeriod('today', todayIn('America/New_York'))).toEqual({datefrom: '2026-12-28', dateto: '2026-12-28'});
        expect(todayIn('Not/AZone')).toEqual(new Date());
        jest.useRealTimers();
    });

    it('never go the wrong way round', () => {
        const period = {datefrom: '2026-03-02', dateto: '2026-03-04'};
        expect(changeDay(period, {datefrom: '2026-03-09'})).toEqual({datefrom: '2026-03-09', dateto: '2026-03-09'});
        expect(changeDay(period, {dateto: '2026-03-01'})).toEqual({datefrom: '2026-03-01', dateto: '2026-03-01'});
        expect(changeDay(period, {dateto: ''})).toEqual({datefrom: '2026-03-02', dateto: ''});
    });
});

describe('nodes', () => {
    const row = (nodekey: string, parentkey = '', virtual = false) => ({nodekey, parentkey, virtual});
    const rows = [row('a'), row('b'), row('a1', 'a'), row('c'), row('group', '', true)];

    it('move with their selected siblings, in the order of the list', () => {
        expect(movingWith(rows, ['c', 'a', 'a1'], 'c')).toEqual(['a', 'c']);
        expect(movingWith(rows, ['a', 'c'], 'b')).toEqual(['b']);
    });

    it('are dropped only beside a sibling that stays', () => {
        expect(canDrop(rows, ['a'], rows[1])).toBe(true);
        expect(canDrop(rows, ['a', 'b'], rows[1])).toBe(false);
        expect(canDrop(rows, ['a'], rows[2])).toBe(false);
        expect(canDrop(rows, ['a'], rows[4])).toBe(false);
        expect(canDrop(rows, [], rows[1])).toBe(false);
    });

    it('have their own address', () => {
        expect(withParams('https://example.com/edit.php?menu=primary', {id: 3}))
            .toBe('https://example.com/edit.php?menu=primary&id=3');
    });
});

describe('texts', () => {
    const text = createText({one: 'Delete {$a}?', several: '{$a->from}–{$a->to} of {$a->total}', plain: 'Saved'});

    it('take their values as they are', () => {
        expect(text('plain')).toBe('Saved');
        expect(text('one', 'A $& B')).toBe('Delete A $& B?');
        expect(text('several', {from: 1, to: 12, total: 30})).toBe('1–12 of 30');
    });

    it('are empty when the screen did not bring them', () => {
        expect(text('other')).toBe('');
    });
});
