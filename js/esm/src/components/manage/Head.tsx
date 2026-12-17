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
 * The head of the page of a navigation: its name, its switch and what can be done with the whole of it.
 *
 * @module     local_extendednav/components/manage/Head
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useState} from 'react';
import type {ReactNode} from 'react';
import {describeError, toast} from '../../moodle';
import {countBlocking, setEnabled} from '../../repository';
import {useText} from '../../text';
import ConfirmDialog, {turnOffQuestion} from '../common/ConfirmDialog';
import type {Question} from '../common/ConfirmDialog';
import Icon from '../common/Icon';
import Menu from '../common/Menu';

/** The addresses the head opens; an empty one is not offered. */
export interface HeadUrls {
    add: string;
    'import': string;
    'export': string;
    /** Only for the whole site, where the export is a menu. */
    exporteverything?: string;
    exportchoose?: string;
}

/**
 * The switch of the changes of a navigation.
 *
 * @param props The navigation, whether its changes are applied, whether it is locked and what follows its state.
 * @returns The button.
 */
export function Power({menu, on, locked, onChange}: {menu: string; on: boolean; locked: boolean; onChange: (on: boolean) => void}) {
    const text = useText();
    const [saving, setSaving] = useState(false);
    const [question, setQuestion] = useState<Question | null>(null);
    const save = async(value: boolean): Promise<void> => {
        await setEnabled(menu, value);
        onChange(value);
        void toast(text('saved'));
    };
    const toggle = async(button: HTMLButtonElement): Promise<void> => {
        if (saving) {
            return;
        }
        setSaving(true);
        try {
            // Off, the pages its nodes block can be opened: that is asked first.
            if (on && await countBlocking(menu) > 0) {
                setQuestion(turnOffQuestion(text, button, () => save(false)));
            } else {
                await save(!on);
            }
        } catch (error) {
            void toast(describeError(error), 'danger');
        } finally {
            setSaving(false);
        }
    };
    return <><button
        type="button"
        className={`btn btn-sm rounded-pill ${on ? 'btn-outline-success' : 'btn-outline-secondary'}`}
        data-action="toggleenabled"
        aria-pressed={on}
        title={text(on ? 'navigation_on_help' : 'navigation_off_help')}
        aria-busy={saving || undefined}
        disabled={locked}
        onClick={(event) => void toggle(event.currentTarget)}
    >
        <Icon name={on ? 'i/checkedcircle' : 'i/uncheckedcircle'} /> {text(on ? 'navigation_on' : 'navigation_off')}
    </button>
    {question && <ConfirmDialog question={question} onClose={() => setQuestion(null)} />}</>;
}

/**
 * What a button of the head holds, its icon in a colour of its own.
 *
 * @param props The icon, its colour and the words.
 * @returns What the button holds.
 */
function Words({icon, tone, label}: {icon: string; tone: string; label: string}) {
    return <><span className={tone}><Icon name={icon} /></span> {label}</>;
}

/**
 * The menu of what can be exported from the whole site.
 *
 * @param props The name of the navigation and the addresses.
 * @returns The menu.
 */
function ExportMenu({name, urls}: {name: string; urls: HeadUrls}) {
    const text = useText();
    const entries = [
        {url: urls.export, title: text('export_this'), help: name},
        {url: urls.exporteverything, title: text('export_everything'), help: text('export_everything_help')},
        {url: urls.exportchoose, title: text('export_choose'), help: text('export_choose_help')},
    ];
    return <Menu
        name="export"
        className="dropdown d-inline-flex position-relative"
        end
        label={text('export')}
        buttonClass="btn btn-outline-secondary dropdown-toggle"
        button={<Words icon="i/export" tone="text-info" label={text('export')} />}
    >
        {() => entries.map(({url, title, help}, index) => <span key={title} className="d-block">
            {index > 0 && <span className="dropdown-divider d-block" role="separator" />}
            <a className="dropdown-item" href={url}>
                <span className="d-block fw-bold">{title}</span>
                <span className="d-block small text-muted">{help}</span>
            </a>
        </span>)}
    </Menu>;
}

interface HeadProps {
    name: string;
    urls: HeadUrls;
    /** The switch of the navigation, on the pages that have one. */
    power?: ReactNode;
    /** Looks for the items of a kind of activity, where that can be done. */
    onDiscover?: () => Promise<void>;
    /** What goes under the name. */
    children: ReactNode;
}

/**
 * Draws the head.
 *
 * @param props The navigation and what can be done with it.
 * @returns The head.
 */
export default function Head({name, urls, power, onDiscover, children}: HeadProps) {
    const text = useText();
    const [discovering, setDiscovering] = useState(false);
    return <div className="d-grid gap-3" data-region="head">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
            <div className="d-flex flex-wrap align-items-center gap-3">
                <h2 className="h4 fw-bold mb-0">{name}</h2>
                {power}
            </div>
            <div className="d-flex flex-wrap align-items-center gap-2" data-region="actions">
                {onDiscover && <button
                    type="button"
                    className="btn btn-outline-secondary"
                    data-action="discover"
                    title={text('discover_help')}
                    disabled={discovering}
                    onClick={() => {
                        setDiscovering(true);
                        void onDiscover().finally(() => setDiscovering(false));
                    }}
                ><Icon name="i/search" /> {text('discover')}</button>}
                {urls.import && <a className="btn btn-outline-secondary" href={urls.import}>
                    <Words icon="i/import" tone="text-success" label={text('import')} />
                </a>}
                {urls.exporteverything && <ExportMenu name={name} urls={urls} />}
                {urls.export && !urls.exporteverything && <a className="btn btn-outline-secondary" href={urls.export}>
                    <Words icon="i/export" tone="text-info" label={text('export')} />
                </a>}
                {urls.add && <a className="btn btn-primary" href={urls.add} data-action="addnode">
                    <Icon name="t/add" /> {text('add_node')}
                </a>}
            </div>
        </div>
        {children}
    </div>;
}
