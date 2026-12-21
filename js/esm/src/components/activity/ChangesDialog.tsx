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
 * The dialog that gives each field of a change before and after it.
 *
 * @module     local_extendednav/components/activity/ChangesDialog
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useText} from '../../text';
import type {ActivityRow} from '../../types';
import Dialog from '../common/Dialog';

interface ChangesDialogProps {
    row: ActivityRow;
    trigger: HTMLElement;
    onClose: () => void;
}

/**
 * Draws the dialog.
 *
 * @param props The entry of the log and what to do once the dialog closes.
 * @returns The dialog.
 */
export default function ChangesDialog({row, trigger, onClose}: ChangesDialogProps) {
    const text = useText();
    return <Dialog title={text('changes_title', row.nodekey)} trigger={trigger} onClose={onClose}>
        <p className="text-muted small mb-2">{[row.time, row.user].filter(Boolean).join(text('separator'))}</p>
        <div className="table-responsive">
            <table className="table table-sm mb-0">
                <thead>
                    <tr>
                        <th scope="col">{text('change_field')}</th>
                        <th scope="col">{text('change_before')}</th>
                        <th scope="col">{text('change_after')}</th>
                    </tr>
                </thead>
                <tbody>
                    {row.changes.map((change) => <tr key={change.field}>
                        <th scope="row" className="fw-bold">{change.field}</th>
                        <td className="text-break">{change.before}</td>
                        <td className="text-break">{change.after}</td>
                    </tr>)}
                </tbody>
            </table>
        </div>
    </Dialog>;
}
