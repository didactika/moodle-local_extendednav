var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * The box of the table of a list: it takes the height the window leaves it, its columns stay still whatever the table holds, and
 * another view of the list starts at its first row.
 *
 * @module     local_extendednav/hooks/useTableBox
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
const LEAST = 288;
const ROOM = 24;
const fitHeight = /* @__PURE__ */ __name((box) => {
  const card = box.closest(".card");
  if (!card || box.hidden) {
    return;
  }
  const { top, bottom } = box.getBoundingClientRect();
  const below = Math.max(0, card.getBoundingClientRect().bottom - bottom);
  card.style.setProperty("--dd-table-h", `${Math.max(LEAST, window.innerHeight - (top + window.scrollY) - below - ROOM)}px`);
  card.style.setProperty("--dd-foot-h", `${below}px`);
}, "fitHeight");
const useTableBox = /* @__PURE__ */ __name((drawn, view) => {
  const ref = useRef(null);
  const measured = useRef(null);
  const keepColumns = useCallback(() => {
    const box = ref.current;
    const table = box?.querySelector("table");
    if (!box || !table || box.hidden || measured.current !== null && Math.abs(measured.current - box.clientWidth) <= 1) {
      return;
    }
    const heads = Array.from(table.tHead?.rows[0]?.cells ?? []);
    table.style.tableLayout = "";
    heads.forEach((head) => {
      head.style.width = "";
    });
    const widths = heads.map((head) => head.getBoundingClientRect().width);
    heads.forEach((head, index) => {
      head.style.width = `${widths[index]}px`;
    });
    table.style.tableLayout = "fixed";
    measured.current = box.clientWidth;
  }, []);
  useLayoutEffect(() => {
    if (drawn) {
      keepColumns();
    }
  });
  useLayoutEffect(() => {
    if (ref.current) {
      ref.current.scrollTop = 0;
    }
  }, [view]);
  useEffect(() => {
    const fit = /* @__PURE__ */ __name(() => {
      if (ref.current) {
        fitHeight(ref.current);
        if (measured.current !== null) {
          keepColumns();
        }
      }
    }, "fit");
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(document.body);
    const card = ref.current?.closest(".card");
    if (card) {
      observer.observe(card);
    }
    window.addEventListener("resize", fit);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, [keepColumns]);
  return ref;
}, "useTableBox");
export {
  useTableBox
};
//# sourceMappingURL=useTableBox.dev.js.map
