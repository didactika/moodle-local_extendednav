var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * The pages of a list.
 *
 * @module     local_extendednav/lib/paging
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
const PAGE_SIZES = [12, 24, 48, 96, 0];
const DEFAULT_PAGE_SIZE = 12;
const pageRange = /* @__PURE__ */ __name((page, perpage, total) => {
  const size = perpage > 0 ? perpage : Math.max(total, 1);
  const lastpage = Math.max(0, Math.ceil(total / size) - 1);
  const start = Math.min(page, lastpage) * size;
  return { from: total ? start + 1 : 0, to: Math.min(total, start + size), lastpage };
}, "pageRange");
const offeredSizes = /* @__PURE__ */ __name((total) => PAGE_SIZES.filter((size) => size === 0 || size < total), "offeredSizes");
const shownSize = /* @__PURE__ */ __name((perpage, total) => perpage > 0 && perpage < total ? perpage : 0, "shownSize");
export {
  DEFAULT_PAGE_SIZE,
  PAGE_SIZES,
  offeredSizes,
  pageRange,
  shownSize
};
//# sourceMappingURL=paging.dev.js.map
