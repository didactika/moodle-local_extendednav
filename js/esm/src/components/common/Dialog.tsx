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
 * A dialog of Moodle with what React draws inside it. Moodle opens and closes it, keeps the focus in it and gives it back.
 *
 * @module     local_extendednav/components/common/Dialog
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {useEffect, useRef, useState} from 'react';
import type {ReactNode} from 'react';
import {createPortal} from 'react-dom';
import Pending from '@moodle/lms/core/pending';
import {loadModule} from '../../moodle';

/** A dialog of Moodle, whose elements come from jQuery. */
interface ModalInstance {
    getRoot(): {0: HTMLElement; on(name: string, listener: () => void): void};
    show(): Promise<void>;
    hide(): void;
    destroy(): void;
}

/** The module of the dialogs. */
interface ModalModule {
    create(config: {title: string; body: string; footer?: string; returnElement: HTMLElement | null}): Promise<ModalInstance>;
}

/** The event of a dialog that has closed. */
const HIDDEN = 'modal:hidden';

/**
 * A text as HTML, which is how Moodle takes the title of a dialog.
 *
 * @param text The text.
 * @returns The HTML.
 */
const escape = (text: string): string => {
    const element = document.createElement('span');
    element.textContent = text;
    return element.innerHTML;
};

/**
 * A part of a dialog.
 *
 * @param modal The dialog.
 * @param name The part.
 * @returns Its element.
 */
const part = (modal: ModalInstance, name: 'body' | 'footer'): Element =>
    modal.getRoot()[0].querySelector(`[data-region="${name}"]`) as Element;

interface DialogProps {
    title: string;
    children: ReactNode;
    /** What goes in its foot; with nothing, it has none. */
    footer?: ReactNode;
    /** The element that had the focus, which gets it back. */
    trigger: HTMLElement | null;
    onClose: () => void;
}

/**
 * Opens the dialog while it is drawn.
 *
 * @param props The title, what it holds and what to do once it closes.
 * @returns What it holds, drawn in the dialog.
 */
export default function Dialog({title, children, footer, trigger, onClose}: DialogProps) {
    const [modal, setModal] = useState<ModalInstance | null>(null);
    const closed = useRef(onClose);
    closed.current = onClose;
    const hasFooter = footer !== undefined;

    useEffect(() => {
        let created: ModalInstance | null = null;
        let gone = false;
        const pending = new Pending('local_extendednav/dialog:create');
        const create = async(): Promise<void> => {
            const Modal = await loadModule<ModalModule>('core/modal');
            created = await Modal.create({
                title: escape(title),
                body: '',
                ...(hasFooter ? {footer: ''} : {}),
                returnElement: trigger,
            });
            if (gone) {
                created.destroy();
                return;
            }
            created.getRoot().on(HIDDEN, () => {
                if (!gone) {
                    closed.current();
                }
            });
            setModal(created);
        };
        void create().finally(() => pending.resolve());
        return () => {
            gone = true;
            created?.destroy();
        };
    }, [title, hasFooter, trigger]);

    // It opens once what it holds is drawn in it: Moodle hides a foot with nothing in it, and the focus has to find its buttons.
    useEffect(() => {
        if (!modal) {
            return;
        }
        const pending = new Pending('local_extendednav/dialog:open');
        const open = async(): Promise<void> => {
            await modal.show();
            part(modal, 'footer').querySelector<HTMLElement>('[data-action="cancel"]')?.focus();
        };
        void open().finally(() => pending.resolve());
    }, [modal]);

    return modal && <>
        {createPortal(children, part(modal, 'body'))}
        {hasFooter && createPortal(footer, part(modal, 'footer'))}
    </>;
}
