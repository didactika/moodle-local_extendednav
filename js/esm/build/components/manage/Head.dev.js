var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
 * The head of the page of a navigation: its name, its switch and what can be done with the whole of it.
 *
 * @module     local_extendednav/components/manage/Head
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useState } from "react";
import { describeError, toast } from "../../moodle";
import { countBlocking, setEnabled } from "../../repository";
import { useText } from "../../text";
import ConfirmDialog, { turnOffQuestion } from "../common/ConfirmDialog";
import Icon from "../common/Icon";
import Menu from "../common/Menu";
function Power({ menu, on, locked, onChange }) {
  const text = useText();
  const [saving, setSaving] = useState(false);
  const [question, setQuestion] = useState(null);
  const save = /* @__PURE__ */ __name(async (value) => {
    await setEnabled(menu, value);
    onChange(value);
    void toast(text("saved"));
  }, "save");
  const toggle = /* @__PURE__ */ __name(async (button) => {
    if (saving) {
      return;
    }
    setSaving(true);
    try {
      if (on && await countBlocking(menu) > 0) {
        setQuestion(turnOffQuestion(text, button, () => save(false)));
      } else {
        await save(!on);
      }
    } catch (error) {
      void toast(describeError(error), "danger");
    } finally {
      setSaving(false);
    }
  }, "toggle");
  return /* @__PURE__ */ jsxDEV(Fragment, { children: [
    /* @__PURE__ */ jsxDEV(
      "button",
      {
        type: "button",
        className: `btn btn-sm rounded-pill ${on ? "btn-outline-success" : "btn-outline-secondary"}`,
        "data-action": "toggleenabled",
        "aria-pressed": on,
        title: text(on ? "navigation_on_help" : "navigation_off_help"),
        "aria-busy": saving || void 0,
        disabled: locked,
        onClick: (event) => void toggle(event.currentTarget),
        children: [
          /* @__PURE__ */ jsxDEV(Icon, { name: on ? "i/checkedcircle" : "i/uncheckedcircle" }, void 0, false, {
            fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
            lineNumber: 87,
            columnNumber: 9
          }, this),
          " ",
          text(on ? "navigation_on" : "navigation_off")
        ]
      },
      void 0,
      true,
      {
        fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
        lineNumber: 77,
        columnNumber: 14
      },
      this
    ),
    question && /* @__PURE__ */ jsxDEV(ConfirmDialog, { question, onClose: () => setQuestion(null) }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
      lineNumber: 89,
      columnNumber: 18
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
    lineNumber: 77,
    columnNumber: 12
  }, this);
}
__name(Power, "Power");
function Words({ icon, tone, label }) {
  return /* @__PURE__ */ jsxDEV(Fragment, { children: [
    /* @__PURE__ */ jsxDEV("span", { className: tone, children: /* @__PURE__ */ jsxDEV(Icon, { name: icon }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
      lineNumber: 99,
      columnNumber: 37
    }, this) }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
      lineNumber: 99,
      columnNumber: 14
    }, this),
    " ",
    label
  ] }, void 0, true, {
    fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
    lineNumber: 99,
    columnNumber: 12
  }, this);
}
__name(Words, "Words");
function ExportMenu({ name, urls }) {
  const text = useText();
  const entries = [
    { url: urls.export, title: text("export_this"), help: name },
    { url: urls.exporteverything, title: text("export_everything"), help: text("export_everything_help") },
    { url: urls.exportchoose, title: text("export_choose"), help: text("export_choose_help") }
  ];
  return /* @__PURE__ */ jsxDEV(
    Menu,
    {
      name: "export",
      className: "dropdown d-inline-flex position-relative",
      end: true,
      label: text("export"),
      buttonClass: "btn btn-outline-secondary dropdown-toggle",
      button: /* @__PURE__ */ jsxDEV(Words, { icon: "i/export", tone: "text-info", label: text("export") }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
        lineNumber: 121,
        columnNumber: 17
      }, this),
      children: () => entries.map(({ url, title, help }, index) => /* @__PURE__ */ jsxDEV("span", { className: "d-block", children: [
        index > 0 && /* @__PURE__ */ jsxDEV("span", { className: "dropdown-divider d-block", role: "separator" }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
          lineNumber: 124,
          columnNumber: 27
        }, this),
        /* @__PURE__ */ jsxDEV("a", { className: "dropdown-item", href: url, children: [
          /* @__PURE__ */ jsxDEV("span", { className: "d-block fw-bold", children: title }, void 0, false, {
            fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
            lineNumber: 126,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "d-block small text-muted", children: help }, void 0, false, {
            fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
            lineNumber: 127,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
          lineNumber: 125,
          columnNumber: 13
        }, this)
      ] }, title, true, {
        fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
        lineNumber: 123,
        columnNumber: 59
      }, this))
    },
    void 0,
    false,
    {
      fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
      lineNumber: 115,
      columnNumber: 12
    },
    this
  );
}
__name(ExportMenu, "ExportMenu");
function Head({ name, urls, power, onDiscover, children }) {
  const text = useText();
  const [discovering, setDiscovering] = useState(false);
  return /* @__PURE__ */ jsxDEV("div", { className: "d-grid gap-3", "data-region": "head", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "d-flex flex-wrap align-items-center justify-content-between gap-3", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "d-flex flex-wrap align-items-center gap-3", children: [
        /* @__PURE__ */ jsxDEV("h2", { className: "h4 fw-bold mb-0", children: name }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
          lineNumber: 156,
          columnNumber: 17
        }, this),
        power
      ] }, void 0, true, {
        fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
        lineNumber: 155,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "d-flex flex-wrap align-items-center gap-2", "data-region": "actions", children: [
        onDiscover && /* @__PURE__ */ jsxDEV(
          "button",
          {
            type: "button",
            className: "btn btn-outline-secondary",
            "data-action": "discover",
            title: text("discover_help"),
            disabled: discovering,
            onClick: () => {
              setDiscovering(true);
              void onDiscover().finally(() => setDiscovering(false));
            },
            children: [
              /* @__PURE__ */ jsxDEV(Icon, { name: "i/search" }, void 0, false, {
                fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
                lineNumber: 170,
                columnNumber: 18
              }, this),
              " ",
              text("discover")
            ]
          },
          void 0,
          true,
          {
            fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
            lineNumber: 160,
            columnNumber: 32
          },
          this
        ),
        urls.import && /* @__PURE__ */ jsxDEV("a", { className: "btn btn-outline-secondary", href: urls.import, children: /* @__PURE__ */ jsxDEV(Words, { icon: "i/import", tone: "text-success", label: text("import") }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
          lineNumber: 172,
          columnNumber: 21
        }, this) }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
          lineNumber: 171,
          columnNumber: 33
        }, this),
        urls.exporteverything && /* @__PURE__ */ jsxDEV(ExportMenu, { name, urls }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
          lineNumber: 174,
          columnNumber: 43
        }, this),
        urls.export && !urls.exporteverything && /* @__PURE__ */ jsxDEV("a", { className: "btn btn-outline-secondary", href: urls.export, children: /* @__PURE__ */ jsxDEV(Words, { icon: "i/export", tone: "text-info", label: text("export") }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
          lineNumber: 176,
          columnNumber: 21
        }, this) }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
          lineNumber: 175,
          columnNumber: 59
        }, this),
        urls.add && /* @__PURE__ */ jsxDEV("a", { className: "btn btn-primary", href: urls.add, "data-action": "addnode", children: [
          /* @__PURE__ */ jsxDEV(Icon, { name: "t/add" }, void 0, false, {
            fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
            lineNumber: 179,
            columnNumber: 21
          }, this),
          " ",
          text("add_node")
        ] }, void 0, true, {
          fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
          lineNumber: 178,
          columnNumber: 30
        }, this)
      ] }, void 0, true, {
        fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
        lineNumber: 159,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
      lineNumber: 154,
      columnNumber: 9
    }, this),
    children
  ] }, void 0, true, {
    fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
    lineNumber: 153,
    columnNumber: 12
  }, this);
}
__name(Head, "Head");
export {
  Power,
  Head as default
};
//# sourceMappingURL=Head.dev.js.map
