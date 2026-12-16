import{createContext as s,useContext as c}from"react";/**
 * The texts of a screen. The server sends them with the screen, so nothing is drawn without its words.
 *
 * @module     local_extendednav/text
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const p=r=>(n,t)=>{const e=r[n]??"";return t===void 0?e:typeof t=="object"?Object.entries(t).reduce((o,[i,x])=>o.split(`{$a->${i}}`).join(String(x)),e):e.split("{$a}").join(String(t))},T=s(p({})),d=()=>c(T);export{T as TextContext,p as createText,d as useText};
