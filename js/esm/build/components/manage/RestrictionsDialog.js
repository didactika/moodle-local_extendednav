import{Fragment as d}from"react";import{useText as p}from"../../text";import g from"../common/Dialog";import{jsx as t,jsxs as b}from"react/jsx-runtime";/**
 * The dialog that explains who sees a node: each badge of its visibility with its restriction in a sentence.
 *
 * @module     local_extendednav/components/manage/RestrictionsDialog
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */function c({row:e,editurl:s,trigger:r,onClose:a}){const i=p(),l=[{label:e.visibilitylabel,tone:e.tone,detail:e.visibilitydetail},...e.flags.map(o=>({...o,tone:"light"}))];return t(g,{title:i("restrictions_title",e.title),trigger:r,onClose:a,footer:t("a",{className:"btn btn-primary",href:s,children:i("edit_node")}),children:t("dl",{className:"row mb-0","data-region":"restrictions",children:l.map(({label:o,tone:m,detail:n})=>b(d,{children:[t("dt",{className:"col-sm-4 px-0 py-2 mb-0 border-bottom",children:t("span",{className:`badge rounded-pill text-bg-${m}`,children:o})}),t("dd",{className:"col-sm-8 px-0 py-2 mb-0 border-bottom",children:n})]},o))})})}export{c as default};
