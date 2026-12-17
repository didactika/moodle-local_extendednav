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
 * What takes the place of something that could not be loaded, with a way to try again.
 *
 * @module     local_extendednav/components/common/ErrorState
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useText} from '../../text';
import Icon from './Icon';

/**
 * Draws the message.
 *
 * @param props What failed and how to try again.
 * @returns The message.
 */
export default function ErrorState({message, onRetry}: {message?: string; onRetry: () => void}) {
    const text = useText();
    return <div className="d-flex flex-column align-items-center gap-2 px-4 py-5 text-center" role="alert">
        <span className="icon-box text-danger"><Icon name="i/warning" /></span>
        <p className="fw-bold mb-0">{text('error_loading_title')}</p>
        {message && <p className="text-muted mb-0">{message}</p>}
        <button type="button" className="btn btn-outline-secondary" data-action="retry" onClick={onRetry}>
            <Icon name="i/reload" /> {text('try_again')}
        </button>
    </div>;
}
