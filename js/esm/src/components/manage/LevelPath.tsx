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
 * The breadcrumb of a navigation listed as folders, from its top to the level open.
 *
 * @module     local_extendednav/components/manage/LevelPath
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useText} from '../../text';
import type {Level} from '../../types';

/**
 * Draws the breadcrumb.
 *
 * @param props The name of the top, the levels under it and what opens one.
 * @returns The breadcrumb.
 */
export default function LevelPath({top, path, onOpen}: {top: string; path: Level[]; onOpen: (key: string) => void}) {
    const text = useText();
    const levels = [{key: '', title: top}, ...path];
    return <nav className="px-3 py-2 border-bottom" data-region="path" tabIndex={-1} aria-label={text('tree_path')}>
        <ol className="breadcrumb mb-0">
            {levels.map(({key, title}, index) => (index === levels.length - 1
                ? <li key={key} className="breadcrumb-item active" aria-current="page">{title}</li>
                : <li key={key} className="breadcrumb-item">
                    <button
                        type="button"
                        className="btn btn-link p-0 align-baseline"
                        data-action="openlevel"
                        data-key={key}
                        onClick={() => onOpen(key)}
                    >{title}</button>
                </li>))}
        </ol>
    </nav>;
}
