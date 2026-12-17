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
 * An icon of Moodle, as the theme draws it.
 *
 * @module     local_extendednav/components/common/Icon
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {imageUrl} from '@moodle/lms/core/url';
import {useText} from '../../text';

/** The icons already read from the HTML the server drew, by that HTML. */
const drawn = new Map<string, {className: string; src: string | null}>();

/**
 * Reads the element the server drew for an icon: a font icon or an image.
 *
 * @param html The HTML of the icon.
 * @returns Its classes and, for an image, its address.
 */
const read = (html: string): {className: string; src: string | null} => {
    let icon = drawn.get(html);
    if (!icon) {
        const element = new DOMParser().parseFromString(html, 'text/html').body.firstElementChild;
        icon = {className: element?.getAttribute('class') ?? 'icon', src: element?.getAttribute('src') ?? null};
        drawn.set(html, icon);
    }
    return icon;
};

interface IconProps {
    name: string;
    component?: string;
}

/**
 * Draws an icon. The ones of the screen come drawn by the server, with the icons of the theme; the one of an activity, which the
 * screen does not know beforehand, is its image.
 *
 * @param props The name of the icon and its component.
 * @returns The icon, decorative: what it means is said in words beside it.
 */
export default function Icon({name, component = 'core'}: IconProps) {
    const text = useText();
    const html = text(`pix:${component}/${name}`);
    const {className, src} = html ? read(html) : {className: 'icon', src: imageUrl(name, component)};
    return src === null
        ? <i className={className} aria-hidden="true" />
        : <img className={className} src={src} alt="" aria-hidden="true" />;
}
