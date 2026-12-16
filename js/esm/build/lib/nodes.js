/**
 * What the list of nodes works out from its rows: which of them an action reaches and which move together.
 *
 * @module     local_extendednav/lib/nodes
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const d={show:{allowed:"canshow",icon:"t/hide",tone:"primary"},hide:{allowed:"canhide",icon:"t/show",tone:"secondary"},delete:{allowed:"candelete",icon:"t/delete",tone:"danger"}},i=(r,t,e)=>{const o=r.find(n=>n.nodekey===e);return!o||!t.includes(e)?[e]:r.filter(n=>t.includes(n.nodekey)&&n.parentkey===o.parentkey).map(n=>n.nodekey)},a=(r,t,e)=>{const o=r.find(n=>n.nodekey===t[0]);return o!==void 0&&!e.virtual&&!t.includes(e.nodekey)&&e.parentkey===o.parentkey},c=(r,t)=>{const e=new URL(r);return Object.entries(t).forEach(([o,n])=>e.searchParams.set(o,String(n))),e.toString()};export{d as ACTIONS,a as canDrop,i as movingWith,c as withParams};
