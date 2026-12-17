var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
 * The navigations of a page, to go from one to another: a column beside the list, or a select.
 *
 * @module     local_extendednav/components/common/Origins
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useId } from "react";
import { redirect } from "@moodle/lms/core/location";
import { useText } from "../../text";
import Icon from "./Icon";
const ITEM = "list-group-item list-group-item-action d-flex align-items-center gap-2";
function OriginSelect({ origins }) {
  const text = useText();
  const id = useId();
  return /* @__PURE__ */ jsxDEV(Fragment, { children: [
    /* @__PURE__ */ jsxDEV("label", { className: "visually-hidden", htmlFor: id, children: text("navigations") }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/components/common/Origins.tsx",
      lineNumber: 43,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV(
      "select",
      {
        className: "form-select",
        id,
        "data-region": "originselect",
        "data-searchable": true,
        "data-search-label": text("search_navigations"),
        "data-noresults": text("noresults"),
        defaultValue: origins.find((origin) => origin.active)?.url,
        onChange: (event) => redirect(event.target.value),
        children: origins.map((origin) => /* @__PURE__ */ jsxDEV("option", { value: origin.url, children: origin.short }, origin.key, false, {
          fileName: "public/local/extendednav/js/esm/src/components/common/Origins.tsx",
          lineNumber: 54,
          columnNumber: 38
        }, this))
      },
      void 0,
      false,
      {
        fileName: "public/local/extendednav/js/esm/src/components/common/Origins.tsx",
        lineNumber: 44,
        columnNumber: 9
      },
      this
    )
  ] }, void 0, true, {
    fileName: "public/local/extendednav/js/esm/src/components/common/Origins.tsx",
    lineNumber: 42,
    columnNumber: 12
  }, this);
}
__name(OriginSelect, "OriginSelect");
function OriginBar({ origins }) {
  const text = useText();
  return /* @__PURE__ */ jsxDEV("nav", { className: "d-lg-none", "aria-label": text("navigations"), "data-region": "originbar", children: /* @__PURE__ */ jsxDEV(OriginSelect, { origins }, void 0, false, {
    fileName: "public/local/extendednav/js/esm/src/components/common/Origins.tsx",
    lineNumber: 68,
    columnNumber: 9
  }, this) }, void 0, false, {
    fileName: "public/local/extendednav/js/esm/src/components/common/Origins.tsx",
    lineNumber: 67,
    columnNumber: 12
  }, this);
}
__name(OriginBar, "OriginBar");
function Origins({ origins, compact = false }) {
  const text = useText();
  return /* @__PURE__ */ jsxDEV("nav", { className: "d-none d-lg-block", "aria-label": text("navigations"), "data-region": "origins", children: compact ? /* @__PURE__ */ jsxDEV(OriginSelect, { origins }, void 0, false, {
    fileName: "public/local/extendednav/js/esm/src/components/common/Origins.tsx",
    lineNumber: 81,
    columnNumber: 20
  }, this) : /* @__PURE__ */ jsxDEV("div", { className: "card", "data-region": "originlist", children: /* @__PURE__ */ jsxDEV("div", { className: "list-group list-group-flush", children: origins.map((origin) => /* @__PURE__ */ jsxDEV(
    "a",
    {
      className: `${ITEM}${origin.active ? " active" : ""}`,
      href: origin.url,
      "aria-current": origin.active ? "page" : void 0,
      "data-key": origin.key,
      children: [
        /* @__PURE__ */ jsxDEV(Icon, { name: origin.icon, component: origin.component }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/common/Origins.tsx",
          lineNumber: 90,
          columnNumber: 21
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "text-truncate", children: origin.short }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/common/Origins.tsx",
          lineNumber: 91,
          columnNumber: 21
        }, this),
        origin.off && /* @__PURE__ */ jsxDEV("span", { className: "badge rounded-pill text-bg-secondary ms-auto", children: text("navigation_off") }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/common/Origins.tsx",
          lineNumber: 92,
          columnNumber: 36
        }, this)
      ]
    },
    origin.key,
    true,
    {
      fileName: "public/local/extendednav/js/esm/src/components/common/Origins.tsx",
      lineNumber: 83,
      columnNumber: 42
    },
    this
  )) }, void 0, false, {
    fileName: "public/local/extendednav/js/esm/src/components/common/Origins.tsx",
    lineNumber: 82,
    columnNumber: 13
  }, this) }, void 0, false, {
    fileName: "public/local/extendednav/js/esm/src/components/common/Origins.tsx",
    lineNumber: 81,
    columnNumber: 57
  }, this) }, void 0, false, {
    fileName: "public/local/extendednav/js/esm/src/components/common/Origins.tsx",
    lineNumber: 80,
    columnNumber: 12
  }, this);
}
__name(Origins, "Origins");
export {
  OriginBar,
  Origins as default
};
//# sourceMappingURL=Origins.dev.js.map
