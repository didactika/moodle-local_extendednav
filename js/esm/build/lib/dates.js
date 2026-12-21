/**
 * The periods a list is filtered by, as a date field writes the days: year-month-day.
 *
 * @module     local_extendednav/lib/dates
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const s=["today","week","month","last30"],a=r=>[r.getFullYear(),String(r.getMonth()+1).padStart(2,"0"),String(r.getDate()).padStart(2,"0")].join("-"),d=(r,t=new Date)=>{const e=n=>new Date(t.getFullYear(),t.getMonth(),t.getDate()-n),o={today:t,week:e(6),month:new Date(t.getFullYear(),t.getMonth(),1),last30:e(29)}[r];return{datefrom:a(o),dateto:a(t)}},i=({datefrom:r,dateto:t},e=new Date)=>s.find(o=>{const n=d(o,e);return n.datefrom===r&&n.dateto===t}),f=(r,t)=>{const e={...r,...t};if(e.datefrom===""||e.dateto===""||e.datefrom<=e.dateto)return e;const o=t.datefrom??t.dateto??"";return{datefrom:o,dateto:o}};export{s as PRESETS,f as changeDay,i as findPreset,d as presetPeriod};
