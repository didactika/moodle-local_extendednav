var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * The periods a list is filtered by, as a date field writes the days: year-month-day.
 *
 * @module     local_extendednav/lib/dates
 * @copyright  2026 Didactika.org
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
const PRESETS = ["today", "week", "month", "last30"];
const iso = /* @__PURE__ */ __name((date) => [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-"), "iso");
const presetPeriod = /* @__PURE__ */ __name((preset, today = /* @__PURE__ */ new Date()) => {
  const back = /* @__PURE__ */ __name((days) => new Date(today.getFullYear(), today.getMonth(), today.getDate() - days), "back");
  const first = {
    today,
    week: back(6),
    month: new Date(today.getFullYear(), today.getMonth(), 1),
    last30: back(29)
  }[preset];
  return { datefrom: iso(first), dateto: iso(today) };
}, "presetPeriod");
const findPreset = /* @__PURE__ */ __name(({ datefrom, dateto }, today = /* @__PURE__ */ new Date()) => PRESETS.find((preset) => {
  const days = presetPeriod(preset, today);
  return days.datefrom === datefrom && days.dateto === dateto;
}), "findPreset");
const changeDay = /* @__PURE__ */ __name((period, change) => {
  const next = { ...period, ...change };
  if (next.datefrom === "" || next.dateto === "" || next.datefrom <= next.dateto) {
    return next;
  }
  const day = change.datefrom ?? change.dateto ?? "";
  return { datefrom: day, dateto: day };
}, "changeDay");
export {
  PRESETS,
  changeDay,
  findPreset,
  presetPeriod
};
//# sourceMappingURL=dates.dev.js.map
