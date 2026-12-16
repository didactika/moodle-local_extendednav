import{imageUrl as l}from"@moodle/lms/core/url";import{useText as o}from"../../text";import{jsx as a}from"react/jsx-runtime";/**
 * An icon of Moodle, as the theme draws it.
 *
 * @module     local_extendednav/components/common/Icon
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const i=new Map,m=s=>{let t=i.get(s);if(!t){const r=new DOMParser().parseFromString(s,"text/html").body.firstElementChild;t={className:r?.getAttribute("class")??"icon",src:r?.getAttribute("src")??null},i.set(s,t)}return t};function g({name:s,component:t="core"}){const e=o()(`pix:${t}/${s}`),{className:n,src:c}=e?m(e):{className:"icon",src:l(s,t)};return c===null?a("i",{className:n,"aria-hidden":"true"}):a("img",{className:n,src:c,alt:"","aria-hidden":"true"})}export{g as default};
