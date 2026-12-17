var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * What every screen of the plugin is inside: its texts, and a message in its place if drawing it fails.
 *
 * @module     local_extendednav/components/common/Screen
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { Component, useEffect, useMemo } from "react";
import { loadModule } from "../../moodle";
import { createText, TextContext } from "../../text";
import ErrorState from "./ErrorState";
function Failed() {
  return /* @__PURE__ */ jsxDEV("div", { className: "len", children: /* @__PURE__ */ jsxDEV("div", { className: "card", children: /* @__PURE__ */ jsxDEV(ErrorState, { onRetry: () => window.location.reload() }, void 0, false, {
    fileName: "public/local/extendednav/js/esm/src/components/common/Screen.tsx",
    lineNumber: 42,
    columnNumber: 9
  }, this) }, void 0, false, {
    fileName: "public/local/extendednav/js/esm/src/components/common/Screen.tsx",
    lineNumber: 41,
    columnNumber: 33
  }, this) }, void 0, false, {
    fileName: "public/local/extendednav/js/esm/src/components/common/Screen.tsx",
    lineNumber: 41,
    columnNumber: 12
  }, this);
}
__name(Failed, "Failed");
class ErrorBoundary extends Component {
  static {
    __name(this, "ErrorBoundary");
  }
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? /* @__PURE__ */ jsxDEV(Failed, {}, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/components/common/Screen.tsx",
      lineNumber: 54,
      columnNumber: 36
    }, this) : this.props.children;
  }
}
function Screen({ strings, children }) {
  const text = useMemo(() => createText(strings), [strings]);
  useEffect(() => {
    void loadModule("local_extendednav/local/tips").then((module) => module.init());
  }, []);
  return /* @__PURE__ */ jsxDEV(TextContext, { value: text, children: /* @__PURE__ */ jsxDEV(ErrorBoundary, { children }, void 0, false, {
    fileName: "public/local/extendednav/js/esm/src/components/common/Screen.tsx",
    lineNumber: 70,
    columnNumber: 38
  }, this) }, void 0, false, {
    fileName: "public/local/extendednav/js/esm/src/components/common/Screen.tsx",
    lineNumber: 70,
    columnNumber: 12
  }, this);
}
__name(Screen, "Screen");
export {
  Screen as default
};
//# sourceMappingURL=Screen.dev.js.map
