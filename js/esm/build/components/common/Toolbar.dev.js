var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
 * The row over a list: its search, the menus that filter it and the button that clears them all. When the menus do not fit beside
 * the search they go together into one menu, Filters.
 *
 * @module     local_extendednav/components/common/Toolbar
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { Fragment as Fragment2, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useText } from "../../text";
import Icon from "./Icon";
import Menu from "./Menu";
import SearchBox from "./SearchBox";
const SEARCH_ROOM = 160;
function Toolbar({ label, typed, onType, onSearch, filters = [], onClear, filtered = false }) {
  const text = useText();
  const toolbar = useRef(null);
  const row = useRef(null);
  const menus = useRef(null);
  const [needed, setNeeded] = useState(0);
  const groupable = filters.length > 1;
  const fit = useCallback(() => {
    if (!groupable || !toolbar.current || !row.current || !menus.current) {
      return;
    }
    const width = toolbar.current.clientWidth;
    if (needed > 0) {
      if (width >= needed) {
        setNeeded(0);
      }
      return;
    }
    const gap = parseFloat(window.getComputedStyle(row.current).columnGap) || 0;
    const children = Array.from(menus.current.children);
    const taken = children.reduce((sum, child) => sum + child.offsetWidth, 0) + gap * Math.max(0, children.length - 1);
    const missing = taken + SEARCH_ROOM + gap - row.current.clientWidth;
    if (missing > 0) {
      setNeeded(width + missing);
    }
  }, [groupable, needed]);
  useLayoutEffect(fit);
  useEffect(() => {
    if (!toolbar.current) {
      return void 0;
    }
    const observer = new ResizeObserver(fit);
    observer.observe(toolbar.current);
    return () => observer.disconnect();
  }, [fit]);
  const clear = onClear && /* @__PURE__ */ jsxDEV("div", { className: "d-flex align-items-center gap-2 flex-shrink-0", children: /* @__PURE__ */ jsxDEV(
    "button",
    {
      type: "button",
      className: "btn btn-link btn-icon",
      "data-action": "clearfilters",
      disabled: !filtered,
      title: text("clear_filters"),
      "aria-label": text("clear_filters"),
      onClick: onClear,
      children: /* @__PURE__ */ jsxDEV(Icon, { name: "i/reload" }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/components/common/Toolbar.tsx",
        lineNumber: 109,
        columnNumber: 10
      }, this)
    },
    void 0,
    false,
    {
      fileName: "public/local/extendednav/js/esm/src/components/common/Toolbar.tsx",
      lineNumber: 101,
      columnNumber: 9
    },
    this
  ) }, void 0, false, {
    fileName: "public/local/extendednav/js/esm/src/components/common/Toolbar.tsx",
    lineNumber: 100,
    columnNumber: 30
  }, this);
  const grouped = needed > 0;
  const active = filters.filter((filter) => filter.active).length;
  const shown = filters.map((filter) => /* @__PURE__ */ jsxDEV(Fragment2, { children: filter.menu }, filter.key, false, {
    fileName: "public/local/extendednav/js/esm/src/components/common/Toolbar.tsx",
    lineNumber: 113,
    columnNumber: 43
  }, this));
  return /* @__PURE__ */ jsxDEV(
    "div",
    {
      ref: toolbar,
      className: "d-flex align-items-center justify-content-between gap-3 px-3 py-2 border-bottom",
      "data-region": "filters",
      children: [
        /* @__PURE__ */ jsxDEV("div", { ref: row, className: "d-flex align-items-center gap-2 flex-grow-1", children: [
          /* @__PURE__ */ jsxDEV(SearchBox, { label, value: typed, onType, onSubmit: onSearch }, void 0, false, {
            fileName: "public/local/extendednav/js/esm/src/components/common/Toolbar.tsx",
            lineNumber: 121,
            columnNumber: 13
          }, this),
          filters.length > 0 && /* @__PURE__ */ jsxDEV("div", { ref: menus, className: "d-flex align-items-center gap-2", "data-region": "filter-menus", children: grouped ? /* @__PURE__ */ jsxDEV(
            Menu,
            {
              name: "filters",
              className: "dropdown",
              end: true,
              label: text("moodle:filters"),
              active: active > 0,
              button: /* @__PURE__ */ jsxDEV(Fragment, { children: [
                /* @__PURE__ */ jsxDEV(Icon, { name: "i/filter" }, void 0, false, {
                  fileName: "public/local/extendednav/js/esm/src/components/common/Toolbar.tsx",
                  lineNumber: 129,
                  columnNumber: 31
                }, this),
                " ",
                /* @__PURE__ */ jsxDEV("span", { "data-region": "menu-label", children: [
                  text("moodle:filters"),
                  active > 0 && ` (${active})`
                ] }, void 0, true, {
                  fileName: "public/local/extendednav/js/esm/src/components/common/Toolbar.tsx",
                  lineNumber: 129,
                  columnNumber: 56
                }, this)
              ] }, void 0, true, {
                fileName: "public/local/extendednav/js/esm/src/components/common/Toolbar.tsx",
                lineNumber: 129,
                columnNumber: 29
              }, this),
              children: () => /* @__PURE__ */ jsxDEV(Fragment, { children: [
                /* @__PURE__ */ jsxDEV(
                  "span",
                  {
                    className: "d-flex align-items-center justify-content-between gap-2",
                    "data-region": "filter-panel-head",
                    children: [
                      /* @__PURE__ */ jsxDEV("span", { className: "small fw-bold text-uppercase text-muted", children: text("moodle:filters") }, void 0, false, {
                        fileName: "public/local/extendednav/js/esm/src/components/common/Toolbar.tsx",
                        lineNumber: 138,
                        columnNumber: 29
                      }, this),
                      clear
                    ]
                  },
                  void 0,
                  true,
                  {
                    fileName: "public/local/extendednav/js/esm/src/components/common/Toolbar.tsx",
                    lineNumber: 134,
                    columnNumber: 25
                  },
                  this
                ),
                /* @__PURE__ */ jsxDEV("span", { className: "d-grid", "data-region": "filter-panel", children: shown }, void 0, false, {
                  fileName: "public/local/extendednav/js/esm/src/components/common/Toolbar.tsx",
                  lineNumber: 141,
                  columnNumber: 25
                }, this)
              ] }, void 0, true, {
                fileName: "public/local/extendednav/js/esm/src/components/common/Toolbar.tsx",
                lineNumber: 133,
                columnNumber: 28
              }, this)
            },
            void 0,
            false,
            {
              fileName: "public/local/extendednav/js/esm/src/components/common/Toolbar.tsx",
              lineNumber: 123,
              columnNumber: 28
            },
            this
          ) : shown }, void 0, false, {
            fileName: "public/local/extendednav/js/esm/src/components/common/Toolbar.tsx",
            lineNumber: 122,
            columnNumber: 36
          }, this)
        ] }, void 0, true, {
          fileName: "public/local/extendednav/js/esm/src/components/common/Toolbar.tsx",
          lineNumber: 120,
          columnNumber: 9
        }, this),
        !grouped && clear
      ]
    },
    void 0,
    true,
    {
      fileName: "public/local/extendednav/js/esm/src/components/common/Toolbar.tsx",
      lineNumber: 115,
      columnNumber: 12
    },
    this
  );
}
__name(Toolbar, "Toolbar");
export {
  Toolbar as default
};
//# sourceMappingURL=Toolbar.dev.js.map
