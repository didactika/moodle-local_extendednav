var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * The search of a list, with the magnifier inside the field and a button that empties it.
 *
 * @module     local_extendednav/components/common/SearchBox
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useId, useRef } from "react";
import { useText } from "../../text";
import Icon from "./Icon";
function SearchBox({ label, value, onType, onSubmit }) {
  const text = useText();
  const id = useId();
  const field = useRef(null);
  return /* @__PURE__ */ jsxDEV(
    "form",
    {
      className: "position-relative d-flex align-items-center",
      role: "search",
      "data-region": "searchform",
      "aria-label": label,
      onSubmit: (event) => {
        event.preventDefault();
        onSubmit();
      },
      children: [
        /* @__PURE__ */ jsxDEV(Icon, { name: "a/search" }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/common/SearchBox.tsx",
          lineNumber: 56,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV("label", { className: "visually-hidden", htmlFor: id, children: label }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/common/SearchBox.tsx",
          lineNumber: 57,
          columnNumber: 9
        }, this),
        /* @__PURE__ */ jsxDEV(
          "input",
          {
            ref: field,
            className: "form-control",
            type: "search",
            id,
            "data-region": "search",
            placeholder: label,
            autoComplete: "off",
            value,
            onChange: (event) => onType(event.target.value)
          },
          void 0,
          false,
          {
            fileName: "public/local/extendednav/js/esm/src/components/common/SearchBox.tsx",
            lineNumber: 58,
            columnNumber: 9
          },
          this
        ),
        value !== "" && /* @__PURE__ */ jsxDEV(
          "button",
          {
            type: "button",
            className: "btn btn-link btn-icon btn-sm",
            "data-action": "clear-search",
            title: text("moodle:clear"),
            "aria-label": text("moodle:clear"),
            onClick: () => {
              onType("");
              field.current?.focus();
            },
            children: /* @__PURE__ */ jsxDEV(Icon, { name: "e/cancel" }, void 0, false, {
              fileName: "public/local/extendednav/js/esm/src/components/common/SearchBox.tsx",
              lineNumber: 79,
              columnNumber: 10
            }, this)
          },
          void 0,
          false,
          {
            fileName: "public/local/extendednav/js/esm/src/components/common/SearchBox.tsx",
            lineNumber: 69,
            columnNumber: 26
          },
          this
        )
      ]
    },
    void 0,
    true,
    {
      fileName: "public/local/extendednav/js/esm/src/components/common/SearchBox.tsx",
      lineNumber: 46,
      columnNumber: 12
    },
    this
  );
}
__name(SearchBox, "SearchBox");
export {
  SearchBox as default
};
//# sourceMappingURL=SearchBox.dev.js.map
