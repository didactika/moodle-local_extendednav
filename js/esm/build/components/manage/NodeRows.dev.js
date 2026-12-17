var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
 * The rows of the list of nodes. A row is dragged by its handle, alone or with the selected siblings, and its handle also moves it
 * with the arrow keys.
 *
 * @module     local_extendednav/components/manage/NodeRows
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useState } from "react";
import { canDrop, movingWith } from "../../lib/nodes";
import { useText } from "../../text";
import Icon from "../common/Icon";
function Title({ row, editUrl, onOpen }) {
  const text = useText();
  const origin = row.native ? "origin_native" : "origin_custom";
  return /* @__PURE__ */ jsxDEV("span", { className: "d-flex align-items-center gap-2", "data-depth": row.depth, children: [
    row.withicons && /* @__PURE__ */ jsxDEV("span", { className: "text-muted", "data-region": "nodeicon", dangerouslySetInnerHTML: { __html: row.icon } }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
      lineNumber: 63,
      columnNumber: 27
    }, this),
    /* @__PURE__ */ jsxDEV("span", { className: "d-flex flex-column overflow-hidden", children: [
      row.haschildren ? /* @__PURE__ */ jsxDEV(
        "button",
        {
          type: "button",
          className: "btn btn-link p-0 fw-bold text-start d-inline-flex align-items-center gap-1 mw-100",
          "data-action": "openlevel",
          "data-key": row.nodekey,
          title: text("open_level_named", row.title),
          onClick: () => onOpen(row.nodekey),
          children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-truncate", children: row.title }, void 0, false, {
              fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
              lineNumber: 73,
              columnNumber: 17
            }, this),
            !row.virtual && /* @__PURE__ */ jsxDEV("span", { className: "text-muted small flex-shrink-0", children: /* @__PURE__ */ jsxDEV(Icon, { name: "i/folder" }, void 0, false, {
              fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
              lineNumber: 74,
              columnNumber: 83
            }, this) }, void 0, false, {
              fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
              lineNumber: 74,
              columnNumber: 34
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
          lineNumber: 65,
          columnNumber: 32
        },
        this
      ) : /* @__PURE__ */ jsxDEV("a", { className: "fw-bold text-truncate", href: editUrl(row), title: row.title, children: row.title }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
        lineNumber: 75,
        columnNumber: 25
      }, this),
      !row.virtual && /* @__PURE__ */ jsxDEV(Fragment, { children: [
        /* @__PURE__ */ jsxDEV("span", { className: "small text-muted text-truncate", children: [
          /* @__PURE__ */ jsxDEV(
            "span",
            {
              className: `badge rounded-pill ${row.native ? "text-bg-light" : "text-bg-info"}`,
              title: text(`${origin}_help`),
              children: text(origin)
            },
            void 0,
            false,
            {
              fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
              lineNumber: 78,
              columnNumber: 21
            },
            this
          ),
          " ",
          /* @__PURE__ */ jsxDEV("code", { children: row.nodekey }, void 0, false, {
            fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
            lineNumber: 81,
            columnNumber: 44
          }, this),
          row.scopenote
        ] }, void 0, true, {
          fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
          lineNumber: 77,
          columnNumber: 17
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "d-md-none mt-1 text-truncate", children: /* @__PURE__ */ jsxDEV("span", { className: `badge rounded-pill text-bg-${row.tone} mw-100 text-truncate align-bottom`, children: row.visibilitylabel }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
          lineNumber: 84,
          columnNumber: 21
        }, this) }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
          lineNumber: 83,
          columnNumber: 17
        }, this)
      ] }, void 0, true, {
        fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
        lineNumber: 76,
        columnNumber: 30
      }, this)
    ] }, void 0, true, {
      fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
      lineNumber: 64,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
    lineNumber: 61,
    columnNumber: 12
  }, this);
}
__name(Title, "Title");
function Actions({ row, editUrl, onAction }) {
  const text = useText();
  const button = /* @__PURE__ */ __name((name, icon, tone) => {
    const label = text(`${name}_node_named`, row.title);
    return /* @__PURE__ */ jsxDEV(
      "button",
      {
        type: "button",
        className: `btn btn-${tone} btn-tonal btn-icon btn-sm`,
        "data-action": name,
        "data-key": row.nodekey,
        title: label,
        "aria-label": label,
        onClick: (event) => onAction(name, row, event.currentTarget),
        children: /* @__PURE__ */ jsxDEV(Icon, { name: icon }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
          lineNumber: 111,
          columnNumber: 10
        }, this)
      },
      void 0,
      false,
      {
        fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
        lineNumber: 103,
        columnNumber: 16
      },
      this
    );
  }, "button");
  const off = /* @__PURE__ */ __name((label, icon, tone) => /* @__PURE__ */ jsxDEV(
    "button",
    {
      type: "button",
      className: `btn btn-${tone} btn-tonal btn-icon btn-sm`,
      "aria-label": text(label, row.title),
      disabled: true,
      children: /* @__PURE__ */ jsxDEV(Icon, { name: icon }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
        lineNumber: 118,
        columnNumber: 6
      }, this)
    },
    void 0,
    false,
    {
      fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
      lineNumber: 113,
      columnNumber: 64
    },
    this
  ), "off");
  const edit = text("edit_node_named", row.title);
  let visibility = row.visibility === 0 ? off("show_node_named", "t/hide", "secondary") : off("hide_node_named", "t/show", "secondary");
  if (row.canhide) {
    visibility = button("hide", "t/show", "secondary");
  } else if (row.canshow) {
    visibility = button("show", "t/hide", "secondary");
  }
  return /* @__PURE__ */ jsxDEV("span", { className: "d-inline-flex align-items-center gap-1", "data-region": "rowactions", children: [
    visibility,
    row.canedit ? /* @__PURE__ */ jsxDEV(
      "a",
      {
        className: "btn btn-primary btn-tonal btn-icon btn-sm",
        href: editUrl(row),
        title: edit,
        "aria-label": edit,
        children: /* @__PURE__ */ jsxDEV(Icon, { name: "t/edit" }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
          lineNumber: 135,
          columnNumber: 10
        }, this)
      },
      void 0,
      false,
      {
        fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
        lineNumber: 130,
        columnNumber: 24
      },
      this
    ) : off("edit_node_named", "t/edit", "primary"),
    row.candelete ? button("delete", "t/delete", "danger") : off("delete_node_named", "t/delete", "danger")
  ] }, void 0, true, {
    fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
    lineNumber: 128,
    columnNumber: 12
  }, this);
}
__name(Actions, "Actions");
function NodeRows({ rows, selected, reorderable, ...handlers }) {
  const text = useText();
  const [held, setHeld] = useState("");
  const [moving, setMoving] = useState([]);
  const [drop, setDrop] = useState(null);
  const release = /* @__PURE__ */ __name(() => {
    setHeld("");
    setMoving([]);
    setDrop(null);
  }, "release");
  const whereOver = /* @__PURE__ */ __name((event) => {
    const { top, height } = event.currentTarget.getBoundingClientRect();
    return event.clientY > top + height / 2 ? "after" : "before";
  }, "whereOver");
  return rows.map((row) => {
    const key = row.nodekey;
    const drag = text("drag_node_named", row.title);
    const badge = /* @__PURE__ */ __name((label, detail, tone) => /* @__PURE__ */ jsxDEV(
      "button",
      {
        type: "button",
        className: `badge rounded-pill text-bg-${tone}`,
        "data-action": "restrictions",
        "data-key": key,
        title: detail,
        onClick: (event) => handlers.onExplain(row, event.currentTarget),
        children: label
      },
      label,
      false,
      {
        fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
        lineNumber: 173,
        columnNumber: 72
      },
      this
    ), "badge");
    const classes = [selected.has(key) && "table-active", moving.includes(key) && "opacity-50"].filter(Boolean).join(" ");
    return /* @__PURE__ */ jsxDEV(
      "tr",
      {
        className: classes || void 0,
        "data-key": key,
        "data-parent": row.parentkey,
        "data-virtual": row.virtual ? "1" : void 0,
        "data-drop": drop?.key === key ? drop.where : void 0,
        draggable: held === key || void 0,
        onDragStart: (event) => {
          const keys = movingWith(rows, [...selected], key);
          event.dataTransfer.effectAllowed = "move";
          event.dataTransfer.setData("text/plain", keys.join(","));
          setMoving(keys);
        },
        onDragEnd: release,
        onDragOver: (event) => {
          if (canDrop(rows, moving, row)) {
            event.preventDefault();
            const where = whereOver(event);
            if (drop?.key !== key || drop.where !== where) {
              setDrop({ key, where });
            }
          }
        },
        onDrop: (event) => {
          if (canDrop(rows, moving, row)) {
            event.preventDefault();
            const after = whereOver(event) === "after";
            release();
            handlers.onPlace(moving, after ? "" : key, after ? key : "");
          }
        },
        children: [
          /* @__PURE__ */ jsxDEV("td", { className: "d-none d-md-table-cell", "data-column": "handle", children: reorderable && !row.virtual && /* @__PURE__ */ jsxDEV(
            "button",
            {
              type: "button",
              className: "btn btn-link btn-icon btn-sm",
              "data-region": "handle",
              "data-key": key,
              title: drag,
              "aria-label": drag,
              onPointerDown: () => setHeld(key),
              onPointerUp: () => setHeld(""),
              onKeyDown: (event) => {
                if (event.key === "ArrowUp" || event.key === "ArrowDown") {
                  event.preventDefault();
                  handlers.onMove(row, event.key === "ArrowUp" ? -1 : 1);
                }
              },
              children: /* @__PURE__ */ jsxDEV(Icon, { name: "i/dragdrop" }, void 0, false, {
                fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
                lineNumber: 232,
                columnNumber: 18
              }, this)
            },
            void 0,
            false,
            {
              fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
              lineNumber: 217,
              columnNumber: 49
            },
            this
          ) }, void 0, false, {
            fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
            lineNumber: 216,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("td", { "data-column": "select", children: !row.virtual && /* @__PURE__ */ jsxDEV(
            "input",
            {
              type: "checkbox",
              className: "form-check-input",
              "data-region": "selectrow",
              title: text("select_node_named", row.title),
              "aria-label": text("select_node_named", row.title),
              checked: selected.has(key),
              onChange: (event) => handlers.onSelect(row, event.target.checked)
            },
            void 0,
            false,
            {
              fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
              lineNumber: 235,
              columnNumber: 34
            },
            this
          ) }, void 0, false, {
            fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
            lineNumber: 234,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("th", { scope: "row", "data-column": "title", children: /* @__PURE__ */ jsxDEV(Title, { row, ...handlers }, void 0, false, {
            fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
            lineNumber: 245,
            columnNumber: 49
          }, this) }, void 0, false, {
            fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
            lineNumber: 245,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("td", { className: "d-none d-md-table-cell", "data-column": "visibility", children: !row.virtual && /* @__PURE__ */ jsxDEV("span", { className: "d-inline-flex flex-wrap align-items-center gap-1", children: [
            badge(row.visibilitylabel, row.visibilitydetail, row.tone),
            row.flags.map((flag) => badge(flag.label, flag.detail, "light"))
          ] }, void 0, true, {
            fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
            lineNumber: 247,
            columnNumber: 34
          }, this) }, void 0, false, {
            fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
            lineNumber: 246,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("td", { className: "d-none d-xl-table-cell", "data-column": "url", children: /* @__PURE__ */ jsxDEV("span", { className: "text-truncate d-block", title: row.url || void 0, children: row.url }, void 0, false, {
            fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
            lineNumber: 253,
            columnNumber: 17
          }, this) }, void 0, false, {
            fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
            lineNumber: 252,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("td", { className: "text-end text-nowrap", "data-column": "actions", children: !row.virtual && /* @__PURE__ */ jsxDEV(Actions, { row, ...handlers }, void 0, false, {
            fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
            lineNumber: 256,
            columnNumber: 34
          }, this) }, void 0, false, {
            fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
            lineNumber: 255,
            columnNumber: 13
          }, this)
        ]
      },
      key,
      true,
      {
        fileName: "public/local/extendednav/js/esm/src/components/manage/NodeRows.tsx",
        lineNumber: 183,
        columnNumber: 16
      },
      this
    );
  });
}
__name(NodeRows, "NodeRows");
export {
  NodeRows as default
};
//# sourceMappingURL=NodeRows.dev.js.map
