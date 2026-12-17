var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * The bar that floats over the page while some nodes are selected, with the actions that at least one of them allows.
 *
 * @module     local_extendednav/components/manage/SelectionBar
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { ACTIONS } from "../../lib/nodes";
import { useText } from "../../text";
import Icon from "../common/Icon";
const OFFERED = ["show", "hide", "delete"];
function SelectionBar({ rows, labels, onAction, onClear }) {
  const text = useText();
  return /* @__PURE__ */ jsxDEV("div", { className: "card", "data-region": "floatbar", role: "region", "aria-label": text("selection"), hidden: rows.length === 0, children: /* @__PURE__ */ jsxDEV("div", { className: "d-flex flex-wrap align-items-center gap-3 px-3 py-2", children: [
    /* @__PURE__ */ jsxDEV("span", { className: "fw-bold", role: "status", "data-region": "selectedcount", children: rows.length > 0 && text("selected_count", rows.length) }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/components/manage/SelectionBar.tsx",
      lineNumber: 51,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "d-flex flex-wrap gap-2 ms-auto", children: OFFERED.filter((name) => rows.some((row) => row[ACTIONS[name].allowed])).map((name) => /* @__PURE__ */ jsxDEV(
      "button",
      {
        type: "button",
        className: `btn btn-outline-${ACTIONS[name].tone} btn-sm`,
        "data-action": `bulk${name}`,
        onClick: (event) => onAction(name, event.currentTarget),
        children: [
          /* @__PURE__ */ jsxDEV(Icon, { name: ACTIONS[name].icon }, void 0, false, {
            fileName: "public/local/extendednav/js/esm/src/components/manage/SelectionBar.tsx",
            lineNumber: 61,
            columnNumber: 18
          }, this),
          " ",
          labels[name]
        ]
      },
      name,
      true,
      {
        fileName: "public/local/extendednav/js/esm/src/components/manage/SelectionBar.tsx",
        lineNumber: 55,
        columnNumber: 105
      },
      this
    )) }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/components/manage/SelectionBar.tsx",
      lineNumber: 54,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ jsxDEV(
      "button",
      {
        type: "button",
        className: "btn btn-link btn-icon btn-sm",
        "data-action": "clearselection",
        title: text("moodle:clear"),
        "aria-label": text("moodle:clear"),
        onClick: onClear,
        children: /* @__PURE__ */ jsxDEV(Icon, { name: "e/cancel" }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/manage/SelectionBar.tsx",
          lineNumber: 70,
          columnNumber: 14
        }, this)
      },
      void 0,
      false,
      {
        fileName: "public/local/extendednav/js/esm/src/components/manage/SelectionBar.tsx",
        lineNumber: 63,
        columnNumber: 13
      },
      this
    )
  ] }, void 0, true, {
    fileName: "public/local/extendednav/js/esm/src/components/manage/SelectionBar.tsx",
    lineNumber: 50,
    columnNumber: 9
  }, this) }, void 0, false, {
    fileName: "public/local/extendednav/js/esm/src/components/manage/SelectionBar.tsx",
    lineNumber: 49,
    columnNumber: 12
  }, this);
}
__name(SelectionBar, "SelectionBar");
export {
  SelectionBar as default
};
//# sourceMappingURL=SelectionBar.dev.js.map
