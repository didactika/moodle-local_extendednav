import{useText as i}from"../../text";import a from"./Icon";import{jsx as t,jsxs as o}from"react/jsx-runtime";/**
 * What takes the place of something that could not be loaded, with a way to try again.
 *
 * @module     local_extendednav/components/common/ErrorState
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */function l({message:e,onRetry:r}){const n=i();return o("div",{className:"d-flex flex-column align-items-center gap-2 px-4 py-5 text-center",role:"alert",children:[t("span",{className:"icon-box text-danger",children:t(a,{name:"i/warning"})}),t("p",{className:"fw-bold mb-0",children:n("error_loading_title")}),e&&t("p",{className:"text-muted mb-0",children:e}),o("button",{type:"button",className:"btn btn-outline-secondary","data-action":"retry",onClick:r,children:[t(a,{name:"i/reload"})," ",n("try_again")]})]})}export{l as default};
