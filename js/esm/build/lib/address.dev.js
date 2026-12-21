var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * The state of a list in the address of the page, so a link or a reload comes back to the same list.
 *
 * @module     local_extendednav/lib/address
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { PAGE_SIZES } from "./paging";
const readState = /* @__PURE__ */ __name((query, defaults) => {
  const params = new URLSearchParams(query);
  const entries = Object.entries(defaults).map(([key, initial]) => {
    const value = params.get(key);
    if (value === null) {
      return [key, initial];
    }
    return [key, typeof initial === "number" ? Math.max(0, Math.trunc(Number(value)) || 0) : value];
  });
  const state = Object.fromEntries(entries);
  return PAGE_SIZES.includes(state.perpage) ? state : { ...state, perpage: defaults.perpage };
}, "readState");
const writeState = /* @__PURE__ */ __name((address, state, defaults) => {
  const url = new URL(address);
  Object.entries(state).forEach(([key, value]) => {
    if (value === defaults[key] || value === "") {
      url.searchParams.delete(key);
    } else {
      url.searchParams.set(key, String(value));
    }
  });
  return url.toString();
}, "writeState");
export {
  readState,
  writeState
};
//# sourceMappingURL=address.dev.js.map
