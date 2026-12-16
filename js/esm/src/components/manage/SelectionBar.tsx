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
 * The bar that floats over the page while some nodes are selected, with the actions that at least one of them allows.
 *
 * @module     local_extendednav/components/manage/SelectionBar
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {ACTIONS} from '../../lib/nodes';
import type {ActionName} from '../../lib/nodes';
import {useText} from '../../text';
import type {NodeRow} from '../../types';
import Icon from '../common/Icon';

/** The actions of the bar, in its order. */
const OFFERED: ActionName[] = ['show', 'hide', 'delete'];

interface SelectionBarProps {
    rows: NodeRow[];
    /** The words of each action. */
    labels: Record<ActionName, string>;
    onAction: (name: ActionName, button: HTMLElement) => void;
    onClear: () => void;
}

/**
 * Draws the bar.
 *
 * @param props The rows selected and what can be done with them.
 * @returns The bar.
 */
export default function SelectionBar({rows, labels, onAction, onClear}: SelectionBarProps) {
    const text = useText();
    return <div className="card" data-region="floatbar" role="region" aria-label={text('selection')} hidden={rows.length === 0}>
        <div className="d-flex flex-wrap align-items-center gap-3 px-3 py-2">
            <span className="fw-bold" role="status" data-region="selectedcount">
                {rows.length > 0 && text('selected_count', rows.length)}
            </span>
            <div className="d-flex flex-wrap gap-2 ms-auto">
                {OFFERED.filter((name) => rows.some((row) => row[ACTIONS[name].allowed])).map((name) => <button
                    key={name}
                    type="button"
                    className={`btn btn-outline-${ACTIONS[name].tone} btn-sm`}
                    data-action={`bulk${name}`}
                    onClick={(event) => onAction(name, event.currentTarget)}
                ><Icon name={ACTIONS[name].icon} /> {labels[name]}</button>)}
            </div>
            <button
                type="button"
                className="btn btn-link btn-icon btn-sm"
                data-action="clearselection"
                title={text('moodle:clear')}
                aria-label={text('moodle:clear')}
                onClick={onClear}
            ><Icon name="e/cancel" /></button>
        </div>
    </div>;
}
