import{Component as a,useMemo as n}from"react";import{createText as d,TextContext as i}from"../../text";import l from"./ErrorState";import{jsx as e}from"react/jsx-runtime";/**
 * What every screen of the plugin is inside: its texts, and a message in its place if drawing it fails.
 *
 * @module     local_extendednav/components/common/Screen
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */function c(){return e("div",{className:"len",children:e("div",{className:"card",children:e(l,{onRetry:()=>window.location.reload()})})})}class s extends a{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}render(){return this.state.failed?e(c,{}):this.props.children}}function f({strings:r,children:t}){const o=n(()=>d(r),[r]);return e(i,{value:o,children:e(s,{children:t})})}export{f as default};
