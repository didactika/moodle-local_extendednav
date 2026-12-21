var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * The state of every navigation: a switch for each, and the switch of the whole plugin, which turns them all off at once without
 * forgetting the state of each.
 *
 * @module     local_extendednav/Status
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useState } from "react";
import ConfirmDialog, { turnOffQuestion } from "./components/common/ConfirmDialog";
import Icon from "./components/common/Icon";
import Screen from "./components/common/Screen";
import { describeError, toast } from "./moodle";
import { countBlocking, setEnabled, setPluginEnabled } from "./repository";
import { useText } from "./text";
function Switch({ id, label, checked, saving, disabled, describedby, action, className = "", onChange }) {
  return /* @__PURE__ */ jsxDEV("div", { className: `form-check form-switch ${className}`, children: [
    /* @__PURE__ */ jsxDEV(
      "input",
      {
        type: "checkbox",
        className: "form-check-input",
        role: "switch",
        id,
        "data-action": action,
        "aria-describedby": describedby,
        checked,
        "aria-busy": saving || void 0,
        disabled,
        onChange: (event) => !saving && onChange(event.target.checked, event.target)
      },
      void 0,
      false,
      {
        fileName: "public/local/extendednav/js/esm/src/Status.tsx",
        lineNumber: 63,
        columnNumber: 9
      },
      this
    ),
    /* @__PURE__ */ jsxDEV("label", { className: "form-check-label", htmlFor: id, children: /* @__PURE__ */ jsxDEV("span", { className: "visually-hidden", children: label }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/Status.tsx",
      lineNumber: 75,
      columnNumber: 58
    }, this) }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/Status.tsx",
      lineNumber: 75,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/extendednav/js/esm/src/Status.tsx",
    lineNumber: 62,
    columnNumber: 12
  }, this);
}
__name(Switch, "Switch");
function Page({ pluginenabled, upgradepending, groups }) {
  const text = useText();
  const [plugin, setPlugin] = useState(pluginenabled);
  const [states, setStates] = useState(() => Object.fromEntries(
    groups.flatMap((group) => group.rows.map((row) => [row.key, row.enabled]))
  ));
  const [saving, setSaving] = useState([]);
  const [question, setQuestion] = useState(null);
  const save = /* @__PURE__ */ __name(async (key, save2) => {
    setSaving((before) => [...before, key]);
    try {
      await save2();
      void toast(text("saved"));
    } finally {
      setSaving((before) => before.filter((other) => other !== key));
    }
  }, "save");
  const savePlugin = /* @__PURE__ */ __name(async (on) => {
    await save("", () => setPluginEnabled(on));
    setPlugin(on);
  }, "savePlugin");
  const togglePlugin = /* @__PURE__ */ __name((on, input) => {
    if (on) {
      savePlugin(true).catch((error) => toast(describeError(error), "danger"));
      return;
    }
    setQuestion({
      title: text("status_confirm_title"),
      text: text("status_confirm"),
      button: text("status_confirm_yes"),
      tone: "danger",
      icon: "i/warning",
      trigger: input,
      action: /* @__PURE__ */ __name(() => savePlugin(false), "action")
    });
  }, "togglePlugin");
  const toggleNavigation = /* @__PURE__ */ __name(async (key, on, input) => {
    const set = /* @__PURE__ */ __name((value) => setStates((before) => ({ ...before, [key]: value })), "set");
    const turn = /* @__PURE__ */ __name(async () => {
      set(on);
      try {
        await save(key, () => setEnabled(key, on));
      } catch (error) {
        set(!on);
        throw error;
      }
    }, "turn");
    try {
      if (!on && await countBlocking(key) > 0) {
        setQuestion(turnOffQuestion(text, input, turn));
      } else {
        await turn();
      }
    } catch (error) {
      void toast(describeError(error), "danger");
    }
  }, "toggleNavigation");
  return /* @__PURE__ */ jsxDEV("div", { className: "len d-grid gap-3", "data-region": "status", "data-pluginenabled": plugin ? "1" : "0", children: [
    /* @__PURE__ */ jsxDEV("p", { className: "text-muted mb-0", children: text("status_desc") }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/Status.tsx",
      lineNumber: 156,
      columnNumber: 9
    }, this),
    upgradepending && /* @__PURE__ */ jsxDEV("div", { className: "alert alert-warning mb-0", role: "status", children: text("status_upgrade_pending") }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/Status.tsx",
      lineNumber: 158,
      columnNumber: 28
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "card", children: /* @__PURE__ */ jsxDEV("div", { className: "card-body d-flex align-items-start justify-content-between gap-3", children: [
      /* @__PURE__ */ jsxDEV("div", { children: [
        /* @__PURE__ */ jsxDEV("label", { className: "h5 fw-bold mb-1 d-block", htmlFor: "len-status-plugin", children: text("status_plugin") }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/Status.tsx",
          lineNumber: 163,
          columnNumber: 21
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "small text-muted mb-0", id: "len-status-plugin-desc", children: text("status_plugin_desc") }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/Status.tsx",
          lineNumber: 164,
          columnNumber: 21
        }, this)
      ] }, void 0, true, {
        fileName: "public/local/extendednav/js/esm/src/Status.tsx",
        lineNumber: 162,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV(
        Switch,
        {
          id: "len-status-plugin",
          className: "flex-shrink-0",
          label: text("status_plugin"),
          action: "toggleplugin",
          describedby: "len-status-plugin-desc",
          checked: plugin,
          saving: saving.includes(""),
          onChange: togglePlugin
        },
        void 0,
        false,
        {
          fileName: "public/local/extendednav/js/esm/src/Status.tsx",
          lineNumber: 166,
          columnNumber: 17
        },
        this
      )
    ] }, void 0, true, {
      fileName: "public/local/extendednav/js/esm/src/Status.tsx",
      lineNumber: 161,
      columnNumber: 13
    }, this) }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/Status.tsx",
      lineNumber: 160,
      columnNumber: 9
    }, this),
    !plugin && /* @__PURE__ */ jsxDEV("div", { className: "alert alert-secondary mb-0", role: "status", "data-region": "pluginoff", children: text("status_plugin_off") }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/Status.tsx",
      lineNumber: 179,
      columnNumber: 21
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "d-grid gap-3", "data-region": "navigations", "aria-disabled": !plugin || void 0, children: groups.map((group) => /* @__PURE__ */ jsxDEV(
      "section",
      {
        className: "card",
        "data-group": group.id,
        "aria-labelledby": `len-status-group-${group.id}`,
        children: /* @__PURE__ */ jsxDEV("details", { open: !group.folded, children: [
          /* @__PURE__ */ jsxDEV("summary", { className: "card-header d-flex align-items-center justify-content-between gap-2", children: [
            /* @__PURE__ */ jsxDEV("h3", { className: "h6 fw-bold mb-0", id: `len-status-group-${group.id}`, children: group.label }, void 0, false, {
              fileName: "public/local/extendednav/js/esm/src/Status.tsx",
              lineNumber: 192,
              columnNumber: 25
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "badge rounded-pill text-bg-light border", "data-region": "groupcount", children: text("status_group_count", {
              on: group.rows.filter((row) => states[row.key]).length,
              count: group.rows.length
            }) }, void 0, false, {
              fileName: "public/local/extendednav/js/esm/src/Status.tsx",
              lineNumber: 193,
              columnNumber: 25
            }, this)
          ] }, void 0, true, {
            fileName: "public/local/extendednav/js/esm/src/Status.tsx",
            lineNumber: 191,
            columnNumber: 21
          }, this),
          /* @__PURE__ */ jsxDEV("ul", { className: "list-group list-group-flush", children: group.rows.map((row) => /* @__PURE__ */ jsxDEV(
            "li",
            {
              className: "list-group-item d-flex align-items-center gap-3",
              "data-key": row.key,
              children: [
                /* @__PURE__ */ jsxDEV(Icon, { name: row.icon, component: row.component }, void 0, false, {
                  fileName: "public/local/extendednav/js/esm/src/Status.tsx",
                  lineNumber: 206,
                  columnNumber: 29
                }, this),
                /* @__PURE__ */ jsxDEV(
                  "a",
                  {
                    className: "flex-grow-1 text-truncate",
                    href: row.url,
                    title: text("status_manage", row.description),
                    children: row.name
                  },
                  void 0,
                  false,
                  {
                    fileName: "public/local/extendednav/js/esm/src/Status.tsx",
                    lineNumber: 207,
                    columnNumber: 29
                  },
                  this
                ),
                /* @__PURE__ */ jsxDEV(
                  Switch,
                  {
                    id: `len-status-${row.key}`,
                    className: "mb-0",
                    label: text("status_switch", row.description),
                    action: "togglenavigation",
                    checked: states[row.key],
                    saving: saving.includes(row.key),
                    disabled: !plugin,
                    onChange: (on, input) => void toggleNavigation(row.key, on, input)
                  },
                  void 0,
                  false,
                  {
                    fileName: "public/local/extendednav/js/esm/src/Status.tsx",
                    lineNumber: 212,
                    columnNumber: 29
                  },
                  this
                )
              ]
            },
            row.key,
            true,
            {
              fileName: "public/local/extendednav/js/esm/src/Status.tsx",
              lineNumber: 201,
              columnNumber: 50
            },
            this
          )) }, void 0, false, {
            fileName: "public/local/extendednav/js/esm/src/Status.tsx",
            lineNumber: 200,
            columnNumber: 21
          }, this)
        ] }, void 0, true, {
          fileName: "public/local/extendednav/js/esm/src/Status.tsx",
          lineNumber: 190,
          columnNumber: 17
        }, this)
      },
      group.id,
      false,
      {
        fileName: "public/local/extendednav/js/esm/src/Status.tsx",
        lineNumber: 184,
        columnNumber: 36
      },
      this
    )) }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/Status.tsx",
      lineNumber: 183,
      columnNumber: 9
    }, this),
    question && /* @__PURE__ */ jsxDEV(ConfirmDialog, { question, onClose: () => setQuestion(null) }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/Status.tsx",
      lineNumber: 227,
      columnNumber: 22
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/extendednav/js/esm/src/Status.tsx",
    lineNumber: 155,
    columnNumber: 12
  }, this);
}
__name(Page, "Page");
function Status({ strings, ...props }) {
  return /* @__PURE__ */ jsxDEV(Screen, { strings, children: /* @__PURE__ */ jsxDEV(Page, { ...props }, void 0, false, {
    fileName: "public/local/extendednav/js/esm/src/Status.tsx",
    lineNumber: 238,
    columnNumber: 38
  }, this) }, void 0, false, {
    fileName: "public/local/extendednav/js/esm/src/Status.tsx",
    lineNumber: 238,
    columnNumber: 12
  }, this);
}
__name(Status, "Status");
export {
  Status as default
};
//# sourceMappingURL=Status.dev.js.map
