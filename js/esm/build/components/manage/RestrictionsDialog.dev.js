var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * The dialog that explains who sees a node: each badge of its visibility with its restriction in a sentence.
 *
 * @module     local_extendednav/components/manage/RestrictionsDialog
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { Fragment } from "react";
import { useText } from "../../text";
import Dialog from "../common/Dialog";
function RestrictionsDialog({ row, editurl, trigger, onClose }) {
  const text = useText();
  const items = [
    { label: row.visibilitylabel, tone: row.tone, detail: row.visibilitydetail },
    ...row.flags.map((flag) => ({ ...flag, tone: "light" }))
  ];
  return /* @__PURE__ */ jsxDEV(
    Dialog,
    {
      title: text("restrictions_title", row.title),
      trigger,
      onClose,
      footer: /* @__PURE__ */ jsxDEV("a", { className: "btn btn-primary", href: editurl, children: text("edit_node") }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/components/manage/RestrictionsDialog.tsx",
        lineNumber: 52,
        columnNumber: 17
      }, this),
      children: /* @__PURE__ */ jsxDEV("dl", { className: "row mb-0", "data-region": "restrictions", children: items.map(({ label, tone, detail }) => /* @__PURE__ */ jsxDEV(Fragment, { children: [
        /* @__PURE__ */ jsxDEV("dt", { className: "col-sm-4 px-0 py-2 mb-0 border-bottom", children: /* @__PURE__ */ jsxDEV("span", { className: `badge rounded-pill text-bg-${tone}`, children: label }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/manage/RestrictionsDialog.tsx",
          lineNumber: 57,
          columnNumber: 21
        }, this) }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/manage/RestrictionsDialog.tsx",
          lineNumber: 56,
          columnNumber: 17
        }, this),
        /* @__PURE__ */ jsxDEV("dd", { className: "col-sm-8 px-0 py-2 mb-0 border-bottom", children: detail }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/manage/RestrictionsDialog.tsx",
          lineNumber: 59,
          columnNumber: 17
        }, this)
      ] }, label, true, {
        fileName: "public/local/extendednav/js/esm/src/components/manage/RestrictionsDialog.tsx",
        lineNumber: 55,
        columnNumber: 51
      }, this)) }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/components/manage/RestrictionsDialog.tsx",
        lineNumber: 54,
        columnNumber: 9
      }, this)
    },
    void 0,
    false,
    {
      fileName: "public/local/extendednav/js/esm/src/components/manage/RestrictionsDialog.tsx",
      lineNumber: 48,
      columnNumber: 12
    },
    this
  );
}
__name(RestrictionsDialog, "RestrictionsDialog");
export {
  RestrictionsDialog as default
};
//# sourceMappingURL=RestrictionsDialog.dev.js.map
