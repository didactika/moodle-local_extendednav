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
 * What every screen of the plugin is inside: its texts, and a message in its place if drawing it fails.
 *
 * @module     local_extendednav/components/common/Screen
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {Component, useEffect, useMemo} from 'react';
import type {ReactNode} from 'react';
import {loadModule} from '../../moodle';
import {createText, TextContext} from '../../text';
import ErrorState from './ErrorState';

/** The module of the tooltips. */
interface Tips {
    init(): void;
}

/**
 * The message shown instead of a screen that could not be drawn.
 *
 * @returns The message.
 */
function Failed() {
    return <div className="len"><div className="card">
        <ErrorState onRetry={() => window.location.reload()} />
    </div></div>;
}

class ErrorBoundary extends Component<{children: ReactNode}, {failed: boolean}> {
    state = {failed: false};

    static getDerivedStateFromError(): {failed: boolean} {
        return {failed: true};
    }

    render(): ReactNode {
        return this.state.failed ? <Failed /> : this.props.children;
    }
}

/**
 * Gives the screen its texts and its tooltips.
 *
 * @param props The texts and the screen.
 * @returns The screen.
 */
export default function Screen({strings, children}: {strings: Record<string, string>; children: ReactNode}) {
    const text = useMemo(() => createText(strings), [strings]);
    useEffect(() => {
        // The titles of the screen and its dialogs are read in the tooltip of the theme.
        void loadModule<Tips>('local_extendednav/local/tips').then((module) => module.init());
    }, []);
    return <TextContext value={text}><ErrorBoundary>{children}</ErrorBoundary></TextContext>;
}
