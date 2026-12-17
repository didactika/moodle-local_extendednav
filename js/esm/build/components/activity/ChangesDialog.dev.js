var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * The dialog that gives each field of a change before and after it.
 *
 * @module     local_extendednav/components/activity/ChangesDialog
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useText } from "../../text";
import Dialog from "../common/Dialog";
function ChangesDialog({ row, trigger, onClose }) {
  const text = useText();
  return /* @__PURE__ */ jsxDEV(Dialog, { title: text("changes_title", row.nodekey), trigger, onClose, children: [
    /* @__PURE__ */ jsxDEV("p", { className: "text-muted small mb-2", children: [row.time, row.user].filter(Boolean).join(text("separator")) }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/components/activity/ChangesDialog.tsx",
      lineNumber: 43,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "table-responsive", children: /* @__PURE__ */ jsxDEV("table", { className: "table table-sm mb-0", children: [
      /* @__PURE__ */ jsxDEV("thead", { children: /* @__PURE__ */ jsxDEV("tr", { children: [
        /* @__PURE__ */ jsxDEV("th", { scope: "col", children: text("change_field") }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/activity/ChangesDialog.tsx",
          lineNumber: 48,
          columnNumber: 25
        }, this),
        /* @__PURE__ */ jsxDEV("th", { scope: "col", children: text("change_before") }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/activity/ChangesDialog.tsx",
          lineNumber: 49,
          columnNumber: 25
        }, this),
        /* @__PURE__ */ jsxDEV("th", { scope: "col", children: text("change_after") }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/activity/ChangesDialog.tsx",
          lineNumber: 50,
          columnNumber: 25
        }, this)
      ] }, void 0, true, {
        fileName: "public/local/extendednav/js/esm/src/components/activity/ChangesDialog.tsx",
        lineNumber: 47,
        columnNumber: 21
      }, this) }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/components/activity/ChangesDialog.tsx",
        lineNumber: 46,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV("tbody", { children: row.changes.map((change) => /* @__PURE__ */ jsxDEV("tr", { children: [
        /* @__PURE__ */ jsxDEV("th", { scope: "row", className: "fw-bold", children: change.field }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/activity/ChangesDialog.tsx",
          lineNumber: 55,
          columnNumber: 25
        }, this),
        /* @__PURE__ */ jsxDEV("td", { className: "text-break", children: change.before }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/activity/ChangesDialog.tsx",
          lineNumber: 56,
          columnNumber: 25
        }, this),
        /* @__PURE__ */ jsxDEV("td", { className: "text-break", children: change.after }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/activity/ChangesDialog.tsx",
          lineNumber: 57,
          columnNumber: 25
        }, this)
      ] }, change.field, true, {
        fileName: "public/local/extendednav/js/esm/src/components/activity/ChangesDialog.tsx",
        lineNumber: 54,
        columnNumber: 50
      }, this)) }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/components/activity/ChangesDialog.tsx",
        lineNumber: 53,
        columnNumber: 17
      }, this)
    ] }, void 0, true, {
      fileName: "public/local/extendednav/js/esm/src/components/activity/ChangesDialog.tsx",
      lineNumber: 45,
      columnNumber: 13
    }, this) }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/components/activity/ChangesDialog.tsx",
      lineNumber: 44,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/extendednav/js/esm/src/components/activity/ChangesDialog.tsx",
    lineNumber: 42,
    columnNumber: 12
  }, this);
}
__name(ChangesDialog, "ChangesDialog");
export {
  ChangesDialog as default
};
//# sourceMappingURL=ChangesDialog.dev.js.map
