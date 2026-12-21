var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * What takes the place of the rows of a list that has none: the first time, or after a search or a filter.
 *
 * @module     local_extendednav/components/common/EmptyState
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useText } from "../../text";
import Icon from "./Icon";
function EmptyState({ icon, title, text, children }) {
  return /* @__PURE__ */ jsxDEV("div", { className: "d-flex flex-column align-items-center gap-2 px-4 py-5 text-center", children: [
    /* @__PURE__ */ jsxDEV("span", { className: "icon-box", children: /* @__PURE__ */ jsxDEV(Icon, { name: icon }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/components/common/EmptyState.tsx",
      lineNumber: 45,
      columnNumber: 36
    }, this) }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/components/common/EmptyState.tsx",
      lineNumber: 45,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("p", { className: "fw-bold mb-0", children: title }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/components/common/EmptyState.tsx",
      lineNumber: 46,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("p", { className: "text-muted mb-0", children: text }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/components/common/EmptyState.tsx",
      lineNumber: 47,
      columnNumber: 9
    }, this),
    children
  ] }, void 0, true, {
    fileName: "public/local/extendednav/js/esm/src/components/common/EmptyState.tsx",
    lineNumber: 44,
    columnNumber: 12
  }, this);
}
__name(EmptyState, "EmptyState");
function NoResults({ onClear }) {
  const text = useText();
  return /* @__PURE__ */ jsxDEV(EmptyState, { icon: "a/search", title: text("empty_search_title"), text: text("empty_search_text"), children: /* @__PURE__ */ jsxDEV(
    "button",
    {
      type: "button",
      className: "btn btn-outline-secondary",
      "data-action": "clearfilters",
      onClick: (event) => {
        event.currentTarget.closest(".card")?.querySelector('[data-region="search"]')?.focus();
        onClear();
      },
      children: text("clear_filters")
    },
    void 0,
    false,
    {
      fileName: "public/local/extendednav/js/esm/src/components/common/EmptyState.tsx",
      lineNumber: 61,
      columnNumber: 9
    },
    this
  ) }, void 0, false, {
    fileName: "public/local/extendednav/js/esm/src/components/common/EmptyState.tsx",
    lineNumber: 60,
    columnNumber: 12
  }, this);
}
__name(NoResults, "NoResults");
export {
  NoResults,
  EmptyState as default
};
//# sourceMappingURL=EmptyState.dev.js.map
