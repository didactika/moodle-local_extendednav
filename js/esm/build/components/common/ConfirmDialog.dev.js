var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
 * The dialog that asks before an action: what it does, its switches, what it leaves out and, if it fails, why.
 *
 * @module     local_extendednav/components/common/ConfirmDialog
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useId, useState } from "react";
import { describeError } from "../../moodle";
import { useText } from "../../text";
import Dialog from "./Dialog";
import Icon from "./Icon";
const LISTED = 8;
const turnOffQuestion = /* @__PURE__ */ __name((text, trigger, action) => ({
  title: text("navigation_turn_off_title"),
  text: text("navigation_turn_off"),
  button: text("status_confirm_yes"),
  tone: "danger",
  icon: "i/warning",
  trigger,
  action
}), "turnOffQuestion");
function ConfirmDialog({ question, onClose }) {
  const { title, button, tone = "primary", icon, switches = [], skipped = [], trigger, action } = question;
  const text = useText();
  const id = useId();
  const [chosen, setChosen] = useState(() => Object.fromEntries(switches.map((option) => [option.key, option.checked])));
  const [running, setRunning] = useState(false);
  const [error, setError] = useState("");
  const run = /* @__PURE__ */ __name(async () => {
    setRunning(true);
    setError("");
    try {
      await action(chosen);
      onClose();
    } catch (failure) {
      setError(describeError(failure));
      setRunning(false);
    }
  }, "run");
  return /* @__PURE__ */ jsxDEV(Dialog, { title, trigger, onClose, footer: /* @__PURE__ */ jsxDEV(Fragment, { children: [
    /* @__PURE__ */ jsxDEV("button", { type: "button", className: "btn btn-secondary", "data-action": "cancel", onClick: onClose, children: text("moodle:cancel") }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/components/common/ConfirmDialog.tsx",
      lineNumber: 104,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV(
      "button",
      {
        type: "button",
        className: `btn btn-${tone === "secondary" ? "primary" : tone}`,
        "data-action": "save",
        disabled: running,
        onClick: () => void run(),
        children: button
      },
      void 0,
      false,
      {
        fileName: "public/local/extendednav/js/esm/src/components/common/ConfirmDialog.tsx",
        lineNumber: 107,
        columnNumber: 9
      },
      this
    )
  ] }, void 0, true, {
    fileName: "public/local/extendednav/js/esm/src/components/common/ConfirmDialog.tsx",
    lineNumber: 103,
    columnNumber: 78
  }, this), children: [
    /* @__PURE__ */ jsxDEV("div", { className: "d-flex align-items-start", children: [
      /* @__PURE__ */ jsxDEV("span", { className: `icon-box text-${tone} me-3`, children: /* @__PURE__ */ jsxDEV(Icon, { name: icon }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/components/common/ConfirmDialog.tsx",
        lineNumber: 116,
        columnNumber: 60
      }, this) }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/components/common/ConfirmDialog.tsx",
        lineNumber: 116,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("p", { className: "mb-0", children: question.text }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/components/common/ConfirmDialog.tsx",
        lineNumber: 117,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "public/local/extendednav/js/esm/src/components/common/ConfirmDialog.tsx",
      lineNumber: 115,
      columnNumber: 9
    }, this),
    switches.map((option) => /* @__PURE__ */ jsxDEV("div", { className: "form-check form-switch mt-3", children: [
      /* @__PURE__ */ jsxDEV(
        "input",
        {
          type: "checkbox",
          className: "form-check-input",
          role: "switch",
          id: `${id}-${option.key}`,
          "aria-describedby": `${id}-${option.key}-help`,
          checked: chosen[option.key],
          onChange: (event) => setChosen({ ...chosen, [option.key]: event.target.checked })
        },
        void 0,
        false,
        {
          fileName: "public/local/extendednav/js/esm/src/components/common/ConfirmDialog.tsx",
          lineNumber: 120,
          columnNumber: 13
        },
        this
      ),
      /* @__PURE__ */ jsxDEV("label", { className: "form-check-label fw-bold", htmlFor: `${id}-${option.key}`, children: option.label }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/components/common/ConfirmDialog.tsx",
        lineNumber: 129,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("p", { className: "small text-muted mb-0", id: `${id}-${option.key}-help`, children: option.help }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/components/common/ConfirmDialog.tsx",
        lineNumber: 130,
        columnNumber: 13
      }, this)
    ] }, option.key, true, {
      fileName: "public/local/extendednav/js/esm/src/components/common/ConfirmDialog.tsx",
      lineNumber: 119,
      columnNumber: 35
    }, this)),
    skipped.length > 0 && /* @__PURE__ */ jsxDEV("div", { className: "mt-3", "data-region": "skipped", children: [
      /* @__PURE__ */ jsxDEV("p", { className: "small fw-bold mb-1", children: text("skipped_nodes", skipped.length) }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/components/common/ConfirmDialog.tsx",
        lineNumber: 133,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("ul", { className: "list-group list-group-flush border rounded overflow-auto small", children: [
        skipped.slice(0, LISTED).map((name, index) => /* @__PURE__ */ jsxDEV("li", { className: "list-group-item py-1", children: name }, index, false, {
          fileName: "public/local/extendednav/js/esm/src/components/common/ConfirmDialog.tsx",
          lineNumber: 135,
          columnNumber: 64
        }, this)),
        skipped.length > LISTED && /* @__PURE__ */ jsxDEV("li", { className: "list-group-item py-1 text-muted", children: text("skipped_more", skipped.length - LISTED) }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/common/ConfirmDialog.tsx",
          lineNumber: 136,
          columnNumber: 45
        }, this)
      ] }, void 0, true, {
        fileName: "public/local/extendednav/js/esm/src/components/common/ConfirmDialog.tsx",
        lineNumber: 134,
        columnNumber: 13
      }, this)
    ] }, void 0, true, {
      fileName: "public/local/extendednav/js/esm/src/components/common/ConfirmDialog.tsx",
      lineNumber: 132,
      columnNumber: 32
    }, this),
    error !== "" && /* @__PURE__ */ jsxDEV("div", { className: "alert alert-danger mt-3 mb-0", role: "alert", "data-region": "confirm-error", children: error }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/components/common/ConfirmDialog.tsx",
      lineNumber: 141,
      columnNumber: 26
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/extendednav/js/esm/src/components/common/ConfirmDialog.tsx",
    lineNumber: 103,
    columnNumber: 12
  }, this);
}
__name(ConfirmDialog, "ConfirmDialog");
export {
  ConfirmDialog as default,
  turnOffQuestion
};
//# sourceMappingURL=ConfirmDialog.dev.js.map
