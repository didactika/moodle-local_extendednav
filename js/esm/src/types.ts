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
 * The shapes of what the screens receive from the server and share with one another.
 *
 * @module     local_extendednav/types
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

/** Values of the places of a text: one for {$a}, or several by name for {$a->name}. */
export type TextValue = string | number | Record<string, string | number>;

/** Looks a text of the screen up, with its values in place. */
export type Text = (name: string, value?: TextValue) => string;

/** What every screen receives. */
export interface ScreenProps {
    /** The texts by name (moodle:name for the ones of Moodle) and the icons of the theme by pix:name. */
    strings: Record<string, string>;
}

/** One entry of the column of the navigations. */
export interface Origin {
    key: string;
    name: string;
    short: string;
    url: string;
    active: boolean;
    icon: string;
    component: string;
    off: boolean;
}

/** A navigation on the page of the state. */
export interface StatusRow {
    key: string;
    name: string;
    description: string;
    url: string;
    icon: string;
    component: string;
    enabled: boolean;
}

/** A group of navigations on the page of the state. */
export interface StatusGroup {
    id: string;
    label: string;
    rows: StatusRow[];
    folded?: boolean;
}

/** What a list asks for, as its address keeps it. */
export interface ListState {
    search: string;
    page: number;
    perpage: number;
}

/** One page of a list, as the web services answer it. */
export interface ListAnswer<Row> {
    total: number;
    counts?: Record<string, number>;
    rows: Row[];
}

/** A category, a course or an activity that changes a navigation. */
export interface ExceptionRow {
    contextid: number;
    name: string;
    path: string;
    icon: string;
    component: string;
    url: string;
    navigations: {name: string; changes: string[]; url: string}[];
}

/** A kind of activity. */
export interface KindRow {
    key: string;
    name: string;
    component: string;
    url: string;
    usage: string;
    itemslabel: string;
    changes: {label: string}[];
    exceptions: number;
    lastchange: string;
    off: boolean;
}

/** A field of a node, before and after a change. */
export interface FieldChange {
    field: string;
    before: string;
    after: string;
}

/** An entry of the activity log. */
export interface ActivityRow {
    id: number;
    time: string;
    actionlabel: string;
    tone: string;
    nodekey: string;
    editurl: string;
    user: string;
    userurl: string;
    ip: string;
    changedfields: string;
    changes: FieldChange[];
}

/** A node of a navigation. */
export interface NodeRow {
    id: number;
    nodekey: string;
    parentkey: string;
    title: string;
    native: boolean;
    url: string;
    /** The icon, drawn by the server. */
    icon: string;
    withicons: boolean;
    depth: number;
    haschildren: boolean;
    virtual: boolean;
    scopenote: string;
    exception: boolean;
    visibility: number;
    visibilitylabel: string;
    visibilitydetail: string;
    tone: string;
    flags: {label: string; detail: string}[];
    blockable: boolean;
    canhide: boolean;
    canshow: boolean;
    canedit: boolean;
    candelete: boolean;
}

/** A level of the tree of a navigation. */
export interface Level {
    key: string;
    title: string;
}

/** One page of the nodes of a navigation. */
export interface NodesAnswer extends ListAnswer<NodeRow> {
    reorderable: boolean;
    ownorder: boolean;
    path: Level[];
}

/** The navigation and the context an action works on, 0 being the whole site. */
export interface Scope {
    menu: string;
    contextid: number;
}
