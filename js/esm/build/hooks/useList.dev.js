var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * A list that loads its pages from a web service. Its state is kept in the address, only the answer to the last question is
 * drawn, and a page past the end, after rows went away, goes back to the last one that has rows.
 *
 * @module     local_extendednav/hooks/useList
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Pending from "@moodle/lms/core/pending";
import { readState, writeState } from "../lib/address";
import { pageRange } from "../lib/paging";
import { describeError } from "../moodle";
const SKELETON_DELAY = 300;
const SEARCH_DELAY = 300;
const useList = /* @__PURE__ */ __name((defaults, load) => {
  const [state, setState] = useState(() => readState(window.location.search, defaults));
  const [drawn, setDrawn] = useState({ answer: null, view: "", error: null });
  const [busy, setBusy] = useState(true);
  const [slow, setSlow] = useState(false);
  const [typed, setTyped] = useState(state.search);
  const current = useRef(state);
  const loader = useRef(load);
  loader.current = load;
  const asked = useRef(0);
  const typing = useRef(null);
  const change = useCallback((next) => {
    current.current = next;
    setState(next);
    window.history.replaceState(window.history.state, "", writeState(window.location.href, next, defaults));
  }, [defaults]);
  const reload = useCallback(async () => {
    const ticket = ++asked.current;
    const pending = new Pending("local_extendednav/list:load");
    const skeleton = window.setTimeout(() => setSlow(true), SKELETON_DELAY);
    setBusy(true);
    const draw = /* @__PURE__ */ __name((changes) => flushSync(() => {
      setDrawn((before) => ({ ...before, ...changes }));
      setBusy(false);
      setSlow(false);
    }), "draw");
    try {
      const asking = current.current;
      const answer = await loader.current(asking);
      if (ticket !== asked.current) {
        return null;
      }
      const { lastpage } = pageRange(asking.page, asking.perpage, answer.total);
      if (asking.page > lastpage) {
        change({ ...asking, page: lastpage });
        return await reload();
      }
      draw({ answer, view: JSON.stringify(asking), error: null });
      return answer;
    } catch (error) {
      if (ticket === asked.current) {
        draw({ error: describeError(error) });
      }
      return null;
    } finally {
      window.clearTimeout(skeleton);
      pending.resolve();
    }
  }, [change]);
  const stopTyping = useCallback(() => {
    if (typing.current) {
      window.clearTimeout(typing.current.timer);
      typing.current.pending.resolve();
      typing.current = null;
    }
  }, []);
  const update = useCallback((changes) => {
    if (changes.search !== void 0) {
      stopTyping();
      setTyped(changes.search);
    }
    change({ ...current.current, page: 0, ...changes });
    return reload();
  }, [change, reload, stopTyping]);
  const search = useCallback((value) => {
    stopTyping();
    if (value.trim() !== current.current.search) {
      change({ ...current.current, page: 0, search: value.trim() });
      void reload();
    }
  }, [change, reload, stopTyping]);
  const type = useCallback((value) => {
    stopTyping();
    setTyped(value);
    typing.current = {
      timer: window.setTimeout(() => search(value), SEARCH_DELAY),
      pending: new Pending("local_extendednav/list:search")
    };
  }, [search, stopTyping]);
  useEffect(() => {
    void reload();
    return stopTyping;
  }, [reload, stopTyping]);
  return { state, ...drawn, busy, slow, typed, type, searchNow: /* @__PURE__ */ __name(() => search(typed), "searchNow"), update, reload };
}, "useList");
export {
  useList
};
//# sourceMappingURL=useList.dev.js.map
