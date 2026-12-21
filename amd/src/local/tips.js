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
 * The tooltip of a title. What has a title in the screens and dialogs of the plugin shows it in the tooltip of the theme, as the
 * buttons of Moodle do, instead of in the box the browser draws.
 *
 * One listener serves the whole page, so the rows a list draws later have their tooltip too. The tooltip has the markup of
 * Bootstrap 4 and 5 but not its script, which takes the titles away for good and leaves the tooltip open when its element goes.
 * It opens under the pointer and where the keyboard brings the focus, and a click or Escape closes it.
 *
 * @module     local_extendednav/local/tips
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

/** The parts of the page that belong to the plugin. */
const OWN = '.len, :is(.path-local-extendednav, .path-admin-local-extendednav) .modal';

/** What keeps its title: a frame needs it as its name, and Bootstrap reads the one of a popover. */
const APART = 'iframe, [data-toggle="popover"], [data-bs-toggle="popover"]';

/** The space left at the sides of the window, in pixels. */
const MARGIN = 8;

/** How long the tooltip takes to fade, in milliseconds. */
const FADE = 150;

let installed = false;

/** The element the pointer or the focus is on, its title and its tooltip, if it is open. */
let owner = null;
let title = '';
let tip = null;

/**
 * Closes the tooltip.
 */
const hide = () => {
    if (!tip) {
        return;
    }
    const closing = tip;
    tip = null;
    if (owner.getAttribute('aria-describedby') === closing.id) {
        owner.removeAttribute('aria-describedby');
    }
    closing.removeAttribute('id');
    closing.classList.remove('show');
    window.setTimeout(() => closing.remove(), FADE);
};

/**
 * Puts the tooltip above its element, or below it when it does not fit.
 */
const place = () => {
    const box = owner.getBoundingClientRect();
    const {width, height} = tip.getBoundingClientRect();
    const arrow = tip.firstElementChild;
    const {width: arrowWidth, height: arrowHeight} = arrow.getBoundingClientRect();
    // Bootstrap 4 keeps the room of the arrow inside the tooltip, and Bootstrap 5 draws the arrow outside of it.
    const gap = arrowHeight - parseFloat(getComputedStyle(tip).paddingBottom);
    const above = box.top - height - gap >= 0;
    tip.classList.toggle('bs-tooltip-top', above);
    tip.classList.toggle('bs-tooltip-bottom', !above);
    const middle = box.left + box.width / 2;
    const room = document.documentElement.clientWidth - width - MARGIN;
    const left = Math.max(MARGIN, Math.min(middle - width / 2, room));
    tip.style.left = `${left}px`;
    tip.style.top = `${above ? box.top - height - gap : box.bottom + gap}px`;
    arrow.style.left = `${middle - left - arrowWidth / 2}px`;
};

/**
 * Opens the tooltip, unless it would only repeat a text that is read whole.
 */
const show = () => {
    const words = owner.textContent.trim();
    if (tip || title === '' || owner.disabled || (title === words && owner.scrollWidth <= owner.clientWidth)) {
        return;
    }
    tip = document.createElement('div');
    tip.id = 'local-extendednav-tip';
    tip.className = 'tooltip fade bs-tooltip-top';
    tip.setAttribute('role', 'tooltip');
    Object.assign(tip.style, {position: 'fixed', top: '0', left: '0', pointerEvents: 'none'});
    const arrow = document.createElement('div');
    arrow.className = 'arrow tooltip-arrow';
    arrow.style.position = 'absolute';
    const inner = document.createElement('div');
    inner.className = 'tooltip-inner';
    inner.textContent = title;
    tip.append(arrow, inner);
    document.body.append(tip);
    place();
    tip.classList.add('show');
    if (title !== (owner.getAttribute('aria-label') || words) && !owner.hasAttribute('aria-describedby')) {
        owner.setAttribute('aria-describedby', tip.id);
    }
};

/**
 * Empties the title of the element, so the browser does not draw it too. One that the page changes meanwhile is read again.
 */
const empty = () => {
    const found = owner.getAttribute('title');
    if (found === '') {
        return;
    }
    const open = tip !== null;
    hide();
    title = found || '';
    if (found !== null) {
        owner.setAttribute('title', '');
    }
    if (open) {
        show();
    }
};

const watcher = new MutationObserver(() => owner && empty());

/**
 * Leaves the element as it was, with its title.
 */
const release = () => {
    if (!owner) {
        return;
    }
    hide();
    watcher.disconnect();
    if (owner.getAttribute('title') === '') {
        owner.setAttribute('title', title);
    }
    owner = null;
};

/**
 * Takes the element the pointer or the focus came to.
 *
 * @param {Element} element The element.
 */
const take = (element) => {
    release();
    owner = element;
    empty();
    watcher.observe(owner, {attributes: true, attributeFilter: ['title']});
};

/**
 * The element with a title an event happened in. The one that is taken has its title empty, as some icons do.
 *
 * @param {Event} event The event.
 * @returns {Element|null}
 */
const titled = (event) => {
    if (!(event.target instanceof Element)) {
        return null;
    }
    const element = event.target.closest('[title]:not([title=""])');
    if (owner && owner.contains(event.target) && (!element || element.contains(owner))) {
        return owner;
    }
    return element && element.closest(OWN) && !element.matches(APART) ? element : null;
};

/**
 * Gives their tooltip to the titles of the plugin. It is installed once per page.
 */
export const init = () => {
    if (installed) {
        return;
    }
    installed = true;
    // Only a pointer that moves opens it: one at rest, with a list drawn again under it, does not.
    document.addEventListener('pointermove', (event) => {
        const element = event.pointerType === 'touch' ? null : titled(event);
        if (element && element !== owner) {
            take(element);
            show();
        }
    }, {passive: true});
    document.addEventListener('pointerover', (event) => {
        if (owner && !owner.matches(':focus-visible') && titled(event) !== owner) {
            release();
        }
    });
    document.documentElement.addEventListener('pointerleave', release);
    document.addEventListener('focusin', (event) => {
        const element = titled(event);
        if (element && element.matches(':focus-visible')) {
            if (element !== owner) {
                take(element);
            }
            show();
        }
    });
    document.addEventListener('focusout', (event) => {
        // A button that is disabled by its own click loses the focus with the pointer still on it.
        if (event.target === owner && !owner.matches(':hover')) {
            release();
        }
    });
    document.addEventListener('pointerdown', hide, true);
    document.addEventListener('click', hide, true);
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            hide();
        }
    }, true);
    // The tooltip goes with its element when a part of the page scrolls.
    document.addEventListener('scroll', () => tip && place(), {capture: true, passive: true});
};
