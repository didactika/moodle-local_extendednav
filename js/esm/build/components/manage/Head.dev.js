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
import { setEnabled } from "../../repository";
import { useText } from "../../text";
import Icon from "../common/Icon";
import Menu from "../common/Menu";
function Power({ menu, on, locked, onChange }) {
  const text = useText();
  const [saving, setSaving] = useState(false);
  const toggle = /* @__PURE__ */ __name(async () => {
    if (saving) {
      return;
    }
    setSaving(true);
    try {
      await setEnabled(menu, !on);
      onChange(!on);
      void toast(text("saved"));
    } catch (error) {
      void toast(describeError(error), "danger");
    } finally {
      setSaving(false);
    }
  }, "toggle");
  return /* @__PURE__ */ jsxDEV(
    "button",
    {
      type: "button",
      className: `btn btn-sm rounded-pill ${on ? "btn-outline-success" : "btn-outline-secondary"}`,
      "data-action": "toggleenabled",
      "aria-pressed": on,
      title: text(on ? "navigation_on_help" : "navigation_off_help"),
      "aria-busy": saving || void 0,
      disabled: locked,
      onClick: () => void toggle(),
      children: [
        /* @__PURE__ */ jsxDEV(Icon, { name: on ? "i/checkedcircle" : "i/uncheckedcircle" }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
          lineNumber: 76,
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
      lineNumber: 66,
      columnNumber: 12
    },
    this
  );
}
__name(Power, "Power");
function Words({ icon, label }) {
  return /* @__PURE__ */ jsxDEV(Fragment, { children: [
    /* @__PURE__ */ jsxDEV(Icon, { name: icon }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
      lineNumber: 87,
      columnNumber: 14
    }, this),
    " ",
    /* @__PURE__ */ jsxDEV("span", { className: "d-none d-xl-inline", children: label }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
      lineNumber: 87,
      columnNumber: 35
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
    lineNumber: 87,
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
      buttonTitle: text("export"),
      button: /* @__PURE__ */ jsxDEV(Words, { icon: "t/download", label: text("export") }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
        lineNumber: 110,
        columnNumber: 17
      }, this),
      children: () => entries.map(({ url, title, help }, index) => /* @__PURE__ */ jsxDEV("span", { className: "d-block", children: [
        index > 0 && /* @__PURE__ */ jsxDEV("span", { className: "dropdown-divider d-block", role: "separator" }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
          lineNumber: 113,
          columnNumber: 27
        }, this),
        /* @__PURE__ */ jsxDEV("a", { className: "dropdown-item", href: url, children: [
          /* @__PURE__ */ jsxDEV("span", { className: "d-block fw-bold", children: title }, void 0, false, {
            fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
            lineNumber: 115,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "d-block small text-muted", children: help }, void 0, false, {
            fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
            lineNumber: 116,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
          lineNumber: 114,
          columnNumber: 13
        }, this)
      ] }, title, true, {
        fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
        lineNumber: 112,
        columnNumber: 59
      }, this))
    },
    void 0,
    false,
    {
      fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
      lineNumber: 103,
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
          lineNumber: 145,
          columnNumber: 17
        }, this),
        power
      ] }, void 0, true, {
        fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
        lineNumber: 144,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "d-flex flex-wrap align-items-center gap-2", "data-region": "actions", children: [
        urls.add && /* @__PURE__ */ jsxDEV("a", { className: "btn btn-primary", href: urls.add, "data-action": "addnode", children: [
          /* @__PURE__ */ jsxDEV(Icon, { name: "t/add" }, void 0, false, {
            fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
            lineNumber: 150,
            columnNumber: 21
          }, this),
          " ",
          text("add_node")
        ] }, void 0, true, {
          fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
          lineNumber: 149,
          columnNumber: 30
        }, this),
        onDiscover && /* @__PURE__ */ jsxDEV(
          "button",
          {
            type: "button",
            className: "btn btn-outline-secondary",
            "data-action": "discover",
            title: text("discover_help"),
            "aria-label": text("discover"),
            disabled: discovering,
            onClick: () => {
              setDiscovering(true);
              void onDiscover().finally(() => setDiscovering(false));
            },
            children: /* @__PURE__ */ jsxDEV(Words, { icon: "i/search", label: text("discover") }, void 0, false, {
              fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
              lineNumber: 163,
              columnNumber: 18
            }, this)
          },
          void 0,
          false,
          {
            fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
            lineNumber: 152,
            columnNumber: 32
          },
          this
        ),
        urls.import && /* @__PURE__ */ jsxDEV(
          "a",
          {
            className: "btn btn-outline-secondary",
            href: urls.import,
            title: text("import"),
            "aria-label": text("import"),
            children: /* @__PURE__ */ jsxDEV(Words, { icon: "i/import", label: text("import") }, void 0, false, {
              fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
              lineNumber: 169,
              columnNumber: 18
            }, this)
          },
          void 0,
          false,
          {
            fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
            lineNumber: 164,
            columnNumber: 33
          },
          this
        ),
        urls.exporteverything && /* @__PURE__ */ jsxDEV(ExportMenu, { name, urls }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
          lineNumber: 170,
          columnNumber: 43
        }, this),
        urls.export && !urls.exporteverything && /* @__PURE__ */ jsxDEV(
          "a",
          {
            className: "btn btn-outline-secondary",
            href: urls.export,
            title: text("export"),
            "aria-label": text("export"),
            children: /* @__PURE__ */ jsxDEV(Words, { icon: "t/download", label: text("export") }, void 0, false, {
              fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
              lineNumber: 176,
              columnNumber: 18
            }, this)
          },
          void 0,
          false,
          {
            fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
            lineNumber: 171,
            columnNumber: 59
          },
          this
        )
      ] }, void 0, true, {
        fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
        lineNumber: 148,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
      lineNumber: 143,
      columnNumber: 9
    }, this),
    children
  ] }, void 0, true, {
    fileName: "public/local/extendednav/js/esm/src/components/manage/Head.tsx",
    lineNumber: 142,
    columnNumber: 12
  }, this);
}
__name(Head, "Head");
export {
  Power,
  Head as default
};
//# sourceMappingURL=Head.dev.js.map
