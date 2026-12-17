import{useText as i}from"../../text";import c from"../common/Dialog";import{jsx as e,jsxs as l}from"react/jsx-runtime";/**
 * The dialog that gives each field of a change before and after it.
 *
 * @module     local_extendednav/components/activity/ChangesDialog
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */function m({row:o,trigger:s,onClose:r}){const t=i();return l(c,{title:t("changes_title",o.nodekey),trigger:s,onClose:r,children:[e("p",{className:"text-muted small mb-2",children:[o.time,o.user].filter(Boolean).join(t("separator"))}),e("div",{className:"table-responsive",children:l("table",{className:"table table-sm mb-0",children:[e("thead",{children:l("tr",{children:[e("th",{scope:"col",children:t("change_field")}),e("th",{scope:"col",children:t("change_before")}),e("th",{scope:"col",children:t("change_after")})]})}),e("tbody",{children:o.changes.map(a=>l("tr",{children:[e("th",{scope:"row",className:"fw-bold",children:a.field}),e("td",{className:"text-break",children:a.before}),e("td",{className:"text-break",children:a.after})]},a.field))})]})})]})}export{m as default};
