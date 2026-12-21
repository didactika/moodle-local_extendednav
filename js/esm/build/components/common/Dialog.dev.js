var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
 * A dialog of Moodle with what React draws inside it. Moodle opens and closes it, keeps the focus in it and gives it back.
 *
 * @module     local_extendednav/components/common/Dialog
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Pending from "@moodle/lms/core/pending";
import { loadModule } from "../../moodle";
const HIDDEN = "modal:hidden";
const escape = /* @__PURE__ */ __name((text) => {
  const element = document.createElement("span");
  element.textContent = text;
  return element.innerHTML;
}, "escape");
const part = /* @__PURE__ */ __name((modal, name) => modal.getRoot()[0].querySelector(`[data-region="${name}"]`), "part");
function Dialog({ title, children, footer, trigger, onClose }) {
  const [modal, setModal] = useState(null);
  const closed = useRef(onClose);
  closed.current = onClose;
  const hasFooter = footer !== void 0;
  useEffect(() => {
    let created = null;
    let gone = false;
    const pending = new Pending("local_extendednav/dialog:create");
    const create = /* @__PURE__ */ __name(async () => {
      const Modal = await loadModule("core/modal");
      created = await Modal.create({
        title: escape(title),
        body: "",
        ...hasFooter ? { footer: "" } : {},
        returnElement: trigger
      });
      if (gone) {
        created.destroy();
        return;
      }
      created.getRoot().on(HIDDEN, () => {
        if (!gone) {
          closed.current();
        }
      });
      setModal(created);
    }, "create");
    void create().finally(() => pending.resolve());
    return () => {
      gone = true;
      created?.destroy();
    };
  }, [title, hasFooter, trigger]);
  useEffect(() => {
    if (!modal) {
      return;
    }
    const pending = new Pending("local_extendednav/dialog:open");
    const open = /* @__PURE__ */ __name(async () => {
      await modal.show();
      part(modal, "footer").querySelector('[data-action="cancel"]')?.focus();
    }, "open");
    void open().finally(() => pending.resolve());
  }, [modal]);
  return modal && /* @__PURE__ */ jsxDEV(Fragment, { children: [
    createPortal(children, part(modal, "body")),
    hasFooter && createPortal(footer, part(modal, "footer"))
  ] }, void 0, true, {
    fileName: "public/local/extendednav/js/esm/src/components/common/Dialog.tsx",
    lineNumber: 133,
    columnNumber: 21
  }, this);
}
__name(Dialog, "Dialog");
export {
  Dialog as default
};
//# sourceMappingURL=Dialog.dev.js.map
