var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * What takes the place of something that could not be loaded, with a way to try again.
 *
 * @module     local_extendednav/components/common/ErrorState
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useText } from "../../text";
import Icon from "./Icon";
function ErrorState({ message, onRetry }) {
  const text = useText();
  return /* @__PURE__ */ jsxDEV("div", { className: "d-flex flex-column align-items-center gap-2 px-4 py-5 text-center", role: "alert", children: [
    /* @__PURE__ */ jsxDEV("span", { className: "icon-box text-danger", children: /* @__PURE__ */ jsxDEV(Icon, { name: "i/warning" }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/components/common/ErrorState.tsx",
      lineNumber: 36,
      columnNumber: 48
    }, this) }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/components/common/ErrorState.tsx",
      lineNumber: 36,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("p", { className: "fw-bold mb-0", children: text("error_loading_title") }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/components/common/ErrorState.tsx",
      lineNumber: 37,
      columnNumber: 9
    }, this),
    message && /* @__PURE__ */ jsxDEV("p", { className: "text-muted mb-0", children: message }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/components/common/ErrorState.tsx",
      lineNumber: 38,
      columnNumber: 21
    }, this),
    /* @__PURE__ */ jsxDEV("button", { type: "button", className: "btn btn-outline-secondary", "data-action": "retry", onClick: onRetry, children: [
      /* @__PURE__ */ jsxDEV(Icon, { name: "i/reload" }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/components/common/ErrorState.tsx",
        lineNumber: 40,
        columnNumber: 13
      }, this),
      " ",
      text("try_again")
    ] }, void 0, true, {
      fileName: "public/local/extendednav/js/esm/src/components/common/ErrorState.tsx",
      lineNumber: 39,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/extendednav/js/esm/src/components/common/ErrorState.tsx",
    lineNumber: 35,
    columnNumber: 12
  }, this);
}
__name(ErrorState, "ErrorState");
export {
  ErrorState as default
};
//# sourceMappingURL=ErrorState.dev.js.map
