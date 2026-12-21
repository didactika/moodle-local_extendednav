/**
 * The pages of a list.
 *
 * @module     local_extendednav/lib/paging
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const s=[12,24,48,96,0],u=12,b=(n,e,r)=>{const t=e>0?e:Math.max(r,1),m=Math.max(0,Math.ceil(r/t)-1),o=Math.min(n,m)*t;return{from:r?o+1:0,to:Math.min(r,o+t),lastpage:m}},c=n=>s.filter(e=>e===0||e<n),a=(n,e)=>n>0&&n<e?n:0;export{u as DEFAULT_PAGE_SIZE,s as PAGE_SIZES,c as offeredSizes,b as pageRange,a as shownSize};
