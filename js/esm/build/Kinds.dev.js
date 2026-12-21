var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * The kinds of activity of the site, each with what its navigation changes. A kind opens its nodes or its activity log, as the page
 * that lists them says.
 *
 * @module     local_extendednav/Kinds
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useCallback } from "react";
import EmptyState from "./components/common/EmptyState";
import Icon from "./components/common/Icon";
import ListCard from "./components/common/ListCard";
import Origins, { OriginBar } from "./components/common/Origins";
import Screen from "./components/common/Screen";
import Toolbar from "./components/common/Toolbar";
import { useList } from "./hooks/useList";
import { DEFAULT_PAGE_SIZE } from "./lib/paging";
import { getKinds } from "./repository";
import { useText } from "./text";
const DEFAULTS = { search: "", page: 0, perpage: DEFAULT_PAGE_SIZE };
function Row({ row }) {
  const text = useText();
  const none = /* @__PURE__ */ jsxDEV("span", { className: "text-muted", children: "\u2014" }, void 0, false, {
    fileName: "public/local/extendednav/js/esm/src/Kinds.tsx",
    lineNumber: 58,
    columnNumber: 18
  }, this);
  return /* @__PURE__ */ jsxDEV("tr", { "data-key": row.key, children: [
    /* @__PURE__ */ jsxDEV("th", { scope: "row", children: /* @__PURE__ */ jsxDEV("span", { className: "d-flex align-items-center gap-2", children: [
      /* @__PURE__ */ jsxDEV("span", { className: "text-muted", "data-region": "nodeicon", children: /* @__PURE__ */ jsxDEV(Icon, { name: "monologo", component: row.component }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/Kinds.tsx",
        lineNumber: 62,
        columnNumber: 69
      }, this) }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/Kinds.tsx",
        lineNumber: 62,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV("span", { className: "d-flex flex-column overflow-hidden", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "d-flex align-items-center gap-2", children: [
          /* @__PURE__ */ jsxDEV("a", { className: "fw-bold text-truncate", href: row.url, title: row.name, children: row.name }, void 0, false, {
            fileName: "public/local/extendednav/js/esm/src/Kinds.tsx",
            lineNumber: 65,
            columnNumber: 25
          }, this),
          row.off && /* @__PURE__ */ jsxDEV("span", { className: "badge rounded-pill text-bg-secondary", children: text("navigation_off") }, void 0, false, {
            fileName: "public/local/extendednav/js/esm/src/Kinds.tsx",
            lineNumber: 66,
            columnNumber: 37
          }, this)
        ] }, void 0, true, {
          fileName: "public/local/extendednav/js/esm/src/Kinds.tsx",
          lineNumber: 64,
          columnNumber: 21
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "small text-muted fw-normal text-truncate", title: row.usage, children: row.usage }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/Kinds.tsx",
          lineNumber: 68,
          columnNumber: 21
        }, this)
      ] }, void 0, true, {
        fileName: "public/local/extendednav/js/esm/src/Kinds.tsx",
        lineNumber: 63,
        columnNumber: 17
      }, this)
    ] }, void 0, true, {
      fileName: "public/local/extendednav/js/esm/src/Kinds.tsx",
      lineNumber: 61,
      columnNumber: 13
    }, this) }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/Kinds.tsx",
      lineNumber: 60,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("td", { className: "d-none d-md-table-cell", children: /* @__PURE__ */ jsxDEV("span", { className: "d-inline-flex flex-wrap align-items-center gap-1", children: [
      /* @__PURE__ */ jsxDEV("span", { className: "small text-muted me-1", children: row.itemslabel }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/Kinds.tsx",
        lineNumber: 74,
        columnNumber: 17
      }, this),
      row.changes.map(({ label }) => /* @__PURE__ */ jsxDEV("span", { className: "badge rounded-pill text-bg-light", children: label }, label, false, {
        fileName: "public/local/extendednav/js/esm/src/Kinds.tsx",
        lineNumber: 75,
        columnNumber: 47
      }, this))
    ] }, void 0, true, {
      fileName: "public/local/extendednav/js/esm/src/Kinds.tsx",
      lineNumber: 73,
      columnNumber: 13
    }, this) }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/Kinds.tsx",
      lineNumber: 72,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("td", { className: "text-end d-none d-md-table-cell", children: row.exceptions || none }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/Kinds.tsx",
      lineNumber: 78,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("td", { className: "text-end text-nowrap d-none d-lg-table-cell", children: row.lastchange || none }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/Kinds.tsx",
      lineNumber: 79,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/extendednav/js/esm/src/Kinds.tsx",
    lineNumber: 59,
    columnNumber: 12
  }, this);
}
__name(Row, "Row");
function Page({ opens, name, description, origins }) {
  const text = useText();
  const list = useList(DEFAULTS, useCallback((state) => getKinds({ opens, ...state }), [opens]));
  return /* @__PURE__ */ jsxDEV("div", { className: "len", "data-region": "kinds", children: [
    description && /* @__PURE__ */ jsxDEV("p", { className: "text-muted mb-0", children: description }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/Kinds.tsx",
      lineNumber: 93,
      columnNumber: 25
    }, this),
    /* @__PURE__ */ jsxDEV(OriginBar, { origins }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/Kinds.tsx",
      lineNumber: 94,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "d-grid gap-3", "data-region": "head", children: [
      /* @__PURE__ */ jsxDEV("h2", { className: "h4 fw-bold mb-0", children: name }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/Kinds.tsx",
        lineNumber: 96,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("p", { className: "small text-muted mb-0", children: text("kinds_desc") }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/Kinds.tsx",
        lineNumber: 97,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "public/local/extendednav/js/esm/src/Kinds.tsx",
      lineNumber: 95,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { "data-region": "layout", children: [
      /* @__PURE__ */ jsxDEV(Origins, { origins }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/Kinds.tsx",
        lineNumber: 100,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "d-grid gap-3", "data-region": "origin", children: /* @__PURE__ */ jsxDEV("section", { "data-region": "list", "aria-label": text("kinds_caption"), children: /* @__PURE__ */ jsxDEV(
        ListCard,
        {
          list,
          caption: text("kinds_caption"),
          columns: [
            { name: "kind", label: text("kinds_kind") },
            { name: "changes", label: text("kinds_changes"), className: "d-none d-md-table-cell" },
            { name: "exceptions", label: text("kinds_exceptions"), className: "text-end d-none d-md-table-cell" },
            { name: "lastchange", label: text("kinds_lastchange"), className: "text-end d-none d-lg-table-cell" }
          ],
          rows: list.answer?.rows.map((row) => /* @__PURE__ */ jsxDEV(Row, { row }, row.key, false, {
            fileName: "public/local/extendednav/js/esm/src/Kinds.tsx",
            lineNumber: 112,
            columnNumber: 62
          }, this)),
          empty: /* @__PURE__ */ jsxDEV(EmptyState, { icon: "i/activities", title: text("noresults"), text: "" }, void 0, false, {
            fileName: "public/local/extendednav/js/esm/src/Kinds.tsx",
            lineNumber: 113,
            columnNumber: 32
          }, this),
          filtered: list.state.search !== "",
          onClear: () => void list.update({ search: "" }),
          toolbar: /* @__PURE__ */ jsxDEV(
            Toolbar,
            {
              label: text("kinds_search"),
              typed: list.typed,
              onType: list.type,
              onSearch: list.searchNow
            },
            void 0,
            false,
            {
              fileName: "public/local/extendednav/js/esm/src/Kinds.tsx",
              lineNumber: 116,
              columnNumber: 34
            },
            this
          )
        },
        void 0,
        false,
        {
          fileName: "public/local/extendednav/js/esm/src/Kinds.tsx",
          lineNumber: 103,
          columnNumber: 21
        },
        this
      ) }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/Kinds.tsx",
        lineNumber: 102,
        columnNumber: 17
      }, this) }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/Kinds.tsx",
        lineNumber: 101,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "public/local/extendednav/js/esm/src/Kinds.tsx",
      lineNumber: 99,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/extendednav/js/esm/src/Kinds.tsx",
    lineNumber: 92,
    columnNumber: 12
  }, this);
}
__name(Page, "Page");
function Kinds({ strings, ...props }) {
  return /* @__PURE__ */ jsxDEV(Screen, { strings, children: /* @__PURE__ */ jsxDEV(Page, { ...props }, void 0, false, {
    fileName: "public/local/extendednav/js/esm/src/Kinds.tsx",
    lineNumber: 136,
    columnNumber: 38
  }, this) }, void 0, false, {
    fileName: "public/local/extendednav/js/esm/src/Kinds.tsx",
    lineNumber: 136,
    columnNumber: 12
  }, this);
}
__name(Kinds, "Kinds");
export {
  Kinds as default
};
//# sourceMappingURL=Kinds.dev.js.map
