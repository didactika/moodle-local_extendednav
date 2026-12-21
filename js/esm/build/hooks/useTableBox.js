import{useCallback as b,useEffect as m,useLayoutEffect as d,useRef as u}from"react";/**
 * The box of the table of a list: it takes the height the window leaves it, its columns stay still whatever the table holds, and
 * another view of the list starts at its first row.
 *
 * @module     local_extendednav/hooks/useTableBox
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const h=288,w=24,y=i=>{const r=i.closest(".card");if(!r||i.hidden)return;const{top:t,bottom:o}=i.getBoundingClientRect(),s=Math.max(0,r.getBoundingClientRect().bottom-o);r.style.setProperty("--dd-table-h",`${Math.max(h,window.innerHeight-(t+window.scrollY)-s-w)}px`),r.style.setProperty("--dd-foot-h",`${s}px`)},v=(i,r)=>{const t=u(null),o=u(null),s=b(()=>{const e=t.current,n=e?.querySelector("table");if(!e||!n||e.hidden||o.current!==null&&Math.abs(o.current-e.clientWidth)<=1)return;const c=Array.from(n.tHead?.rows[0]?.cells??[]);n.style.tableLayout="",c.forEach(l=>{l.style.width=""});const a=c.map(l=>l.getBoundingClientRect().width);c.forEach((l,f)=>{l.style.width=`${a[f]}px`}),n.style.tableLayout="fixed",o.current=e.clientWidth},[]);return d(()=>{i&&s()}),d(()=>{t.current&&(t.current.scrollTop=0)},[r]),m(()=>{const e=()=>{t.current&&(y(t.current),o.current!==null&&s())};e();const n=new ResizeObserver(e);n.observe(document.body);const c=t.current?.closest(".card");return c&&n.observe(c),window.addEventListener("resize",e),()=>{n.disconnect(),window.removeEventListener("resize",e)}},[s]),t};export{v as useTableBox};
