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
 * The dialog that explains who sees a node: each badge of its visibility with its restriction in a sentence.
 *
 * @module     local_extendednav/components/manage/RestrictionsDialog
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {Fragment} from 'react';
import {useText} from '../../text';
import type {NodeRow} from '../../types';
import Dialog from '../common/Dialog';

interface RestrictionsDialogProps {
    row: NodeRow;
    editurl: string;
    trigger: HTMLElement;
    onClose: () => void;
}

/**
 * Draws the dialog.
 *
 * @param props The node, the address of its form and what to do once the dialog closes.
 * @returns The dialog.
 */
export default function RestrictionsDialog({row, editurl, trigger, onClose}: RestrictionsDialogProps) {
    const text = useText();
    const items = [
        {label: row.visibilitylabel, tone: row.tone, detail: row.visibilitydetail},
        ...row.flags.map((flag) => ({...flag, tone: 'light'})),
    ];
    return <Dialog
        title={text('restrictions_title', row.title)}
        trigger={trigger}
        onClose={onClose}
        footer={<a className="btn btn-primary" href={editurl}>{text('edit_node')}</a>}
    >
        <dl className="row mb-0" data-region="restrictions">
            {items.map(({label, tone, detail}) => <Fragment key={label}>
                <dt className="col-sm-4 px-0 py-2 mb-0 border-bottom">
                    <span className={`badge rounded-pill text-bg-${tone}`}>{label}</span>
                </dt>
                <dd className="col-sm-8 px-0 py-2 mb-0 border-bottom">{detail}</dd>
            </Fragment>)}
        </dl>
    </Dialog>;
}
