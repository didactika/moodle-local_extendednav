import{PAGE_SIZES as c}from"./paging";/**
 * The state of a list in the address of the page, so a link or a reload comes back to the same list.
 *
 * @module     local_extendednav/lib/address
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const p=(n,s)=>{const a=new URLSearchParams(n),r=Object.entries(s).map(([e,S])=>{const o=a.get(e);return o===null?[e,S]:[e,typeof S=="number"?Math.max(0,Math.trunc(Number(o))||0):o]}),t=Object.fromEntries(r);return c.includes(t.perpage)?t:{...t,perpage:s.perpage}},m=(n,s,a)=>{const r=new URL(n);return Object.entries(s).forEach(([t,e])=>{e===a[t]||e===""?r.searchParams.delete(t):r.searchParams.set(t,String(e))}),r.toString()};export{p as readState,m as writeState};
