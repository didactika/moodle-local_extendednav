var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * The values a menu of checkboxes filters by, kept in the state of the list as one text.
 *
 * @module     local_extendednav/lib/values
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
const splitValues = /* @__PURE__ */ __name((value) => value.split(",").filter(Boolean), "splitValues");
const toggleValue = /* @__PURE__ */ __name((value, option, on, order) => {
  const chosen = new Set(splitValues(value));
  if (on) {
    chosen.add(option);
  } else {
    chosen.delete(option);
  }
  return order.filter((item) => chosen.has(item)).join(",");
}, "toggleValue");
export {
  splitValues,
  toggleValue
};
//# sourceMappingURL=values.dev.js.map
