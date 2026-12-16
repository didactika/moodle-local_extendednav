var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * A menu of checkboxes that filters a list: its button says what it filters, the one value chosen or how many are.
 *
 * @module     local_extendednav/components/common/CheckMenu
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useId } from "react";
import { splitValues, toggleValue } from "../../lib/values";
import Menu from "./Menu";
const describe = /* @__PURE__ */ __name((label, options, chosen) => {
  if (chosen.length > 1) {
    return `${label}: ${chosen.length}`;
  }
  return options.find((option) => option.value === chosen[0])?.label ?? label;
}, "describe");
function CheckMenu({ name, label, options, value, onChange }) {
  const id = useId();
  const chosen = splitValues(value);
  const order = options.map((option) => option.value);
  return /* @__PURE__ */ jsxDEV(
    Menu,
    {
      name,
      label,
      button: /* @__PURE__ */ jsxDEV("span", { "data-region": "menu-label", children: describe(label, options, chosen) }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/components/common/CheckMenu.tsx",
        lineNumber: 73,
        columnNumber: 17
      }, this),
      active: chosen.length > 0,
      onClear: () => onChange(""),
      children: () => options.map((option) => /* @__PURE__ */ jsxDEV("label", { className: "dropdown-item", htmlFor: `${id}-${option.value}`, children: [
        /* @__PURE__ */ jsxDEV(
          "input",
          {
            type: "checkbox",
            className: "form-check-input",
            id: `${id}-${option.value}`,
            "data-option": option.value,
            checked: chosen.includes(option.value),
            onChange: (event) => onChange(toggleValue(value, option.value, event.target.checked, order))
          },
          void 0,
          false,
          {
            fileName: "public/local/extendednav/js/esm/src/components/common/CheckMenu.tsx",
            lineNumber: 78,
            columnNumber: 13
          },
          this
        ),
        /* @__PURE__ */ jsxDEV("span", { children: option.label }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/common/CheckMenu.tsx",
          lineNumber: 86,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "badge text-bg-secondary ms-auto", children: option.count }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/common/CheckMenu.tsx",
          lineNumber: 87,
          columnNumber: 13
        }, this)
      ] }, option.value, true, {
        fileName: "public/local/extendednav/js/esm/src/components/common/CheckMenu.tsx",
        lineNumber: 77,
        columnNumber: 40
      }, this))
    },
    void 0,
    false,
    {
      fileName: "public/local/extendednav/js/esm/src/components/common/CheckMenu.tsx",
      lineNumber: 70,
      columnNumber: 12
    },
    this
  );
}
__name(CheckMenu, "CheckMenu");
export {
  CheckMenu as default
};
//# sourceMappingURL=CheckMenu.dev.js.map
