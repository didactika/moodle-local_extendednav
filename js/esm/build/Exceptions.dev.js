var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * Every category, course and activity that changes a navigation, to look them up from the site administration.
 *
 * @module     local_extendednav/Exceptions
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import CheckMenu from "./components/common/CheckMenu";
import EmptyState from "./components/common/EmptyState";
import Icon from "./components/common/Icon";
import ListCard from "./components/common/ListCard";
import Screen from "./components/common/Screen";
import Toolbar from "./components/common/Toolbar";
import { useList } from "./hooks/useList";
import { DEFAULT_PAGE_SIZE } from "./lib/paging";
import { getExceptions } from "./repository";
import { useText } from "./text";
const DEFAULTS = { search: "", kind: "", page: 0, perpage: DEFAULT_PAGE_SIZE };
function Row({ row }) {
  const text = useText();
  const open = text("exceptions_open", row.name);
  return /* @__PURE__ */ jsxDEV("tr", { "data-contextid": row.contextid, children: [
    /* @__PURE__ */ jsxDEV("th", { scope: "row", children: /* @__PURE__ */ jsxDEV("span", { className: "d-flex align-items-center gap-2", children: [
      /* @__PURE__ */ jsxDEV("span", { className: "text-muted", children: /* @__PURE__ */ jsxDEV(Icon, { name: row.icon, component: row.component }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/Exceptions.tsx",
        lineNumber: 51,
        columnNumber: 46
      }, this) }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/Exceptions.tsx",
        lineNumber: 51,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV("span", { className: "d-flex flex-column overflow-hidden", children: [
        /* @__PURE__ */ jsxDEV("a", { className: "fw-bold text-truncate", href: row.url, title: row.name, children: row.name }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/Exceptions.tsx",
          lineNumber: 53,
          columnNumber: 21
        }, this),
        row.path && /* @__PURE__ */ jsxDEV("span", { className: "small text-muted text-truncate", title: row.path, children: row.path }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/Exceptions.tsx",
          lineNumber: 54,
          columnNumber: 34
        }, this)
      ] }, void 0, true, {
        fileName: "public/local/extendednav/js/esm/src/Exceptions.tsx",
        lineNumber: 52,
        columnNumber: 17
      }, this)
    ] }, void 0, true, {
      fileName: "public/local/extendednav/js/esm/src/Exceptions.tsx",
      lineNumber: 50,
      columnNumber: 13
    }, this) }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/Exceptions.tsx",
      lineNumber: 49,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("td", { className: "d-none d-md-table-cell", children: /* @__PURE__ */ jsxDEV("span", { className: "d-inline-flex flex-wrap gap-1", children: row.navigations.map((navigation) => /* @__PURE__ */ jsxDEV(
      "a",
      {
        className: "badge rounded-pill text-bg-light text-decoration-none",
        href: navigation.url,
        children: [navigation.name, ...navigation.changes].join(text("separator"))
      },
      navigation.url,
      false,
      {
        fileName: "public/local/extendednav/js/esm/src/Exceptions.tsx",
        lineNumber: 60,
        columnNumber: 54
      },
      this
    )) }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/Exceptions.tsx",
      lineNumber: 59,
      columnNumber: 13
    }, this) }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/Exceptions.tsx",
      lineNumber: 58,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("td", { className: "text-end text-nowrap", "data-column": "actions", children: /* @__PURE__ */ jsxDEV("a", { className: "btn btn-primary btn-tonal btn-icon btn-sm", href: row.url, title: open, "aria-label": open, children: /* @__PURE__ */ jsxDEV(Icon, { name: "t/edit" }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/Exceptions.tsx",
      lineNumber: 69,
      columnNumber: 17
    }, this) }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/Exceptions.tsx",
      lineNumber: 68,
      columnNumber: 13
    }, this) }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/Exceptions.tsx",
      lineNumber: 67,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/extendednav/js/esm/src/Exceptions.tsx",
    lineNumber: 48,
    columnNumber: 12
  }, this);
}
__name(Row, "Row");
function Page() {
  const text = useText();
  const list = useList(DEFAULTS, getExceptions);
  const { state, answer } = list;
  const counts = answer?.counts ?? {};
  const clear = /* @__PURE__ */ __name(() => void list.update({ search: "", kind: "" }), "clear");
  const filtered = state.search !== "" || state.kind !== "";
  return /* @__PURE__ */ jsxDEV("div", { className: "len", "data-region": "exceptions", children: [
    /* @__PURE__ */ jsxDEV("p", { className: "text-muted", children: text("exceptions_overview_desc") }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/Exceptions.tsx",
      lineNumber: 89,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("section", { "data-region": "list", "aria-label": text("exceptions_overview"), children: /* @__PURE__ */ jsxDEV(
      ListCard,
      {
        list,
        caption: text("exceptions_overview"),
        columns: [
          { name: "context", label: text("exceptions_context") },
          { name: "navigations", label: text("navigations"), className: "d-none d-md-table-cell" },
          {
            name: "actions",
            label: /* @__PURE__ */ jsxDEV("span", { className: "visually-hidden", children: text("moodle:actions") }, void 0, false, {
              fileName: "public/local/extendednav/js/esm/src/Exceptions.tsx",
              lineNumber: 99,
              columnNumber: 32
            }, this),
            className: "text-end"
          }
        ],
        rows: answer?.rows.map((row) => /* @__PURE__ */ jsxDEV(Row, { row }, row.contextid, false, {
          fileName: "public/local/extendednav/js/esm/src/Exceptions.tsx",
          lineNumber: 103,
          columnNumber: 49
        }, this)),
        empty: /* @__PURE__ */ jsxDEV(
          EmptyState,
          {
            icon: "i/withsubcat",
            title: text("exceptions_empty_title"),
            text: text("exceptions_empty_text")
          },
          void 0,
          false,
          {
            fileName: "public/local/extendednav/js/esm/src/Exceptions.tsx",
            lineNumber: 104,
            columnNumber: 24
          },
          this
        ),
        filtered,
        onClear: clear,
        toolbar: /* @__PURE__ */ jsxDEV(
          Toolbar,
          {
            label: text("exceptions_search"),
            typed: list.typed,
            onType: list.type,
            onSearch: list.searchNow,
            onClear: clear,
            filtered,
            filters: [{
              key: "kind",
              active: state.kind !== "",
              menu: /* @__PURE__ */ jsxDEV(
                CheckMenu,
                {
                  name: "kind",
                  label: text("exceptions_kind"),
                  value: state.kind,
                  onChange: (kind) => void list.update({ kind }),
                  options: [
                    { value: "category", label: text("moodle:categories"), count: counts.category },
                    { value: "course", label: text("moodle:courses"), count: counts.course },
                    { value: "activity", label: text("moodle:activities"), count: counts.activity }
                  ]
                },
                void 0,
                false,
                {
                  fileName: "public/local/extendednav/js/esm/src/Exceptions.tsx",
                  lineNumber: 121,
                  columnNumber: 31
                },
                this
              )
            }]
          },
          void 0,
          false,
          {
            fileName: "public/local/extendednav/js/esm/src/Exceptions.tsx",
            lineNumber: 111,
            columnNumber: 26
          },
          this
        )
      },
      void 0,
      false,
      {
        fileName: "public/local/extendednav/js/esm/src/Exceptions.tsx",
        lineNumber: 91,
        columnNumber: 13
      },
      this
    ) }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/Exceptions.tsx",
      lineNumber: 90,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/extendednav/js/esm/src/Exceptions.tsx",
    lineNumber: 88,
    columnNumber: 12
  }, this);
}
__name(Page, "Page");
function Exceptions({ strings }) {
  return /* @__PURE__ */ jsxDEV(Screen, { strings, children: /* @__PURE__ */ jsxDEV(Page, {}, void 0, false, {
    fileName: "public/local/extendednav/js/esm/src/Exceptions.tsx",
    lineNumber: 146,
    columnNumber: 38
  }, this) }, void 0, false, {
    fileName: "public/local/extendednav/js/esm/src/Exceptions.tsx",
    lineNumber: 146,
    columnNumber: 12
  }, this);
}
__name(Exceptions, "Exceptions");
export {
  Exceptions as default
};
//# sourceMappingURL=Exceptions.dev.js.map
