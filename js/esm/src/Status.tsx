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
 * The state of every navigation: a switch for each, and the switch of the whole plugin, which turns them all off at once without
 * forgetting the state of each.
 *
 * @module     local_extendednav/Status
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useState} from 'react';
import ConfirmDialog, {turnOffQuestion} from './components/common/ConfirmDialog';
import type {Question} from './components/common/ConfirmDialog';
import Icon from './components/common/Icon';
import Screen from './components/common/Screen';
import {describeError, toast} from './moodle';
import {countBlocking, setEnabled, setPluginEnabled} from './repository';
import {useText} from './text';
import type {ScreenProps, StatusGroup} from './types';

/** What the page receives. */
export interface StatusProps {
    pluginenabled: boolean;
    upgradepending: boolean;
    groups: StatusGroup[];
}

interface SwitchProps {
    id: string;
    label: string;
    checked: boolean;
    /** Whether the server has yet to answer its last change. It keeps the focus, which disabling it would take away. */
    saving: boolean;
    disabled?: boolean;
    describedby?: string;
    action: string;
    className?: string;
    onChange: (on: boolean, input: HTMLInputElement) => void;
}

/**
 * A switch with its name for whoever does not see what is beside it.
 *
 * @param props What it turns on and off.
 * @returns The switch.
 */
function Switch({id, label, checked, saving, disabled, describedby, action, className = '', onChange}: SwitchProps) {
    return <div className={`form-check form-switch ${className}`}>
        <input
            type="checkbox"
            className="form-check-input"
            role="switch"
            id={id}
            data-action={action}
            aria-describedby={describedby}
            checked={checked}
            aria-busy={saving || undefined}
            disabled={disabled}
            onChange={(event) => !saving && onChange(event.target.checked, event.target)}
        />
        <label className="form-check-label" htmlFor={id}><span className="visually-hidden">{label}</span></label>
    </div>;
}

/**
 * The page.
 *
 * @param props The state of the plugin and of every navigation.
 * @returns The page.
 */
function Page({pluginenabled, upgradepending, groups}: StatusProps) {
    const text = useText();
    const [plugin, setPlugin] = useState(pluginenabled);
    const [states, setStates] = useState<Record<string, boolean>>(() => Object.fromEntries(
        groups.flatMap((group) => group.rows.map((row) => [row.key, row.enabled])),
    ));
    const [saving, setSaving] = useState<string[]>([]);
    const [question, setQuestion] = useState<Question | null>(null);

    /**
     * Saves a switch, locked until the server answers.
     *
     * @param key Which switch it is.
     * @param save Asks the server for the change.
     */
    const save = async(key: string, save: () => Promise<unknown>): Promise<void> => {
        setSaving((before) => [...before, key]);
        try {
            await save();
            void toast(text('saved'));
        } finally {
            setSaving((before) => before.filter((other) => other !== key));
        }
    };

    const savePlugin = async(on: boolean): Promise<void> => {
        await save('', () => setPluginEnabled(on));
        setPlugin(on);
    };

    const togglePlugin = (on: boolean, input: HTMLInputElement): void => {
        if (on) {
            savePlugin(true).catch((error) => toast(describeError(error), 'danger'));
            return;
        }
        // Off, the pages the nodes block are open to everyone: the switch stays on until that is confirmed.
        setQuestion({
            title: text('status_confirm_title'),
            text: text('status_confirm'),
            button: text('status_confirm_yes'),
            tone: 'danger',
            icon: 'i/warning',
            trigger: input,
            action: () => savePlugin(false),
        });
    };

    const toggleNavigation = async(key: string, on: boolean, input: HTMLInputElement): Promise<void> => {
        const set = (value: boolean): void => setStates((before) => ({...before, [key]: value}));
        const turn = async(): Promise<void> => {
            set(on);
            try {
                await save(key, () => setEnabled(key, on));
            } catch (error) {
                set(!on);
                throw error;
            }
        };
        try {
            // Off, the pages its nodes block can be opened: the switch stays on until that is confirmed.
            if (!on && await countBlocking(key) > 0) {
                setQuestion(turnOffQuestion(text, input, turn));
            } else {
                await turn();
            }
        } catch (error) {
            void toast(describeError(error), 'danger');
        }
    };

    return <div className="len d-grid gap-3" data-region="status" data-pluginenabled={plugin ? '1' : '0'}>
        <p className="text-muted mb-0">{text('status_desc')}</p>

        {upgradepending && <div className="alert alert-warning mb-0" role="status">{text('status_upgrade_pending')}</div>}

        <div className="card">
            <div className="card-body d-flex align-items-start justify-content-between gap-3">
                <div>
                    <label className="h5 fw-bold mb-1 d-block" htmlFor="len-status-plugin">{text('status_plugin')}</label>
                    <p className="small text-muted mb-0" id="len-status-plugin-desc">{text('status_plugin_desc')}</p>
                </div>
                <Switch
                    id="len-status-plugin"
                    className="flex-shrink-0"
                    label={text('status_plugin')}
                    action="toggleplugin"
                    describedby="len-status-plugin-desc"
                    checked={plugin}
                    saving={saving.includes('')}
                    onChange={togglePlugin}
                />
            </div>
        </div>

        {!plugin && <div className="alert alert-secondary mb-0" role="status" data-region="pluginoff">
            {text('status_plugin_off')}
        </div>}

        <div className="d-grid gap-3" data-region="navigations" aria-disabled={!plugin || undefined}>
            {groups.map((group) => <section
                key={group.id}
                className="card"
                data-group={group.id}
                aria-labelledby={`len-status-group-${group.id}`}
            >
                <details open={!group.folded}>
                    <summary className="card-header d-flex align-items-center justify-content-between gap-2">
                        <h3 className="h6 fw-bold mb-0" id={`len-status-group-${group.id}`}>{group.label}</h3>
                        <span className="badge rounded-pill text-bg-light border" data-region="groupcount">
                            {text('status_group_count', {
                                on: group.rows.filter((row) => states[row.key]).length,
                                count: group.rows.length,
                            })}
                        </span>
                    </summary>
                    <ul className="list-group list-group-flush">
                        {group.rows.map((row) => <li
                            key={row.key}
                            className="list-group-item d-flex align-items-center gap-3"
                            data-key={row.key}
                        >
                            <Icon name={row.icon} component={row.component} />
                            <a
                                className="flex-grow-1 text-truncate"
                                href={row.url}
                                title={text('status_manage', row.description)}
                            >{row.name}</a>
                            <Switch
                                id={`len-status-${row.key}`}
                                className="mb-0"
                                label={text('status_switch', row.description)}
                                action="togglenavigation"
                                checked={states[row.key]}
                                saving={saving.includes(row.key)}
                                disabled={!plugin}
                                onChange={(on, input) => void toggleNavigation(row.key, on, input)}
                            />
                        </li>)}
                    </ul>
                </details>
            </section>)}
        </div>
        {question && <ConfirmDialog question={question} onClose={() => setQuestion(null)} />}
    </div>;
}

/**
 * The page with its texts.
 *
 * @param props What the server sends.
 * @returns The page.
 */
export default function Status({strings, ...props}: StatusProps & ScreenProps) {
    return <Screen strings={strings}><Page {...props} /></Screen>;
}
