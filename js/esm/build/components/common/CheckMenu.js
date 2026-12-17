import{useId as o}from"react";import{splitValues as m,toggleValue as d}from"../../lib/values";import p from"./Menu";import{jsx as n,jsxs as v}from"react/jsx-runtime";/**
 * A menu of checkboxes that filters a list: its button says what it filters, the one value chosen or how many are.
 *
 * @module     local_extendednav/components/common/CheckMenu
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const h=(t,l,a)=>a.length>1?`${t}: ${a.length}`:l.find(r=>r.value===a[0])?.label??t;function b({name:t,label:l,options:a,value:r,onChange:u}){const c=o(),s=m(r),i=a.map(e=>e.value);return n(p,{name:t,label:l,button:n("span",{"data-region":"menu-label",children:h(l,a,s)}),active:s.length>0,onClear:()=>u(""),children:()=>a.map(e=>v("label",{className:"dropdown-item",htmlFor:`${c}-${e.value}`,children:[n("input",{type:"checkbox",className:"form-check-input",id:`${c}-${e.value}`,"data-option":e.value,checked:s.includes(e.value),onChange:g=>u(d(r,e.value,g.target.checked,i))}),n("span",{children:e.label}),n("span",{className:"badge text-bg-secondary ms-auto",children:e.count})]},e.value))})}export{b as default};
