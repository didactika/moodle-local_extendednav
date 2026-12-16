import{useText as p}from"../../text";import{jsx as e}from"react/jsx-runtime";/**
 * The breadcrumb of a navigation listed as folders, from its top to the level open.
 *
 * @module     local_extendednav/components/manage/LevelPath
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */function s({top:n,path:o,onOpen:r}){const i=p(),a=[{key:"",title:n},...o];return e("nav",{className:"px-3 py-2 border-bottom","data-region":"path",tabIndex:-1,"aria-label":i("tree_path"),children:e("ol",{className:"breadcrumb mb-0",children:a.map(({key:t,title:l},b)=>b===a.length-1?e("li",{className:"breadcrumb-item active","aria-current":"page",children:l},t):e("li",{className:"breadcrumb-item",children:e("button",{type:"button",className:"btn btn-link p-0 align-baseline","data-action":"openlevel","data-key":t,onClick:()=>r(t),children:l})},t))})})}export{s as default};
