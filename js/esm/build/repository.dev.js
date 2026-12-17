var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * Every web service the screens call.
 *
 * @module     local_extendednav/repository
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { fetchOne } from "@moodle/lms/core/ajax";
const call = /* @__PURE__ */ __name((name, args = {}) => fetchOne({ methodname: `local_extendednav_${name}`, args: { ...args } }), "call");
const searching = /* @__PURE__ */ __name((args) => ({ ...args, search: args.search.split("<").join("") }), "searching");
const getNodes = /* @__PURE__ */ __name((args) => call("get_nodes", searching(args)), "getNodes");
const getActivity = /* @__PURE__ */ __name((args) => call("get_activity", searching(args)), "getActivity");
const getExceptions = /* @__PURE__ */ __name((args) => call("get_exceptions", searching(args)), "getExceptions");
const getKinds = /* @__PURE__ */ __name((args) => call("get_kinds", searching(args)), "getKinds");
const setVisibility = /* @__PURE__ */ __name((scope, change) => call("set_visibility", { ...scope, ...change }), "setVisibility");
const deleteNodes = /* @__PURE__ */ __name((scope, nodekeys) => call("delete_nodes", { ...scope, nodekeys }), "deleteNodes");
const moveNode = /* @__PURE__ */ __name((scope, nodekey, direction) => call("move_node", { ...scope, nodekey, direction }), "moveNode");
const placeNodes = /* @__PURE__ */ __name((scope, nodekeys, beforekey, afterkey) => call("place_node", { ...scope, nodekeys, beforekey, afterkey }), "placeNodes");
const resetOrder = /* @__PURE__ */ __name((scope) => call("reset_order", scope), "resetOrder");
const discoverNodes = /* @__PURE__ */ __name((menu) => call("discover_nodes", { menu }), "discoverNodes");
const setEnabled = /* @__PURE__ */ __name((menu, value) => call("set_enabled", { menu, value }), "setEnabled");
const countBlocking = /* @__PURE__ */ __name(async (menu) => {
  const { navigations } = await call("get_navigations", {});
  return navigations.find(({ key }) => key === menu)?.blocking ?? 0;
}, "countBlocking");
const setPluginEnabled = /* @__PURE__ */ __name((value) => call("set_plugin_enabled", { value }), "setPluginEnabled");
export {
  countBlocking,
  deleteNodes,
  discoverNodes,
  getActivity,
  getExceptions,
  getKinds,
  getNodes,
  moveNode,
  placeNodes,
  resetOrder,
  setEnabled,
  setPluginEnabled,
  setVisibility
};
//# sourceMappingURL=repository.dev.js.map
