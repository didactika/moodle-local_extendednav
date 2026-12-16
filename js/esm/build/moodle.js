import{requireAsync as s}from"@moodle/lms/core/amd";/**
 * What the screens take from the AMD modules of Moodle: its toasts and its dialogs.
 *
 * @module     local_extendednav/moodle
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const o=async t=>{const e=await s(t);return"default"in e?e.default:e},i=async(t,e="success")=>{await(await o("core/toast")).add(t,{type:e,closeButton:!0})},u=t=>t!==null&&typeof t=="object"&&"message"in t&&t.message?String(t.message):String(t);export{u as describeError,o as loadModule,i as toast};
