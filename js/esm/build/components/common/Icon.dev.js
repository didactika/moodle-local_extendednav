var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * An icon of Moodle, as the theme draws it.
 *
 * @module     local_extendednav/components/common/Icon
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { imageUrl } from "@moodle/lms/core/url";
import { useText } from "../../text";
const drawn = /* @__PURE__ */ new Map();
const read = /* @__PURE__ */ __name((html) => {
  let icon = drawn.get(html);
  if (!icon) {
    const element = new DOMParser().parseFromString(html, "text/html").body.firstElementChild;
    icon = { className: element?.getAttribute("class") ?? "icon", src: element?.getAttribute("src") ?? null };
    drawn.set(html, icon);
  }
  return icon;
}, "read");
function Icon({ name, component = "core" }) {
  const text = useText();
  const html = text(`pix:${component}/${name}`);
  const { className, src } = html ? read(html) : { className: "icon", src: imageUrl(name, component) };
  return src === null ? /* @__PURE__ */ jsxDEV("i", { className, "aria-hidden": "true" }, void 0, false, {
    fileName: "public/local/extendednav/js/esm/src/components/common/Icon.tsx",
    lineNumber: 63,
    columnNumber: 11
  }, this) : /* @__PURE__ */ jsxDEV("img", { className, src, alt: "", "aria-hidden": "true" }, void 0, false, {
    fileName: "public/local/extendednav/js/esm/src/components/common/Icon.tsx",
    lineNumber: 64,
    columnNumber: 11
  }, this);
}
__name(Icon, "Icon");
export {
  Icon as default
};
//# sourceMappingURL=Icon.dev.js.map
