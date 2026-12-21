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
 * A list that loads its pages from a web service. Its state is kept in the address, only the answer to the last question is
 * drawn, and a page past the end, after rows went away, goes back to the last one that has rows.
 *
 * @module     local_extendednav/hooks/useList
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useCallback, useEffect, useRef, useState} from 'react';
import {flushSync} from 'react-dom';
import Pending from '@moodle/lms/core/pending';
import {readState, writeState} from '../lib/address';
import {pageRange} from '../lib/paging';
import {describeError} from '../moodle';
import type {ListAnswer, ListState} from '../types';

/** Milliseconds a load may take before the skeleton appears, so a fast answer does not flash. */
const SKELETON_DELAY = 300;

/** Milliseconds the list waits for the typing to stop before it searches. */
const SEARCH_DELAY = 300;

/** A list and what can be done with it. */
export interface ListControl<S extends ListState, A extends ListAnswer<unknown>> {
    state: S;
    /** The page drawn, or null until the first one arrives. */
    answer: A | null;
    /** The state the page drawn answers to, as one text: another one is another view of the list. */
    view: string;
    /** What the last load said when it failed. */
    error: string | null;
    /** Whether a page is on its way. */
    busy: boolean;
    /** Whether it takes long enough to show the skeleton. */
    slow: boolean;
    /** What the search field holds, which the list searches once the typing stops. */
    typed: string;
    /** Follows what is typed in the search. */
    type: (value: string) => void;
    /** Searches what is typed without waiting. */
    searchNow: () => void;
    /** Changes the state, from the first page unless it says another one, and loads the list. */
    update: (changes: Partial<S>) => Promise<A | null>;
    /** Loads the page again. Resolves once it is drawn, with what was drawn, or null when it was not. */
    reload: () => Promise<A | null>;
}

/** What the list shows. */
type Drawn<A> = Pick<ListControl<ListState, A & ListAnswer<unknown>>, 'answer' | 'view' | 'error'>;

/**
 * Keeps a list.
 *
 * @param defaults The state the list starts from; it must not change between renders.
 * @param load Asks the web service for the page of a state.
 * @returns The list and what can be done with it.
 */
export const useList = <S extends ListState, A extends ListAnswer<unknown>>(
    defaults: S,
    load: (state: S) => Promise<A>,
): ListControl<S, A> => {
    const [state, setState] = useState<S>(() => readState(window.location.search, defaults));
    const [drawn, setDrawn] = useState<Drawn<A>>({answer: null, view: '', error: null});
    const [busy, setBusy] = useState(true);
    const [slow, setSlow] = useState(false);
    const [typed, setTyped] = useState(state.search);
    // What the list asks for now and how, read by what finishes later than the render that started it.
    const current = useRef(state);
    const loader = useRef(load);
    loader.current = load;
    const asked = useRef(0);
    const typing = useRef<{timer: number; pending: Pending} | null>(null);

    const change = useCallback((next: S): void => {
        current.current = next;
        setState(next);
        window.history.replaceState(window.history.state, '', writeState(window.location.href, next, defaults));
    }, [defaults]);

    const reload = useCallback(async(): Promise<A | null> => {
        const ticket = ++asked.current;
        const pending = new Pending('local_extendednav/list:load');
        const skeleton = window.setTimeout(() => setSlow(true), SKELETON_DELAY);
        setBusy(true);
        // Drawn at once, so whoever waits for the list finds the rows on the page.
        const draw = (changes: {answer?: A; view?: string; error: string | null}): void => flushSync(() => {
            setDrawn((before) => ({...before, ...changes}));
            setBusy(false);
            setSlow(false);
        });
        try {
            const asking = current.current;
            const answer = await loader.current(asking);
            if (ticket !== asked.current) {
                return null;
            }
            const {lastpage} = pageRange(asking.page, asking.perpage, answer.total);
            if (asking.page > lastpage) {
                change({...asking, page: lastpage});
                return await reload();
            }
            draw({answer, view: JSON.stringify(asking), error: null});
            return answer;
        } catch (error) {
            if (ticket === asked.current) {
                draw({error: describeError(error)});
            }
            return null;
        } finally {
            window.clearTimeout(skeleton);
            pending.resolve();
        }
    }, [change]);

    const stopTyping = useCallback((): void => {
        if (typing.current) {
            window.clearTimeout(typing.current.timer);
            typing.current.pending.resolve();
            typing.current = null;
        }
    }, []);

    const update = useCallback((changes: Partial<S>): Promise<A | null> => {
        if (changes.search !== undefined) {
            stopTyping();
            setTyped(changes.search);
        }
        change({...current.current, page: 0, ...changes});
        return reload();
    }, [change, reload, stopTyping]);

    const search = useCallback((value: string): void => {
        stopTyping();
        if (value.trim() !== current.current.search) {
            change({...current.current, page: 0, search: value.trim()});
            void reload();
        }
    }, [change, reload, stopTyping]);

    const type = useCallback((value: string): void => {
        stopTyping();
        setTyped(value);
        typing.current = {
            timer: window.setTimeout(() => search(value), SEARCH_DELAY),
            pending: new Pending('local_extendednav/list:search'),
        };
    }, [search, stopTyping]);

    useEffect(() => {
        void reload();
        return stopTyping;
    }, [reload, stopTyping]);

    return {state, ...drawn, busy, slow, typed, type, searchNow: () => search(typed), update, reload};
};
