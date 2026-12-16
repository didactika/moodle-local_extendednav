import{useId as m,useRef as u}from"react";import{useText as f}from"../../text";import i from"./Icon";import{jsx as e,jsxs as p}from"react/jsx-runtime";/**
 * The search of a list, with the magnifier inside the field and a button that empties it.
 *
 * @module     local_extendednav/components/common/SearchBox
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */function d({label:t,value:o,onType:r,onSubmit:s}){const n=f(),l=m(),c=u(null);return p("form",{className:"position-relative d-flex align-items-center",role:"search","data-region":"searchform","aria-label":t,onSubmit:a=>{a.preventDefault(),s()},children:[e(i,{name:"a/search"}),e("label",{className:"visually-hidden",htmlFor:l,children:t}),e("input",{ref:c,className:"form-control",type:"search",id:l,"data-region":"search",placeholder:t,autoComplete:"off",value:o,onChange:a=>r(a.target.value)}),o!==""&&e("button",{type:"button",className:"btn btn-link btn-icon btn-sm","data-action":"clear-search",title:n("moodle:clear"),"aria-label":n("moodle:clear"),onClick:()=>{r(""),c.current?.focus()},children:e(i,{name:"e/cancel"})})]})}export{d as default};
