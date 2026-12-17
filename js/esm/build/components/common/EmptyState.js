import{useText as c}from"../../text";import s from"./Icon";import{jsx as t,jsxs as i}from"react/jsx-runtime";/**
 * What takes the place of the rows of a list that has none: the first time, or after a search or a filter.
 *
 * @module     local_extendednav/components/common/EmptyState
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */function o({icon:a,title:e,text:r,children:n}){return i("div",{className:"d-flex flex-column align-items-center gap-2 px-4 py-5 text-center",children:[t("span",{className:"icon-box",children:t(s,{name:a})}),t("p",{className:"fw-bold mb-0",children:e}),t("p",{className:"text-muted mb-0",children:r}),n]})}function m({onClear:a}){const e=c();return t(o,{icon:"a/search",title:e("empty_search_title"),text:e("empty_search_text"),children:t("button",{type:"button",className:"btn btn-outline-secondary","data-action":"clearfilters",onClick:r=>{r.currentTarget.closest(".card")?.querySelector('[data-region="search"]')?.focus(),a()},children:e("clear_filters")})})}export{m as NoResults,o as default};
