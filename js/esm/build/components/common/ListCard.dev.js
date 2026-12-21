var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
 * The card of a list: what goes over the table, the table with its rows, its skeleton while it loads, and what takes its place
 * when there is nothing to show or it could not be loaded.
 *
 * @module     local_extendednav/components/common/ListCard
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useEffect } from "react";
import { useTableBox } from "../../hooks/useTableBox";
import { loadModule } from "../../moodle";
import { useText } from "../../text";
import { NoResults } from "./EmptyState";
import ErrorState from "./ErrorState";
import Pager from "./Pager";
const SKELETON_ROWS = 6;
const stageOf = /* @__PURE__ */ __name((answer, error, slow) => {
  if (slow) {
    return "loading";
  }
  if (error !== null) {
    return "failed";
  }
  if (answer === null) {
    return "loading";
  }
  return answer.total === 0 ? "empty" : "rows";
}, "stageOf");
function Heading({ name, label, className, sort }) {
  return /* @__PURE__ */ jsxDEV(
    "th",
    {
      scope: "col",
      className,
      "data-column": name,
      "data-sort": sort && name,
      "aria-sort": sort && (sort.direction === "asc" ? "ascending" : "descending"),
      children: sort ? /* @__PURE__ */ jsxDEV("button", { type: "button", className: "btn btn-link", onClick: sort.onToggle, children: label }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/components/common/ListCard.tsx",
        lineNumber: 111,
        columnNumber: 14
      }, this) : label
    },
    void 0,
    false,
    {
      fileName: "public/local/extendednav/js/esm/src/components/common/ListCard.tsx",
      lineNumber: 105,
      columnNumber: 12
    },
    this
  );
}
__name(Heading, "Heading");
function Skeleton({ columns }) {
  return Array.from({ length: SKELETON_ROWS }, (_, row) => /* @__PURE__ */ jsxDEV("tr", { "aria-hidden": "true", children: columns.map(({ name, className }) => /* @__PURE__ */ jsxDEV("td", { className, "data-column": name, children: /* @__PURE__ */ jsxDEV("span", { className: "placeholder" }, void 0, false, {
    fileName: "public/local/extendednav/js/esm/src/components/common/ListCard.tsx",
    lineNumber: 123,
    columnNumber: 13
  }, this) }, name, false, {
    fileName: "public/local/extendednav/js/esm/src/components/common/ListCard.tsx",
    lineNumber: 122,
    columnNumber: 45
  }, this)) }, row, false, {
    fileName: "public/local/extendednav/js/esm/src/components/common/ListCard.tsx",
    lineNumber: 121,
    columnNumber: 60
  }, this));
}
__name(Skeleton, "Skeleton");
function Instead({ failure, nothing, onRetry }) {
  return /* @__PURE__ */ jsxDEV(Fragment, { children: [
    /* @__PURE__ */ jsxDEV("div", { "data-region": "empty", hidden: !nothing, children: nothing }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/components/common/ListCard.tsx",
      lineNumber: 136,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { "data-region": "error", hidden: failure === null, children: failure !== null && /* @__PURE__ */ jsxDEV(ErrorState, { message: failure, onRetry }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/components/common/ListCard.tsx",
      lineNumber: 138,
      columnNumber: 34
    }, this) }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/components/common/ListCard.tsx",
      lineNumber: 137,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/extendednav/js/esm/src/components/common/ListCard.tsx",
    lineNumber: 135,
    columnNumber: 12
  }, this);
}
__name(Instead, "Instead");
function ListCard(props) {
  const { list, columns, toolbar, head } = props;
  const text = useText();
  const { answer, error, busy, slow, state, view } = list;
  const stage = stageOf(answer, error, slow);
  const nothing = stage === "empty";
  const covered = nothing || stage === "failed";
  const box = useTableBox(stage === "rows", view);
  useEffect(() => {
    void loadModule("local_extendednav/local/select_menu").then((module) => module.init());
  }, []);
  return /* @__PURE__ */ jsxDEV("div", { className: "card", children: [
    toolbar,
    head,
    /* @__PURE__ */ jsxDEV("div", { ref: box, className: "table-responsive", "data-region": "tablewrap", "aria-busy": busy || void 0, hidden: covered, children: /* @__PURE__ */ jsxDEV("table", { className: "table w-100", children: [
      /* @__PURE__ */ jsxDEV("caption", { className: "visually-hidden", children: props.caption }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/components/common/ListCard.tsx",
        lineNumber: 168,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV("thead", { children: /* @__PURE__ */ jsxDEV("tr", { children: columns.map((column) => /* @__PURE__ */ jsxDEV(Heading, { ...column }, column.name, false, {
        fileName: "public/local/extendednav/js/esm/src/components/common/ListCard.tsx",
        lineNumber: 170,
        columnNumber: 50
      }, this)) }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/components/common/ListCard.tsx",
        lineNumber: 170,
        columnNumber: 21
      }, this) }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/components/common/ListCard.tsx",
        lineNumber: 169,
        columnNumber: 17
      }, this),
      /* @__PURE__ */ jsxDEV("tbody", { children: stage === "loading" ? /* @__PURE__ */ jsxDEV(Skeleton, { columns }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/components/common/ListCard.tsx",
        lineNumber: 173,
        columnNumber: 44
      }, this) : props.rows }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/components/common/ListCard.tsx",
        lineNumber: 172,
        columnNumber: 17
      }, this)
    ] }, void 0, true, {
      fileName: "public/local/extendednav/js/esm/src/components/common/ListCard.tsx",
      lineNumber: 167,
      columnNumber: 13
    }, this) }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/components/common/ListCard.tsx",
      lineNumber: 166,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV(
      Instead,
      {
        failure: stage === "failed" ? error : null,
        nothing: nothing && (props.filtered ? /* @__PURE__ */ jsxDEV(NoResults, { onClear: props.onClear }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/common/ListCard.tsx",
          lineNumber: 179,
          columnNumber: 51
        }, this) : props.empty),
        onRetry: () => void list.reload()
      },
      void 0,
      false,
      {
        fileName: "public/local/extendednav/js/esm/src/components/common/ListCard.tsx",
        lineNumber: 177,
        columnNumber: 9
      },
      this
    ),
    !covered && answer !== null && (props.foot ?? /* @__PURE__ */ jsxDEV(
      Pager,
      {
        page: state.page,
        perpage: state.perpage,
        total: answer.total,
        onChange: (changes) => void list.update(changes)
      },
      void 0,
      false,
      {
        fileName: "public/local/extendednav/js/esm/src/components/common/ListCard.tsx",
        lineNumber: 182,
        columnNumber: 56
      },
      this
    )),
    /* @__PURE__ */ jsxDEV("span", { className: "visually-hidden", role: "status", children: busy && slow && text("moodle:loading") }, void 0, false, {
      fileName: "public/local/extendednav/js/esm/src/components/common/ListCard.tsx",
      lineNumber: 188,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/extendednav/js/esm/src/components/common/ListCard.tsx",
    lineNumber: 163,
    columnNumber: 12
  }, this);
}
__name(ListCard, "ListCard");
export {
  ListCard as default
};
//# sourceMappingURL=ListCard.dev.js.map
