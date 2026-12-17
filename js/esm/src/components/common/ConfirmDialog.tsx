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
 * The dialog that asks before an action: what it does, its switches, what it leaves out and, if it fails, why.
 *
 * @module     local_extendednav/components/common/ConfirmDialog
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useId, useState} from 'react';
import {describeError} from '../../moodle';
import {useText} from '../../text';
import type {Text} from '../../types';
import Dialog from './Dialog';
import Icon from './Icon';

/** Most names of the rows left out that the dialog lists. */
const LISTED = 8;

/** A switch of the action. */
export interface ActionSwitch {
    key: string;
    label: string;
    help: string;
    checked: boolean;
}

/** What the dialog asks. */
export interface Question {
    title: string;
    text: string;
    /** The words of the button that runs the action. */
    button: string;
    tone?: 'primary' | 'secondary' | 'danger';
    icon: string;
    switches?: ActionSwitch[];
    /** The names of the rows chosen that the action leaves as they are. */
    skipped?: string[];
    /** The element that had the focus, which gets it back. */
    trigger: HTMLElement | null;
    /** Runs the action, given whether each switch is on; a failure is shown in the dialog. */
    action: (chosen: Record<string, boolean>) => Promise<void>;
}

/**
 * The question before turning off a navigation whose nodes block pages, which can be opened while it is off.
 *
 * @param text The texts of the screen.
 * @param trigger The element that had the focus.
 * @param action Turns the navigation off.
 * @returns The question.
 */
export const turnOffQuestion = (text: Text, trigger: HTMLElement, action: () => Promise<void>): Question => ({
    title: text('navigation_turn_off_title'),
    text: text('navigation_turn_off'),
    button: text('status_confirm_yes'),
    tone: 'danger',
    icon: 'i/warning',
    trigger,
    action,
});

/**
 * Draws the dialog.
 *
 * @param props The question and what to do once the dialog closes.
 * @returns The dialog.
 */
export default function ConfirmDialog({question, onClose}: {question: Question; onClose: () => void}) {
    const {title, button, tone = 'primary', icon, switches = [], skipped = [], trigger, action} = question;
    const text = useText();
    const id = useId();
    const [chosen, setChosen] = useState(() => Object.fromEntries(switches.map((option) => [option.key, option.checked])));
    const [running, setRunning] = useState(false);
    const [error, setError] = useState('');

    const run = async(): Promise<void> => {
        setRunning(true);
        setError('');
        try {
            await action(chosen);
            onClose();
        } catch (failure) {
            setError(describeError(failure));
            setRunning(false);
        }
    };

    return <Dialog title={title} trigger={trigger} onClose={onClose} footer={<>
        <button type="button" className="btn btn-secondary" data-action="cancel" onClick={onClose}>
            {text('moodle:cancel')}
        </button>
        <button
            type="button"
            className={`btn btn-${tone === 'secondary' ? 'primary' : tone}`}
            data-action="save"
            disabled={running}
            onClick={() => void run()}
        >{button}</button>
    </>}>
        <div className="d-flex align-items-start">
            <span className={`icon-box text-${tone} me-3`}><Icon name={icon} /></span>
            <p className="mb-0">{question.text}</p>
        </div>
        {switches.map((option) => <div key={option.key} className="form-check form-switch mt-3">
            <input
                type="checkbox"
                className="form-check-input"
                role="switch"
                id={`${id}-${option.key}`}
                aria-describedby={`${id}-${option.key}-help`}
                checked={chosen[option.key]}
                onChange={(event) => setChosen({...chosen, [option.key]: event.target.checked})}
            />
            <label className="form-check-label fw-bold" htmlFor={`${id}-${option.key}`}>{option.label}</label>
            <p className="small text-muted mb-0" id={`${id}-${option.key}-help`}>{option.help}</p>
        </div>)}
        {skipped.length > 0 && <div className="mt-3" data-region="skipped">
            <p className="small fw-bold mb-1">{text('skipped_nodes', skipped.length)}</p>
            <ul className="list-group list-group-flush border rounded overflow-auto small">
                {skipped.slice(0, LISTED).map((name, index) => <li key={index} className="list-group-item py-1">{name}</li>)}
                {skipped.length > LISTED && <li className="list-group-item py-1 text-muted">
                    {text('skipped_more', skipped.length - LISTED)}
                </li>}
            </ul>
        </div>}
        {error !== '' && <div className="alert alert-danger mt-3 mb-0" role="alert" data-region="confirm-error">{error}</div>}
    </Dialog>;
}
