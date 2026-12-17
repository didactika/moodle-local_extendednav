var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * The texts of a screen. The server sends them with the screen, so nothing is drawn without its words.
 *
 * @module     local_extendednav/text
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { createContext, useContext } from "react";
const createText = /* @__PURE__ */ __name((strings) => (name, value) => {
  const text = strings[name] ?? "";
  if (value === void 0) {
    return text;
  }
  if (typeof value === "object") {
    return Object.entries(value).reduce((result, [key, part]) => result.split(`{$a->${key}}`).join(String(part)), text);
  }
  return text.split("{$a}").join(String(value));
}, "createText");
const TextContext = createContext(createText({}));
const useText = /* @__PURE__ */ __name(() => useContext(TextContext), "useText");
export {
  TextContext,
  createText,
  useText
};
//# sourceMappingURL=text.dev.js.map
