import{fetchOne as o}from"@moodle/lms/core/ajax";/**
 * Every web service the screens call.
 *
 * @module     local_extendednav/repository
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const t=(e,n={})=>o({methodname:`local_extendednav_${e}`,args:{...n}}),s=e=>({...e,search:e.search.split("<").join("")}),g=e=>t("get_nodes",s(e)),p=e=>t("get_activity",s(e)),a=e=>t("get_exceptions",s(e)),d=e=>t("get_kinds",s(e)),m=(e,n)=>t("set_visibility",{...e,...n}),u=(e,n)=>t("delete_nodes",{...e,nodekeys:n}),b=(e,n,i)=>t("move_node",{...e,nodekey:n,direction:i}),l=(e,n,i,r)=>t("place_node",{...e,nodekeys:n,beforekey:i,afterkey:r}),x=e=>t("reset_order",e),y=e=>t("discover_nodes",{menu:e}),w=(e,n)=>t("set_enabled",{menu:e,value:n}),v=async e=>{const{navigations:n}=await t("get_navigations",{});return n.find(({key:i})=>i===e)?.blocking??0},_=e=>t("set_plugin_enabled",{value:e});export{v as countBlocking,u as deleteNodes,y as discoverNodes,p as getActivity,a as getExceptions,d as getKinds,g as getNodes,b as moveNode,l as placeNodes,x as resetOrder,w as setEnabled,_ as setPluginEnabled,m as setVisibility};
