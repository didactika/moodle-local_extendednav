var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * The foot of a list: the rows per page, the rows shown and the arrows to the pages beside this one.
 *
 * @module     local_extendednav/components/common/Pager
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useId } from "react";
import { offeredSizes, pageRange, shownSize } from "../../lib/paging";
import { useText } from "../../text";
import Icon from "./Icon";
function Pager({ page, perpage, total, onChange }) {
  const text = useText();
  const id = useId();
  const { from, to, lastpage } = pageRange(page, perpage, total);
  const arrow = /* @__PURE__ */ __name((name, label, icon, target, disabled) => /* @__PURE__ */ jsxDEV(
    "button",
    {
      type: "button",
      className: "btn btn-outline-secondary btn-sm btn-icon",
      "data-action": name,
      title: text(label),
      "aria-label": text(label),
      disabled,
      onClick: () => onChange({ page: target }),
      children: /* @__PURE__ */ jsxDEV(Icon, { name: icon }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/components/common/Pager.tsx",
        lineNumber: 54,
        columnNumber: 6
      }, this)
    },
    void 0,
    false,
    {
      fileName: "public/local/extendednav/js/esm/src/components/common/Pager.tsx",
      lineNumber: 46,
      columnNumber: 101
    },
    this
  ), "arrow");
  return /* @__PURE__ */ jsxDEV("div", { className: "px-3 py-2 border-top", "data-region": "foot", hidden: total === 0, children: /* @__PURE__ */ jsxDEV("div", { className: "d-flex flex-wrap align-items-center justify-content-between gap-3 small text-muted", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "d-none d-sm-flex align-items-center gap-2", children: [
      /* @__PURE__ */ jsxDEV("label", { htmlFor: id, className: "mb-0", children: text("rows_per_page") }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/components/common/Pager.tsx",
        lineNumber: 58,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV(
        "select",
        {
          className: "form-select form-select-sm",
          id,
          "data-region": "perpage",
          value: shownSize(perpage, total),
          onChange: (event) => onChange({ page: 0, perpage: Number(event.target.value) }),
          children: offeredSizes(total).map((size) => /* @__PURE__ */ jsxDEV("option", { value: size, children: size || text("moodle:all") }, size, false, {
            fileName: "public/local/extendednav/js/esm/src/components/common/Pager.tsx",
            lineNumber: 66,
            columnNumber: 56
          }, this))
        },
        void 0,
        false,
        {
          fileName: "public/local/extendednav/js/esm/src/components/common/Pager.tsx",
          lineNumber: 59,
          columnNumber: 17
        },
        this
      )
    ] }, void 0, true, {
      fileName: "public/local/extendednav/js/esm/src/components/common/Pager.tsx",
      lineNumber: 57,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "d-flex flex-wrap align-items-center gap-3 ms-auto", children: [
      /* @__PURE__ */ jsxDEV("span", { className: "text-body text-nowrap", role: "status", "data-region": "range", children: text("pager_range", { from, to, total }) }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/components/common/Pager.tsx",
        lineNumber: 70,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "d-flex gap-1", children: [
        arrow("first", "moodle:firstpage", "t/angles-left", 0, page <= 0),
        arrow("prev", "previous_page", "i/previous", page - 1, page <= 0),
        arrow("next", "next_page", "i/next", page + 1, page >= lastpage),
        arrow("last", "moodle:lastpage", "t/angles-right", lastpage, page >= lastpage)
      ] }, void 0, true, {
        fileName: "public/local/extendednav/js/esm/src/components/common/Pager.tsx",
        lineNumber: 73,
        columnNumber: 17
      }, this)
    ] }, void 0, true, {
      fileName: "public/local/extendednav/js/esm/src/components/common/Pager.tsx",
      lineNumber: 69,
      columnNumber: 13
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/extendednav/js/esm/src/components/common/Pager.tsx",
    lineNumber: 56,
    columnNumber: 9
  }, this) }, void 0, false, {
    fileName: "public/local/extendednav/js/esm/src/components/common/Pager.tsx",
    lineNumber: 55,
    columnNumber: 12
  }, this);
}
__name(Pager, "Pager");
export {
  Pager as default
};
//# sourceMappingURL=Pager.dev.js.map
