var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * The breadcrumb of a navigation listed as folders, from its top to the level open.
 *
 * @module     local_extendednav/components/manage/LevelPath
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useText } from "../../text";
function LevelPath({ top, path, onOpen }) {
  const text = useText();
  const levels = [{ key: "", title: top }, ...path];
  return /* @__PURE__ */ jsxDEV("nav", { className: "px-3 py-2 border-bottom", "data-region": "path", tabIndex: -1, "aria-label": text("tree_path"), children: /* @__PURE__ */ jsxDEV("ol", { className: "breadcrumb mb-0", children: levels.map(({ key, title }, index) => index === levels.length - 1 ? /* @__PURE__ */ jsxDEV("li", { className: "breadcrumb-item active", "aria-current": "page", children: title }, key, false, {
    fileName: "public/local/extendednav/js/esm/src/components/manage/LevelPath.tsx",
    lineNumber: 39,
    columnNumber: 19
  }, this) : /* @__PURE__ */ jsxDEV("li", { className: "breadcrumb-item", children: /* @__PURE__ */ jsxDEV(
    "button",
    {
      type: "button",
      className: "btn btn-link p-0 align-baseline",
      "data-action": "openlevel",
      "data-key": key,
      onClick: () => onOpen(key),
      children: title
    },
    void 0,
    false,
    {
      fileName: "public/local/extendednav/js/esm/src/components/manage/LevelPath.tsx",
      lineNumber: 41,
      columnNumber: 21
    },
    this
  ) }, key, false, {
    fileName: "public/local/extendednav/js/esm/src/components/manage/LevelPath.tsx",
    lineNumber: 40,
    columnNumber: 19
  }, this)) }, void 0, false, {
    fileName: "public/local/extendednav/js/esm/src/components/manage/LevelPath.tsx",
    lineNumber: 37,
    columnNumber: 9
  }, this) }, void 0, false, {
    fileName: "public/local/extendednav/js/esm/src/components/manage/LevelPath.tsx",
    lineNumber: 36,
    columnNumber: 12
  }, this);
}
__name(LevelPath, "LevelPath");
export {
  LevelPath as default
};
//# sourceMappingURL=LevelPath.dev.js.map
