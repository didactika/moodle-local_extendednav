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
 * The row over a list: its search, the menus that filter it and the button that clears them all. When the menus do not fit beside
 * the search they go together into one menu, Filters.
 *
 * @module     local_extendednav/components/common/Toolbar
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {Fragment, useCallback, useEffect, useLayoutEffect, useRef, useState} from 'react';
import type {ReactNode} from 'react';
import {useText} from '../../text';
import Icon from './Icon';
import Menu from './Menu';
import SearchBox from './SearchBox';

/** The width the search keeps beside the filters before they are grouped, in pixels (10rem). */
const SEARCH_ROOM = 160;

/** A menu of the row. */
export interface ToolbarFilter {
    key: string;
    /** Whether it narrows the list. */
    active: boolean;
    menu: ReactNode;
}

interface ToolbarProps {
    label: string;
    typed: string;
    onType: (value: string) => void;
    onSearch: () => void;
    filters?: ToolbarFilter[];
    /** Clears the search and the filters; a list with no filters has no button for it. */
    onClear?: () => void;
    /** Whether the search or a filter narrows the list. */
    filtered?: boolean;
}

/**
 * Draws the row.
 *
 * @param props The search, the filters and what clears them.
 * @returns The row.
 */
export default function Toolbar({label, typed, onType, onSearch, filters = [], onClear, filtered = false}: ToolbarProps) {
    const text = useText();
    const toolbar = useRef<HTMLDivElement>(null);
    const row = useRef<HTMLDivElement>(null);
    const menus = useRef<HTMLDivElement>(null);
    // The width the row needs to show the menus beside the search again, or 0 while it shows them.
    const [needed, setNeeded] = useState(0);
    const groupable = filters.length > 1;

    const fit = useCallback((): void => {
        if (!groupable || !toolbar.current || !row.current || !menus.current) {
            return;
        }
        const width = toolbar.current.clientWidth;
        if (needed > 0) {
            if (width >= needed) {
                setNeeded(0);
            }
            return;
        }
        const gap = parseFloat(window.getComputedStyle(row.current).columnGap) || 0;
        const children = Array.from(menus.current.children) as HTMLElement[];
        const taken = children.reduce((sum, child) => sum + child.offsetWidth, 0) + gap * Math.max(0, children.length - 1);
        const missing = taken + SEARCH_ROOM + gap - row.current.clientWidth;
        if (missing > 0) {
            setNeeded(width + missing);
        }
    }, [groupable, needed]);

    useLayoutEffect(fit);
    useEffect(() => {
        if (!toolbar.current) {
            return undefined;
        }
        const observer = new ResizeObserver(fit);
        observer.observe(toolbar.current);
        return () => observer.disconnect();
    }, [fit]);

    const clear = onClear && <div className="d-flex align-items-center gap-2 flex-shrink-0">
        <button
            type="button"
            className="btn btn-link btn-icon"
            data-action="clearfilters"
            disabled={!filtered}
            title={text('clear_filters')}
            aria-label={text('clear_filters')}
            onClick={onClear}
        ><Icon name="i/reload" /></button>
    </div>;
    const grouped = needed > 0;
    const active = filters.filter((filter) => filter.active).length;
    const shown = filters.map((filter) => <Fragment key={filter.key}>{filter.menu}</Fragment>);

    return <div
        ref={toolbar}
        className="d-flex align-items-center justify-content-between gap-3 px-3 py-2 border-bottom"
        data-region="filters"
    >
        <div ref={row} className="d-flex align-items-center gap-2 flex-grow-1">
            <SearchBox label={label} value={typed} onType={onType} onSubmit={onSearch} />
            {filters.length > 0 && <div ref={menus} className="d-flex align-items-center gap-2" data-region="filter-menus">
                {grouped ? <Menu
                    name="filters"
                    className="dropdown"
                    end
                    label={text('moodle:filters')}
                    active={active > 0}
                    button={<><Icon name="i/filter" /> <span data-region="menu-label">
                        {text('moodle:filters')}{active > 0 && ` (${active})`}
                    </span></>}
                >
                    {() => <>
                        <span
                            className="d-flex align-items-center justify-content-between gap-2"
                            data-region="filter-panel-head"
                        >
                            <span className="small fw-bold text-uppercase text-muted">{text('moodle:filters')}</span>
                            {clear}
                        </span>
                        <span className="d-grid" data-region="filter-panel">{shown}</span>
                    </>}
                </Menu> : shown}
            </div>}
        </div>
        {!grouped && clear}
    </div>;
}
