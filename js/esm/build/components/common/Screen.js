import{Component as a,useEffect as n,useMemo as d}from"react";import{loadModule as l}from"../../moodle";import{createText as c,TextContext as s}from"../../text";import f from"./ErrorState";import{jsx as e}from"react/jsx-runtime";/**
 * What every screen of the plugin is inside: its texts, and a message in its place if drawing it fails.
 *
 * @module     local_extendednav/components/common/Screen
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */function m(){return e("div",{className:"len",children:e("div",{className:"card",children:e(f,{onRetry:()=>window.location.reload()})})})}class p extends a{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}render(){return this.state.failed?e(m,{}):this.props.children}}function u({strings:t,children:r}){const o=d(()=>c(t),[t]);return n(()=>{l("local_extendednav/local/tips").then(i=>i.init())},[]),e(s,{value:o,children:e(p,{children:r})})}export{u as default};
