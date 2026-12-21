/**
 * The values a menu of checkboxes filters by, kept in the state of the list as one text.
 *
 * @module     local_extendednav/lib/values
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const l=e=>e.split(",").filter(Boolean),o=(e,s,n,r)=>{const t=new Set(l(e));return n?t.add(s):t.delete(s),r.filter(i=>t.has(i)).join(",")};export{l as splitValues,o as toggleValue};
