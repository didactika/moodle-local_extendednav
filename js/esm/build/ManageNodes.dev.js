var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
 * The nodes of a navigation, for the whole site or for a category, a course, an activity or a user: they are searched, ordered,
 * shown, hidden and deleted here.
 *
 * @module     local_extendednav/ManageNodes
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useEffect, useRef, useState } from "react";
import CheckMenu from "./components/common/CheckMenu";
import ConfirmDialog from "./components/common/ConfirmDialog";
import EmptyState from "./components/common/EmptyState";
import Icon from "./components/common/Icon";
import ListCard from "./components/common/ListCard";
import Origins, { OriginBar } from "./components/common/Origins";
import Screen from "./components/common/Screen";
import Toolbar from "./components/common/Toolbar";
import Head, { Power } from "./components/manage/Head";
import LevelPath from "./components/manage/LevelPath";
import NodeRows from "./components/manage/NodeRows";
import RestrictionsDialog from "./components/manage/RestrictionsDialog";
import SelectionBar from "./components/manage/SelectionBar";
import { useNodes } from "./hooks/useNodes";
import { withParams } from "./lib/nodes";
import { useText } from "./text";
const CLEARED = { search: "", status: "", origin: "", restriction: "" };
const VISIBILITIES = [
  { value: "1", label: "vis_all", count: "visible" },
  { value: "2", label: "vis_roles", count: "roles" },
  { value: "0", label: "vis_hidden", count: "hidden" }
];
const GENERAL = "admingeneral";
function SelectAll({ total, chosen, onChange }) {
  const text = useText();
  const box = useRef(null);
  useEffect(() => {
    if (box.current) {
      box.current.indeterminate = chosen > 0 && chosen < total;
    }
  }, [chosen, total]);
  return /* @__PURE__ */ jsxDEV(
    "input",
    {
      ref: box,
      type: "checkbox",
      className: "form-check-input",
      "data-region": "selectpage",
      title: text("moodle:selectall"),
      "aria-label": text("moodle:selectall"),
      checked: total > 0 && chosen === total,
      disabled: total === 0,
      onChange: (event) => onChange(event.target.checked)
    },
    void 0,
    false,
    {
      fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
      lineNumber: 108,
      columnNumber: 12
    },
    this
  );
}
__name(SelectAll, "SelectAll");
function FindNodes({ url, onFind }) {
  const text = useText();
  const [finding, setFinding] = useState(false);
  return /* @__PURE__ */ jsxDEV("div", { className: "d-flex flex-wrap justify-content-center gap-2 mt-2", children: [
    /* @__PURE__ */ jsxDEV(
      "button",
      {
        type: "button",
        className: "btn btn-primary",
        "data-action": "loadsample",
        disabled: finding,
        onClick: () => {
          setFinding(true);
          void onFind().finally(() => setFinding(false));
        },
        children: [
          /* @__PURE__ */ jsxDEV(Icon, { name: "i/reload" }, void 0, false, {
            fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
            lineNumber: 140,
            columnNumber: 10
          }, this),
          " ",
          text("find_nodes")
        ]
      },
      void 0,
      true,
      {
        fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
        lineNumber: 131,
        columnNumber: 9
      },
      this
    ),
    /* @__PURE__ */ jsxDEV("a", { className: "btn btn-outline-secondary", href: url, target: "_blank", rel: "noopener", children: [
      /* @__PURE__ */ jsxDEV(Icon, { name: "i/externallink" }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
        lineNumber: 142,
        columnNumber: 13
      }, this),
      " ",
      text("open_sample_page")
    ] }, void 0, true, {
      fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
      lineNumber: 141,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
    lineNumber: 130,
    columnNumber: 12
  }, this);
}
__name(FindNodes, "FindNodes");
function Filters({ nodes, restrictions, filtered, onClear }) {
  const text = useText();
  const { list } = nodes;
  const counts = list.answer?.counts ?? {};
  const filters = [
    {
      key: "status",
      label: text("visibility"),
      options: VISIBILITIES.map(({ value, label, count }) => ({ value, label: text(label), count: counts[count] }))
    },
    {
      key: "origin",
      label: text("origin"),
      options: ["native", "custom"].map((value) => ({ value, label: text(`origin_${value}`), count: counts[value] }))
    },
    {
      key: "restriction",
      label: text("restriction"),
      options: restrictions.map(({ key, label }) => ({ value: key, label, count: counts[`r_${key}`] }))
    }
  ];
  return /* @__PURE__ */ jsxDEV(
    Toolbar,
    {
      label: text("search_nodes"),
      typed: list.typed,
      onType: nodes.type,
      onSearch: list.searchNow,
      onClear,
      filtered,
      filters: filters.map(({ key, label, options }) => ({
        key,
        active: list.state[key] !== "",
        menu: /* @__PURE__ */ jsxDEV(
          CheckMenu,
          {
            name: key,
            label,
            options,
            value: list.state[key],
            onChange: (value) => nodes.update({ [key]: value })
          },
          void 0,
          false,
          {
            fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
            lineNumber: 189,
            columnNumber: 19
          },
          this
        )
      }))
    },
    void 0,
    false,
    {
      fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
      lineNumber: 179,
      columnNumber: 12
    },
    this
  );
}
__name(Filters, "Filters");
function NodeList({ nodes, page, editUrl }) {
  const text = useText();
  const [explained, setExplained] = useState(null);
  const { list, chosen, selectable, act } = nodes;
  const { state, answer } = list;
  const filtered = Object.keys(CLEARED).some((key) => state[key] !== "");
  const clear = /* @__PURE__ */ __name(() => nodes.update(CLEARED), "clear");
  const opened = useRef(false);
  useEffect(() => {
    if (opened.current && document.activeElement === document.body) {
      const root = nodes.root.current;
      (root?.querySelector('[data-region="path"]') ?? root)?.focus();
    }
    opened.current = false;
  }, [answer, nodes.root]);
  const open = /* @__PURE__ */ __name((parent) => {
    opened.current = true;
    nodes.update({ parent, search: "" });
  }, "open");
  const columns = [
    {
      name: "handle",
      label: /* @__PURE__ */ jsxDEV("span", { className: "visually-hidden", children: text("moodle:move") }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
        lineNumber: 230,
        columnNumber: 20
      }, this),
      className: "d-none d-md-table-cell"
    },
    { name: "select", label: /* @__PURE__ */ jsxDEV(SelectAll, { total: selectable.length, chosen: chosen.length, onChange: nodes.selectAll }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
      lineNumber: 233,
      columnNumber: 33
    }, this) },
    { name: "title", label: text("title") },
    { name: "visibility", label: text("visibility"), className: "d-none d-md-table-cell" },
    { name: "url", label: text("url"), className: "d-none d-xl-table-cell" },
    {
      name: "actions",
      label: /* @__PURE__ */ jsxDEV("span", { className: "visually-hidden", children: text("moodle:actions") }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
        lineNumber: 239,
        columnNumber: 20
      }, this),
      className: "text-end text-nowrap"
    }
  ];
  return /* @__PURE__ */ jsxDEV(
    "section",
    {
      ref: nodes.root,
      "data-region": "list",
      tabIndex: -1,
      "aria-label": text("search_nodes"),
      style: chosen.length > 0 ? { paddingBottom: "5.5rem" } : void 0,
      children: [
        /* @__PURE__ */ jsxDEV(
          ListCard,
          {
            list,
            caption: text("list_caption_nodes"),
            columns,
            rows: /* @__PURE__ */ jsxDEV(
              NodeRows,
              {
                rows: nodes.rows,
                selected: nodes.selected,
                reorderable: answer?.reorderable ?? false,
                editUrl,
                onSelect: nodes.select,
                onOpen: open,
                onExplain: (row, trigger) => setExplained({ row, trigger }),
                onAction: (action, row, trigger) => action === "show" ? nodes.show(row) : act(action, [row], trigger),
                onMove: nodes.move,
                onPlace: nodes.place
              },
              void 0,
              false,
              {
                fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
                lineNumber: 255,
                columnNumber: 19
              },
              this
            ),
            empty: page.tree && state.parent ? /* @__PURE__ */ jsxDEV(EmptyState, { icon: "i/folder", title: text("empty_level_title"), text: text("empty_level_text") }, void 0, false, {
              fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
              lineNumber: 268,
              columnNumber: 19
            }, this) : /* @__PURE__ */ jsxDEV(EmptyState, { icon: "t/hide", title: text("empty_nodes_title"), text: text("empty_nodes_text"), children: page.urls.sample && /* @__PURE__ */ jsxDEV(FindNodes, { url: page.urls.sample, onFind: nodes.findNodes }, void 0, false, {
              fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
              lineNumber: 270,
              columnNumber: 42
            }, this) }, void 0, false, {
              fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
              lineNumber: 269,
              columnNumber: 19
            }, this),
            filtered,
            onClear: clear,
            toolbar: /* @__PURE__ */ jsxDEV(Filters, { nodes, restrictions: page.restrictions, filtered, onClear: clear }, void 0, false, {
              fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
              lineNumber: 274,
              columnNumber: 22
            }, this),
            head: page.tree && !filtered && answer !== null && answer.path.length > 0 && /* @__PURE__ */ jsxDEV(
              LevelPath,
              {
                top: page.name,
                path: answer.path,
                onOpen: open
              },
              void 0,
              false,
              {
                fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
                lineNumber: 276,
                columnNumber: 90
              },
              this
            ),
            foot: /* @__PURE__ */ jsxDEV("div", { className: "px-3 py-2 border-top small text-muted", "data-region": "foot", role: "status", children: text("results_count", answer?.total ?? 0) }, void 0, false, {
              fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
              lineNumber: 281,
              columnNumber: 19
            }, this)
          },
          void 0,
          false,
          {
            fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
            lineNumber: 251,
            columnNumber: 9
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          SelectionBar,
          {
            rows: chosen,
            labels: { show: text("show_selected"), hide: text("hide_selected"), "delete": text(nodes.removing.button) },
            onAction: (action, trigger) => act(action, chosen, trigger),
            onClear: () => nodes.selectAll(false)
          },
          void 0,
          false,
          {
            fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
            lineNumber: 285,
            columnNumber: 9
          },
          this
        ),
        explained && /* @__PURE__ */ jsxDEV(RestrictionsDialog, { ...explained, editurl: editUrl(explained.row), onClose: () => setExplained(null) }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
          lineNumber: 291,
          columnNumber: 23
        }, this)
      ]
    },
    void 0,
    true,
    {
      fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
      lineNumber: 243,
      columnNumber: 12
    },
    this
  );
}
__name(NodeList, "NodeList");
function Notices({ page, ownorder, onResetOrder }) {
  const text = useText();
  const { urls, contextid, pluginoff, canorder } = page;
  return /* @__PURE__ */ jsxDEV(Fragment, { children: [
    contextid === 0 && pluginoff && /* @__PURE__ */ jsxDEV("div", { className: "alert alert-secondary mb-0", role: "status", "data-region": "pluginoff", children: [
      text("manage_plugin_off"),
      " ",
      /* @__PURE__ */ jsxDEV("a", { href: urls.status, children: text("status_page") }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
        lineNumber: 310,
        columnNumber: 41
      }, this)
    ] }, void 0, true, {
      fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
      lineNumber: 309,
      columnNumber: 42
    }, this),
    urls.exceptions && /* @__PURE__ */ jsxDEV("p", { className: "small text-muted mb-0", "data-region": "scope", children: [
      text("exceptions_where"),
      " ",
      /* @__PURE__ */ jsxDEV("a", { href: urls.exceptions, children: text("exceptions_overview") }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
        lineNumber: 313,
        columnNumber: 40
      }, this)
    ] }, void 0, true, {
      fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
      lineNumber: 312,
      columnNumber: 29
    }, this),
    canorder && ownorder && /* @__PURE__ */ jsxDEV("p", { className: "small text-muted mb-0", role: "status", "data-region": "ownorder", children: [
      text("order_own"),
      " ",
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          type: "button",
          className: "btn btn-link btn-sm p-0 align-baseline",
          "data-action": "resetorder",
          onClick: (event) => onResetOrder(event.currentTarget),
          children: text("order_reset")
        },
        void 0,
        false,
        {
          fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
          lineNumber: 316,
          columnNumber: 33
        },
        this
      )
    ] }, void 0, true, {
      fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
      lineNumber: 315,
      columnNumber: 34
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
    lineNumber: 308,
    columnNumber: 12
  }, this);
}
__name(Notices, "Notices");
function Page(props) {
  const { menu, contextid, name, tree, urls, compact, pluginoff } = props;
  const sitewide = contextid === 0;
  const nodes = useNodes({ menu, contextid, tree, canrestrict: props.canrestrict, sample: urls.sample });
  const [on, setOn] = useState(props.enabled);
  const { state, answer } = nodes.list;
  const parent = state.parent === GENERAL ? "" : state.parent;
  const add = urls.add && tree ? withParams(urls.add, { parent }) : urls.add;
  const editUrl = /* @__PURE__ */ __name((row) => withParams(urls.edit, sitewide || row.exception ? { id: row.id } : { nodekey: row.nodekey }), "editUrl");
  const origins = sitewide ? props.origins.map((origin) => origin.key === menu ? { ...origin, off: !on || pluginoff } : origin) : props.origins;
  const others = origins.length > 1;
  return /* @__PURE__ */ jsxDEV("div", { className: "len", "data-region": "manage", "data-scope": props.scope, children: [
    /* @__PURE__ */ jsxDEV("p", { className: "text-muted mb-0", children: props.description }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
      lineNumber: 350,
      columnNumber: 9
    }, this),
    others && /* @__PURE__ */ jsxDEV(OriginBar, { origins }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
      lineNumber: 351,
      columnNumber: 20
    }, this),
    /* @__PURE__ */ jsxDEV(
      Head,
      {
        name,
        urls: { ...urls, add },
        power: sitewide && /* @__PURE__ */ jsxDEV(Power, { menu, on, locked: pluginoff, onChange: setOn }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
          lineNumber: 355,
          columnNumber: 32
        }, this),
        onDiscover: props.candiscover ? nodes.discover : void 0,
        children: /* @__PURE__ */ jsxDEV(Notices, { page: props, ownorder: answer?.ownorder ?? false, onResetOrder: nodes.askOrder }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
          lineNumber: 358,
          columnNumber: 13
        }, this)
      },
      void 0,
      false,
      {
        fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
        lineNumber: 352,
        columnNumber: 9
      },
      this
    ),
    /* @__PURE__ */ jsxDEV("div", { "data-region": "layout", "data-compact": compact ? "1" : void 0, children: [
      others && /* @__PURE__ */ jsxDEV(Origins, { origins, compact }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
        lineNumber: 361,
        columnNumber: 24
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "d-grid gap-3", "data-region": "origin", children: /* @__PURE__ */ jsxDEV(NodeList, { nodes, page: props, editUrl }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
        lineNumber: 363,
        columnNumber: 17
      }, this) }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
        lineNumber: 362,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
      lineNumber: 360,
      columnNumber: 9
    }, this),
    nodes.question && /* @__PURE__ */ jsxDEV(ConfirmDialog, { question: nodes.question, onClose: nodes.closeQuestion }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
      lineNumber: 366,
      columnNumber: 28
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
    lineNumber: 349,
    columnNumber: 12
  }, this);
}
__name(Page, "Page");
function ManageNodes({ strings, ...props }) {
  return /* @__PURE__ */ jsxDEV(Screen, { strings, children: /* @__PURE__ */ jsxDEV(Page, { ...props }, void 0, false, {
    fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
    lineNumber: 377,
    columnNumber: 38
  }, this) }, void 0, false, {
    fileName: "public/local/extendednav/js/esm/src/ManageNodes.tsx",
    lineNumber: 377,
    columnNumber: 12
  }, this);
}
__name(ManageNodes, "ManageNodes");
export {
  ManageNodes as default
};
//# sourceMappingURL=ManageNodes.dev.js.map
