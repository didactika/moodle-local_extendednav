var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * The activity log of a navigation: who created, changed or deleted each node, and when.
 *
 * @module     local_extendednav/ActivityLog
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useState } from "react";
import ChangesDialog from "./components/activity/ChangesDialog";
import DateMenu from "./components/activity/DateMenu";
import CheckMenu from "./components/common/CheckMenu";
import EmptyState from "./components/common/EmptyState";
import ListCard from "./components/common/ListCard";
import Origins, { OriginBar } from "./components/common/Origins";
import Screen from "./components/common/Screen";
import Toolbar from "./components/common/Toolbar";
import { useList } from "./hooks/useList";
import { DEFAULT_PAGE_SIZE } from "./lib/paging";
import { getActivity } from "./repository";
import { useText } from "./text";
const DEFAULTS = {
  search: "",
  status: "",
  datefrom: "",
  dateto: "",
  sort: "time",
  direction: "desc",
  page: 0,
  perpage: DEFAULT_PAGE_SIZE
};
const CLEARED = { search: "", status: "", datefrom: "", dateto: "" };
function Row({ row, onChanges }) {
  const text = useText();
  const badge = /* @__PURE__ */ jsxDEV("span", { className: `badge rounded-pill text-bg-${row.tone}`, children: row.actionlabel }, void 0, false, {
    fileName: "public/local/extendednav/js/esm/src/ActivityLog.tsx",
    lineNumber: 66,
    columnNumber: 19
  }, this);
  return /* @__PURE__ */ jsxDEV("tr", { children: [
    /* @__PURE__ */ jsxDEV("td", { className: "text-nowrap", children: row.time }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/ActivityLog.tsx",
      lineNumber: 68,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("th", { scope: "row", children: /* @__PURE__ */ jsxDEV("span", { className: "d-flex flex-column overflow-hidden", children: [
      row.editurl ? /* @__PURE__ */ jsxDEV("a", { className: "text-truncate", href: row.editurl, children: /* @__PURE__ */ jsxDEV("code", { children: row.nodekey }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/ActivityLog.tsx",
        lineNumber: 72,
        columnNumber: 71
      }, this) }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/ActivityLog.tsx",
        lineNumber: 72,
        columnNumber: 23
      }, this) : /* @__PURE__ */ jsxDEV("code", { className: "text-truncate", title: row.nodekey, children: row.nodekey }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/ActivityLog.tsx",
        lineNumber: 73,
        columnNumber: 23
      }, this),
      row.changedfields && /* @__PURE__ */ jsxDEV(
        "button",
        {
          type: "button",
          className: "btn btn-link p-0 small text-start text-truncate",
          "data-action": "changes",
          title: text("changes_of", row.nodekey),
          onClick: (event) => onChanges(event.currentTarget),
          children: row.changedfields
        },
        void 0,
        false,
        {
          fileName: "public/local/extendednav/js/esm/src/ActivityLog.tsx",
          lineNumber: 74,
          columnNumber: 39
        },
        this
      ),
      /* @__PURE__ */ jsxDEV("span", { className: "d-flex d-md-none align-items-center gap-2 small text-muted text-truncate", children: [
        badge,
        /* @__PURE__ */ jsxDEV("span", { className: "text-truncate", children: row.user }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/ActivityLog.tsx",
          lineNumber: 82,
          columnNumber: 28
        }, this)
      ] }, void 0, true, {
        fileName: "public/local/extendednav/js/esm/src/ActivityLog.tsx",
        lineNumber: 81,
        columnNumber: 17
      }, this)
    ] }, void 0, true, {
      fileName: "public/local/extendednav/js/esm/src/ActivityLog.tsx",
      lineNumber: 70,
      columnNumber: 13
    }, this) }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/ActivityLog.tsx",
      lineNumber: 69,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("td", { className: "d-none d-md-table-cell", children: badge }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/ActivityLog.tsx",
      lineNumber: 86,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("td", { className: "d-none d-md-table-cell text-nowrap", children: row.userurl ? /* @__PURE__ */ jsxDEV("a", { href: row.userurl, children: row.user }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/ActivityLog.tsx",
      lineNumber: 87,
      columnNumber: 75
    }, this) : "-" }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/ActivityLog.tsx",
      lineNumber: 87,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("td", { className: "d-none d-lg-table-cell text-nowrap", children: row.ip || "-" }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/ActivityLog.tsx",
      lineNumber: 88,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/extendednav/js/esm/src/ActivityLog.tsx",
    lineNumber: 67,
    columnNumber: 12
  }, this);
}
__name(Row, "Row");
function Page({ menu, name, origins, copying, timezone }) {
  const text = useText();
  const list = useList(DEFAULTS, ({ sort: _, ...state2 }) => getActivity({
    ...state2,
    menu,
    direction: state2.direction === "asc" ? "asc" : "desc"
  }));
  const [opened, setOpened] = useState(null);
  const { state, answer } = list;
  const counts = answer?.counts ?? {};
  const dated = state.datefrom !== "" || state.dateto !== "";
  const filtered = state.search !== "" || state.status !== "" || dated;
  const clear = /* @__PURE__ */ __name(() => void list.update(CLEARED), "clear");
  const direction = state.direction === "asc" ? "asc" : "desc";
  return /* @__PURE__ */ jsxDEV("div", { className: "len", "data-region": "activity", children: [
    /* @__PURE__ */ jsxDEV(OriginBar, { origins }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/ActivityLog.tsx",
      lineNumber: 114,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "d-grid gap-3", "data-region": "head", children: [
      /* @__PURE__ */ jsxDEV("h2", { className: "h4 fw-bold mb-0", children: name }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/ActivityLog.tsx",
        lineNumber: 116,
        columnNumber: 13
      }, this),
      copying && /* @__PURE__ */ jsxDEV("div", { className: "alert alert-info mb-0", role: "status", children: text("activity_copying") }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/ActivityLog.tsx",
        lineNumber: 117,
        columnNumber: 25
      }, this)
    ] }, void 0, true, {
      fileName: "public/local/extendednav/js/esm/src/ActivityLog.tsx",
      lineNumber: 115,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { "data-region": "layout", children: [
      /* @__PURE__ */ jsxDEV(Origins, { origins }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/ActivityLog.tsx",
        lineNumber: 120,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "d-grid gap-3", "data-region": "origin", children: /* @__PURE__ */ jsxDEV("section", { "data-region": "list", "aria-label": text("activity_log"), children: /* @__PURE__ */ jsxDEV(
        ListCard,
        {
          list,
          caption: text("list_caption_activity"),
          columns: [
            {
              name: "time",
              label: text("moodle:time"),
              sort: {
                direction,
                onToggle: /* @__PURE__ */ __name(() => void list.update({ direction: direction === "asc" ? "desc" : "asc" }), "onToggle")
              }
            },
            { name: "node", label: text("activity_node") },
            { name: "action", label: text("moodle:action"), className: "d-none d-md-table-cell" },
            { name: "user", label: text("moodle:user"), className: "d-none d-md-table-cell" },
            { name: "ip", label: text("moodle:ip_address"), className: "d-none d-lg-table-cell" }
          ],
          rows: answer?.rows.map((row) => /* @__PURE__ */ jsxDEV(
            Row,
            {
              row,
              onChanges: (trigger) => setOpened({ row, trigger })
            },
            row.id,
            false,
            {
              fileName: "public/local/extendednav/js/esm/src/ActivityLog.tsx",
              lineNumber: 140,
              columnNumber: 57
            },
            this
          )),
          empty: /* @__PURE__ */ jsxDEV(
            EmptyState,
            {
              icon: "i/report",
              title: text("activity_empty_title"),
              text: text("activity_empty_text")
            },
            void 0,
            false,
            {
              fileName: "public/local/extendednav/js/esm/src/ActivityLog.tsx",
              lineNumber: 145,
              columnNumber: 32
            },
            this
          ),
          filtered,
          onClear: clear,
          toolbar: /* @__PURE__ */ jsxDEV(
            Toolbar,
            {
              label: text("activity_search"),
              typed: list.typed,
              onType: list.type,
              onSearch: list.searchNow,
              onClear: clear,
              filtered,
              filters: [
                {
                  key: "status",
                  active: state.status !== "",
                  menu: /* @__PURE__ */ jsxDEV(
                    CheckMenu,
                    {
                      name: "status",
                      label: text("activity_filter_action"),
                      value: state.status,
                      onChange: (status) => void list.update({ status }),
                      options: ["created", "updated", "deleted"].map((value) => ({
                        value,
                        label: text(`action_${value}`),
                        count: counts[value]
                      }))
                    },
                    void 0,
                    false,
                    {
                      fileName: "public/local/extendednav/js/esm/src/ActivityLog.tsx",
                      lineNumber: 163,
                      columnNumber: 43
                    },
                    this
                  )
                },
                {
                  key: "date",
                  active: dated,
                  menu: /* @__PURE__ */ jsxDEV(
                    DateMenu,
                    {
                      period: { datefrom: state.datefrom, dateto: state.dateto },
                      timezone,
                      onChange: (period) => void list.update(period)
                    },
                    void 0,
                    false,
                    {
                      fileName: "public/local/extendednav/js/esm/src/ActivityLog.tsx",
                      lineNumber: 178,
                      columnNumber: 43
                    },
                    this
                  )
                }
              ]
            },
            void 0,
            false,
            {
              fileName: "public/local/extendednav/js/esm/src/ActivityLog.tsx",
              lineNumber: 152,
              columnNumber: 34
            },
            this
          )
        },
        void 0,
        false,
        {
          fileName: "public/local/extendednav/js/esm/src/ActivityLog.tsx",
          lineNumber: 123,
          columnNumber: 21
        },
        this
      ) }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/ActivityLog.tsx",
        lineNumber: 122,
        columnNumber: 17
      }, this) }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/ActivityLog.tsx",
        lineNumber: 121,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "public/local/extendednav/js/esm/src/ActivityLog.tsx",
      lineNumber: 119,
      columnNumber: 9
    }, this),
    opened && /* @__PURE__ */ jsxDEV(ChangesDialog, { ...opened, onClose: () => setOpened(null) }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/ActivityLog.tsx",
      lineNumber: 190,
      columnNumber: 20
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/extendednav/js/esm/src/ActivityLog.tsx",
    lineNumber: 113,
    columnNumber: 12
  }, this);
}
__name(Page, "Page");
function ActivityLog({ strings, ...props }) {
  return /* @__PURE__ */ jsxDEV(Screen, { strings, children: /* @__PURE__ */ jsxDEV(Page, { ...props }, void 0, false, {
    fileName: "public/local/extendednav/js/esm/src/ActivityLog.tsx",
    lineNumber: 201,
    columnNumber: 38
  }, this) }, void 0, false, {
    fileName: "public/local/extendednav/js/esm/src/ActivityLog.tsx",
    lineNumber: 201,
    columnNumber: 12
  }, this);
}
__name(ActivityLog, "ActivityLog");
export {
  ActivityLog as default
};
//# sourceMappingURL=ActivityLog.dev.js.map
