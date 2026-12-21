var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * What the screens take from the AMD modules of Moodle: its toasts and its dialogs.
 *
 * @module     local_extendednav/moodle
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { requireAsync } from "@moodle/lms/core/amd";
const loadModule = /* @__PURE__ */ __name(async (name) => {
  const module = await requireAsync(name);
  return "default" in module ? module.default : module;
}, "loadModule");
const toast = /* @__PURE__ */ __name(async (message, type = "success") => {
  const module = await loadModule("core/toast");
  await module.add(message, { type, closeButton: true });
}, "toast");
const describeError = /* @__PURE__ */ __name((error) => {
  if (error !== null && typeof error === "object" && "message" in error && error.message) {
    return String(error.message);
  }
  return String(error);
}, "describeError");
export {
  describeError,
  loadModule,
  toast
};
//# sourceMappingURL=moodle.dev.js.map
