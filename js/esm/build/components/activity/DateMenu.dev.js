var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
 * The menu that filters the activity log by its dates: the usual periods and, under them, the first and the last day.
 *
 * @module     local_extendednav/components/activity/DateMenu
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useId } from "react";
import { changeDay, findPreset, presetPeriod, PRESETS, today } from "../../lib/dates";
import { useText } from "../../text";
import Menu from "../common/Menu";
const describe = /* @__PURE__ */ __name((period, text, timezone) => {
  const { datefrom, dateto } = period;
  const preset = findPreset(period, today(timezone));
  if (preset) {
    return text(`filter_date_${preset}`);
  }
  if (datefrom && dateto) {
    return text("filter_date_range", { from: datefrom, to: dateto });
  }
  if (datefrom) {
    return text("filter_date_since", datefrom);
  }
  return dateto ? text("filter_date_until", dateto) : text("activity_filter_date");
}, "describe");
function DateMenu({ period, timezone, onChange }) {
  const text = useText();
  const id = useId();
  const days = [
    { name: "datefrom", label: text("activity_from") },
    { name: "dateto", label: text("activity_to") }
  ];
  return /* @__PURE__ */ jsxDEV(
    Menu,
    {
      name: "date",
      label: text("activity_filter_date"),
      button: /* @__PURE__ */ jsxDEV("span", { "data-region": "menu-label", children: describe(period, text, timezone) }, void 0, false, {
        fileName: "public/local/extendednav/js/esm/src/components/activity/DateMenu.tsx",
        lineNumber: 74,
        columnNumber: 17
      }, this),
      active: period.datefrom !== "" || period.dateto !== "",
      onClear: () => onChange({ datefrom: "", dateto: "" }),
      children: (close) => /* @__PURE__ */ jsxDEV(Fragment, { children: [
        PRESETS.map((preset) => /* @__PURE__ */ jsxDEV(
          "button",
          {
            type: "button",
            className: "dropdown-item",
            "data-preset": preset,
            onClick: () => {
              close();
              onChange(presetPeriod(preset, today(timezone)));
            },
            children: text(`filter_date_${preset}`)
          },
          preset,
          false,
          {
            fileName: "public/local/extendednav/js/esm/src/components/activity/DateMenu.tsx",
            lineNumber: 79,
            columnNumber: 38
          },
          this
        )),
        /* @__PURE__ */ jsxDEV("span", { className: "dropdown-divider d-block" }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/activity/DateMenu.tsx",
          lineNumber: 89,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "d-flex gap-2 px-3 pt-1 pb-2", children: days.map(({ name, label }) => /* @__PURE__ */ jsxDEV("span", { className: "d-block flex-fill", children: [
          /* @__PURE__ */ jsxDEV("label", { className: "small mb-1", htmlFor: `${id}-${name}`, children: label }, void 0, false, {
            fileName: "public/local/extendednav/js/esm/src/components/activity/DateMenu.tsx",
            lineNumber: 92,
            columnNumber: 21
          }, this),
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              className: "form-control form-control-sm",
              type: "date",
              id: `${id}-${name}`,
              name,
              value: period[name],
              onChange: (event) => onChange(changeDay(period, { [name]: event.target.value }))
            },
            void 0,
            false,
            {
              fileName: "public/local/extendednav/js/esm/src/components/activity/DateMenu.tsx",
              lineNumber: 93,
              columnNumber: 21
            },
            this
          )
        ] }, name, true, {
          fileName: "public/local/extendednav/js/esm/src/components/activity/DateMenu.tsx",
          lineNumber: 91,
          columnNumber: 46
        }, this)) }, void 0, false, {
          fileName: "public/local/extendednav/js/esm/src/components/activity/DateMenu.tsx",
          lineNumber: 90,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "public/local/extendednav/js/esm/src/components/activity/DateMenu.tsx",
        lineNumber: 78,
        columnNumber: 21
      }, this)
    },
    void 0,
    false,
    {
      fileName: "public/local/extendednav/js/esm/src/components/activity/DateMenu.tsx",
      lineNumber: 71,
      columnNumber: 12
    },
    this
  );
}
__name(DateMenu, "DateMenu");
export {
  DateMenu as default
};
//# sourceMappingURL=DateMenu.dev.js.map
