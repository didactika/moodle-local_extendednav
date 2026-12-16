import{fetchOne as o}from"@moodle/lms/core/ajax";/**
 * Every web service the screens call.
 *
 * @module     local_extendednav/repository
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const n=(e,t={})=>o({methodname:`local_extendednav_${e}`,args:{...t}}),s=e=>({...e,search:e.search.split("<").join("")}),p=e=>n("get_nodes",s(e)),g=e=>n("get_activity",s(e)),a=e=>n("get_exceptions",s(e)),d=e=>n("get_kinds",s(e)),m=(e,t)=>n("set_visibility",{...e,...t}),u=(e,t)=>n("delete_nodes",{...e,nodekeys:t}),b=(e,t,r)=>n("move_node",{...e,nodekey:t,direction:r}),x=(e,t,r,i)=>n("place_node",{...e,nodekeys:t,beforekey:r,afterkey:i}),l=e=>n("reset_order",e),y=e=>n("discover_nodes",{menu:e}),w=(e,t)=>n("set_enabled",{menu:e,value:t}),v=e=>n("set_plugin_enabled",{value:e});export{u as deleteNodes,y as discoverNodes,g as getActivity,a as getExceptions,d as getKinds,p as getNodes,b as moveNode,x as placeNodes,l as resetOrder,w as setEnabled,v as setPluginEnabled,m as setVisibility};
