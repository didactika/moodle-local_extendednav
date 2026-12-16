var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * A button that opens a menu under it. It closes with a press outside it and with Escape.
 *
 * @module     local_extendednav/components/common/Menu
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { useText } from "../../text";
import Icon from "./Icon";
function Menu({
  name,
  label,
  button = label,
  buttonClass = "custom-select form-select",
  buttonTitle,
  active = false,
  onClear,
  className = "dropdown d-inline-flex",
  end = false,
  children
}) {
  const text = useText();
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const toggle = useRef(null);
  const panel = useRef(null);
  const close = useCallback(() => setOpen(false), []);
  useEffect(() => {
    if (!open) {
      return void 0;
    }
    const press = /* @__PURE__ */ __name((event) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) {
        setOpen(false);
      }
    }, "press");
    const key = /* @__PURE__ */ __name((event) => {
      if (event.key === "Escape" && !panel.current?.querySelector(".dropdown-menu:not([hidden])")) {
        event.preventDefault();
        event.stopPropagation();
        setOpen(false);
        toggle.current?.focus();
      }
    }, "key");
    document.addEventListener("pointerdown", press);
    window.addEventListener("keydown", key, true);
    return () => {
      document.removeEventListener("pointerdown", press);
      window.removeEventListener("keydown", key, true);
    };
  }, [open]);
  const clear = `${text("moodle:clear")}: ${label}`;
  return /* @__PURE__ */ jsxDEV("span", { className, "data-menu": name, ref: root, children: [
    /* @__PURE__ */ jsxDEV(
      "button",
      {
        ref: toggle,
        type: "button",
        className: `${buttonClass}${active ? " border-primary" : ""}`,
        "data-menu-toggle": true,
        "aria-haspopup": "true",
        "aria-expanded": open,
        "aria-label": label,
        title: buttonTitle,
        onClick: () => setOpen(!open),
        children: button
      },
      void 0,
      false,
      {
        fileName: "public/local/extendednav/js/esm/src/components/common/Menu.tsx",
        lineNumber: 93,
        columnNumber: 9
      },
      this
    ),
    onClear && /* @__PURE__ */ jsxDEV(
      "button",
      {
        type: "button",
        className: "btn btn-link p-0",
        "data-menu-clear": true,
        hidden: !active,
        title: clear,
        "aria-label": clear,
        onClick: () => {
          setOpen(false);
          onClear();
          toggle.current?.focus();
        },
        children: /* @__PURE__ */ jsxDEV(Icon, { name: "e/cancel" }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/common/Menu.tsx",
          lineNumber: 116,
          columnNumber: 10
        }, this)
      },
      void 0,
      false,
      {
        fileName: "public/local/extendednav/js/esm/src/components/common/Menu.tsx",
        lineNumber: 104,
        columnNumber: 21
      },
      this
    ),
    /* @__PURE__ */ jsxDEV(
      "span",
      {
        ref: panel,
        className: `dropdown-menu show${end ? " dropdown-menu-end" : ""}`,
        role: "group",
        "aria-label": label,
        hidden: !open,
        children: children(close)
      },
      void 0,
      false,
      {
        fileName: "public/local/extendednav/js/esm/src/components/common/Menu.tsx",
        lineNumber: 117,
        columnNumber: 9
      },
      this
    )
  ] }, void 0, true, {
    fileName: "public/local/extendednav/js/esm/src/components/common/Menu.tsx",
    lineNumber: 92,
    columnNumber: 12
  }, this);
}
__name(Menu, "Menu");
export {
  Menu as default
};
//# sourceMappingURL=Menu.dev.js.map
