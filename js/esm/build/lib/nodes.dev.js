var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * What the list of nodes works out from its rows: which of them an action reaches and which move together.
 *
 * @module     local_extendednav/lib/nodes
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
const ACTIONS = {
  // Moodle names its eyes by what they do: t/hide is the open eye, t/show the crossed one.
  show: { allowed: "canshow", icon: "t/hide", tone: "primary" },
  hide: { allowed: "canhide", icon: "t/show", tone: "secondary" },
  "delete": { allowed: "candelete", icon: "t/delete", tone: "danger" }
};
const movingWith = /* @__PURE__ */ __name((rows, selected, key) => {
  const dragged = rows.find((row) => row.nodekey === key);
  if (!dragged || !selected.includes(key)) {
    return [key];
  }
  return rows.filter((row) => selected.includes(row.nodekey) && row.parentkey === dragged.parentkey).map((row) => row.nodekey);
}, "movingWith");
const canDrop = /* @__PURE__ */ __name((rows, moving, target) => {
  const dragged = rows.find((row) => row.nodekey === moving[0]);
  return dragged !== void 0 && !target.virtual && !moving.includes(target.nodekey) && target.parentkey === dragged.parentkey;
}, "canDrop");
const withParams = /* @__PURE__ */ __name((address, params) => {
  const url = new URL(address);
  Object.entries(params).forEach(([name, value]) => url.searchParams.set(name, String(value)));
  return url.toString();
}, "withParams");
export {
  ACTIONS,
  canDrop,
  movingWith,
  withParams
};
//# sourceMappingURL=nodes.dev.js.map
