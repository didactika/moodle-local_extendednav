var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * The list of the nodes of a navigation with what is done in it: selecting them, showing, hiding and deleting them, and giving them
 * another order. What needs an answer first is a question, which the page shows in a dialog.
 *
 * @module     local_extendednav/hooks/useNodes
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useRef, useState } from "react";
import Pending from "@moodle/lms/core/pending";
import { ACTIONS } from "../lib/nodes";
import { describeError, toast } from "../moodle";
import { deleteNodes, discoverNodes, getNodes, moveNode, placeNodes, resetOrder, setVisibility } from "../repository";
import { useText } from "../text";
import { useList } from "./useList";
const DEFAULTS = { search: "", status: "", origin: "", restriction: "", parent: "", page: 0, perpage: 0 };
const DELETE = { title: "delete_nodes_title", text: "delete_nodes_text", button: "moodle:delete" };
const RESET = { title: "reset_nodes_title", text: "reset_nodes_text", button: "reset" };
const useNodes = /* @__PURE__ */ __name(({ menu, contextid, tree, canrestrict, sample }) => {
  const text = useText();
  const scope = { menu, contextid };
  const root = useRef(null);
  const [selected, setSelected] = useState(/* @__PURE__ */ new Set());
  const [question, setQuestion] = useState(null);
  const list = useList(DEFAULTS, ({ status, parent, ...state }) => getNodes({
    ...scope,
    ...state,
    visibility: status,
    parent: tree ? parent : "",
    page: 0,
    perpage: 0
  }));
  const rows = list.answer?.rows ?? [];
  const selectable = rows.filter((row) => !row.virtual);
  const clearSelection = /* @__PURE__ */ __name(() => setSelected(/* @__PURE__ */ new Set()), "clearSelection");
  const removing = contextid === 0 ? DELETE : RESET;
  const words = {
    show: { title: "show_nodes_title", text: "show_nodes_text", button: "moodle:show" },
    hide: { title: "hide_nodes_title", text: "hide_nodes_text", button: "moodle:hide" },
    "delete": removing
  };
  const attempt = /* @__PURE__ */ __name(async (task) => {
    const pending = new Pending("local_extendednav/manage:change");
    try {
      void toast(await task());
    } catch (error) {
      void toast(describeError(error), "danger");
    } finally {
      pending.resolve();
    }
  }, "attempt");
  const run = /* @__PURE__ */ __name(async (action, nodekeys, options = {}) => {
    if (action === "delete") {
      await deleteNodes(scope, nodekeys);
    } else {
      const option = /* @__PURE__ */ __name((key) => key in options ? Number(options[key]) : -1, "option");
      await setVisibility(scope, {
        nodekeys,
        visibility: action === "show" ? 1 : 0,
        hideadmins: option("hideadmins"),
        blockaccess: option("blockaccess")
      });
    }
    await list.reload();
    clearSelection();
    return text("nodes_changed", nodekeys.length);
  }, "run");
  const hideSwitches = /* @__PURE__ */ __name((reached) => {
    if (!canrestrict) {
      return [];
    }
    const switches = [{
      key: "hideadmins",
      label: text("hide_nodes_admins"),
      help: text("hide_nodes_admins_help"),
      checked: menu === "admin"
    }];
    if (reached.some((row) => row.blockable)) {
      switches.push({
        key: "blockaccess",
        label: text("hide_nodes_block"),
        help: text("hide_nodes_block_help"),
        checked: false
      });
    }
    return switches;
  }, "hideSwitches");
  const act = /* @__PURE__ */ __name((action, targets, trigger) => {
    const { allowed, icon, tone } = ACTIONS[action];
    const reached = targets.filter((row) => row[allowed]);
    const subject = reached.length === 1 ? reached[0].title : text("nodes_count_label", reached.length);
    setQuestion({
      title: text(words[action].title, subject),
      text: text(words[action].text),
      button: text(words[action].button),
      icon,
      tone,
      switches: action === "hide" ? hideSwitches(reached) : [],
      skipped: targets.filter((row) => !row[allowed]).map((row) => row.title),
      trigger,
      action: /* @__PURE__ */ __name(async (options) => {
        void toast(await run(action, reached.map((row) => row.nodekey), options));
      }, "action")
    });
  }, "act");
  const move = /* @__PURE__ */ __name(async (row, direction) => {
    await attempt(async () => {
      await moveNode(scope, row.nodekey, direction);
      await list.reload();
      return text("nodes_changed", 1);
    });
    root.current?.querySelector(`[data-region="handle"][data-key="${row.nodekey}"]`)?.focus();
  }, "move");
  return {
    list,
    root,
    rows,
    selected,
    selectable,
    chosen: selectable.filter((row) => selected.has(row.nodekey)),
    removing,
    question,
    closeQuestion: /* @__PURE__ */ __name(() => setQuestion(null), "closeQuestion"),
    select: /* @__PURE__ */ __name((row, on) => setSelected((before) => {
      const after = new Set(before);
      if (on) {
        after.add(row.nodekey);
      } else {
        after.delete(row.nodekey);
      }
      return after;
    }), "select"),
    selectAll: /* @__PURE__ */ __name((on) => setSelected(new Set(on ? selectable.map((row) => row.nodekey) : [])), "selectAll"),
    // What was selected is of the list as it was, so another view of it forgets it.
    update: /* @__PURE__ */ __name((changes) => {
      clearSelection();
      void list.update(changes);
    }, "update"),
    type: /* @__PURE__ */ __name((value) => {
      clearSelection();
      list.type(value);
    }, "type"),
    act,
    // Showing a node only takes it back: it asks nothing.
    show: /* @__PURE__ */ __name((row) => void attempt(() => run("show", [row.nodekey])), "show"),
    move: /* @__PURE__ */ __name((row, direction) => void move(row, direction), "move"),
    place: /* @__PURE__ */ __name((keys, before, after) => void attempt(async () => {
      await placeNodes(scope, keys, before, after);
      await list.reload();
      return text("nodes_changed", keys.length);
    }), "place"),
    // The page is loaded in the background, which records the nodes it shows, and the list is drawn again.
    findNodes: /* @__PURE__ */ __name(() => attempt(async () => {
      await fetch(sample, { credentials: "same-origin" });
      const answer = await list.reload();
      return text("nodes_found", answer?.total ?? 0);
    }), "findNodes"),
    // The most recent activities of the kind are looked at for the items of their navigation.
    discover: /* @__PURE__ */ __name(() => attempt(async () => {
      const { activities, found } = await discoverNodes(menu);
      await list.reload();
      return activities ? text("discover_done", { activities, found }) : text("discover_none");
    }), "discover"),
    askOrder: /* @__PURE__ */ __name((trigger) => setQuestion({
      title: text("order_reset_title"),
      text: text("order_reset_text"),
      button: text("reset"),
      icon: "e/undo",
      trigger,
      action: /* @__PURE__ */ __name(async () => {
        await resetOrder(scope);
        await list.reload();
        void toast(text("saved"));
      }, "action")
    }), "askOrder")
  };
}, "useNodes");
export {
  useNodes
};
//# sourceMappingURL=useNodes.dev.js.map
