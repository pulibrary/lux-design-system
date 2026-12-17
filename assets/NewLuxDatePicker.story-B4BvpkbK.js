import { $t as ref, Et as mergeModels, Ft as openBlock, Jt as withCtx, Kt as useTemplateRef, Lt as renderList, Mt as onMounted, Ut as useId, Wt as useModel, _t as createSlots, bt as createVNode, ct as Fragment, ft as computed, gt as createElementBlock, in as toDisplayString, jt as onDeactivated, mt as createBlock, nn as normalizeClass, pt as createBaseVNode, qt as watch, yt as createTextVNode, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxIconBase_default } from "./LuxIconBase-CxIhAgmO.js";
import { t as LuxIconCalendar_default } from "./LuxIconCalendar-Dw__fM-W.js";
import { t as LuxInputText_default } from "./LuxInputText-CO3i5C09.js";
import { t as LuxInputButton_default } from "./LuxInputButton-Ca4RGDCX.js";
import { t as LuxDialog_default } from "./LuxDialog-Cw-moaur.js";
var PLACEHOLDER_SUNDAY = () => new Date(2026, 10, 1);
var PLACEHOLDER_YEAR = 2026;
function dayName(dayIndex, locale = "default") {
	const day = PLACEHOLDER_SUNDAY();
	day.setDate(day.getDate() + dayIndex);
	return day.toLocaleString(locale, { weekday: "short" });
}
/**
*
* @param integer monthIndex
* @param Intl.LocalesArgument locale (optional)
* @returns string
*/
function monthName(monthIndex, locale = "default") {
	return new Date(PLACEHOLDER_YEAR, monthIndex, 1).toLocaleString(locale, { month: "long" });
}
function toString(date) {
	return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
}
/**
*
* @param integer year
* @param integer monthIndex
* @returns an array of weeks in that month. Each week is an array of the
* days within that week.
*
*/
function weeks(year, monthIndex) {
	return integerRange(numberOfWeeksInMonth(year, monthIndex)).map((weekIndex) => week(year, monthIndex, weekIndex));
}
/**
*
* @param {Date} date
* @returns another Date.  If the input date is Sunday, return the input.
* If it is a different day of the week, return the previous Sunday.
*/
function firstDayOfWeek(date) {
	const earlier = clone(date);
	earlier.setDate(earlier.getDate() - earlier.getDay());
	return earlier;
}
/**
*
* @param {Date} date
* @returns another Date.  If the input date is Saturday, return the input.
* If it is a different day of the week, return the following Saturday.
*/
function lastDayOfWeek(date) {
	const later = clone(date);
	later.setDate(later.getDate() + (6 - later.getDay()));
	return later;
}
/**
* @param {Date} date
* @param {integer} number of days in future (positive) or past (negative) relative to the date provided
* @returns another Date.
*/
function plusDays(date, days) {
	const newDate = clone(date);
	newDate.setDate(newDate.getDate() + days);
	return newDate;
}
/**
* The date that is one month after the provided date.
*
* @param {Date} date
* @returns another Date.
*/
function plusOneMonth(date) {
	return changeMonthWithRounding(date, 1);
}
/**
* The date that is one month before the provided date.
*
* @param {Date} date
* @returns another Date.
*/
function minusOneMonth(date) {
	return changeMonthWithRounding(date, -1);
}
/**
* Handle the typical keyboard interactions that a user might make with a calendar widget
*
* @param {Function} currentDate - a function to retrieve the current date
* @param {Function} moveToDateBehavior - what should happen if the user moves to a different date without selecting it
* @param {Function} selectDateBehavior - what should happen if the user selects the current date
* @returns an event handler for Keydown behavior
*/
function keyboardNav(currentDate, moveToDateBehavior, selectDateBehavior) {
	return (event) => {
		switch (event.key) {
			case "ArrowDown":
				event.preventDefault();
				moveToDateBehavior(plusDays(currentDate(), 7));
				break;
			case "ArrowUp":
				event.preventDefault();
				moveToDateBehavior(plusDays(currentDate(), -7));
				break;
			case "ArrowRight":
				event.preventDefault();
				moveToDateBehavior(plusDays(currentDate(), 1));
				break;
			case "ArrowLeft":
				event.preventDefault();
				moveToDateBehavior(plusDays(currentDate(), -1));
				break;
			case "Enter":
			case " ":
				selectDateBehavior();
				break;
			case "Home":
				event.preventDefault();
				moveToDateBehavior(firstDayOfWeek(currentDate()));
				selectDateBehavior();
				break;
			case "End":
				event.preventDefault();
				moveToDateBehavior(lastDayOfWeek(currentDate()));
				selectDateBehavior();
				break;
			case "PageDown":
				event.preventDefault();
				if (event.getModifierState("Shift")) moveToDateBehavior(plusOneYear(currentDate()));
				else moveToDateBehavior(plusOneMonth(currentDate()));
				selectDateBehavior();
				break;
			case "PageUp":
				event.preventDefault();
				if (event.getModifierState("Shift")) moveToDateBehavior(minusOneYear(currentDate()));
				else moveToDateBehavior(minusOneMonth(currentDate()));
				selectDateBehavior();
		}
	};
}
function week(year, monthIndex, weekIndex) {
	return integerRange(7).map((dayOfWeek) => {
		const date = weekIndex * 7 + dayOfWeek - monthStartsOnDay(year, monthIndex) + 1;
		return validDate(year, monthIndex, date) ? date : null;
	});
}
function numberOfWeeksInMonth(year, monthIndex) {
	return Math.ceil((monthStartsOnDay(year, monthIndex) + lastDayOfMonth(year, monthIndex)) / 7);
}
function monthStartsOnDay(year, monthIndex) {
	return new Date(year, monthIndex, 1).getDay();
}
function lastDayOfMonth(year, monthIndex) {
	return new Date(year, monthIndex + 1, 0).getDate();
}
/**
* The date that is 12 months after the provided date.
*
* @param {Date} date
* @returns another Date.
*/
function plusOneYear(date) {
	return changeMonthWithRounding(date, 12);
}
/**
* The date that is 12 months before the provided date.
*
* @param {Date} date
* @returns another Date.
*/
function minusOneYear(date) {
	return changeMonthWithRounding(date, -12);
}
function integerRange(size) {
	return [...Array(size).keys()];
}
function validDate(year, monthIndex, date) {
	return date > 0 && date <= lastDayOfMonth(year, monthIndex);
}
function clone(date) {
	return new Date(date.getTime());
}
/**
* Add or subtract the desired number of months to the provided date.  If the desired month does not
* have as many days as the provided date's month, round down to the last day of the month
*
* @param {Date} date
* @param {Integer} number of months (can be positive for a future month or negative for a past month)
* @returns another Date.
*/
function changeMonthWithRounding(date, numberOfMonths) {
	const desiredMonth = date.getMonth() + numberOfMonths;
	const lastDateInDesiredMonth = new Date(date.getFullYear(), desiredMonth, lastDayOfMonth(date.getFullYear(), desiredMonth));
	const withoutRounding = clone(date);
	withoutRounding.setMonth(desiredMonth);
	return lastDateInDesiredMonth < withoutRounding ? lastDateInDesiredMonth : withoutRounding;
}
//#endregion
//#region src/components/_LuxCalendar.vue
var JANUARY = 0;
var DECEMBER = 11;
var _sfc_main$2 = {
	__name: "_LuxCalendar",
	props: /*@__PURE__*/ mergeModels({
		month: {
			type: Number,
			default: 7
		},
		year: {
			type: Number,
			default: 2026
		},
		/**
		* The locale to use for the calendar (e.g. en-US, cs-CZ).  If none is specified, use the user's browser default locale.
		*/
		locale: {
			type: String,
			default: "default"
		}
	}, {
		"modelValue": {},
		"modelModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels(["selected"], ["update:modelValue"]),
	setup(__props, { expose: __expose, emit: __emit }) {
		__expose();
		const props = __props;
		const emit = __emit;
		const selectedDate = useModel(__props, "modelValue");
		const currentMonth = ref(props.month);
		const currentYear = ref(props.year);
		const calendarWeeks = computed(() => weeks(currentYear.value, currentMonth.value));
		const monthLabel = computed(() => monthName(currentMonth.value, props.locale));
		const focusedDay = ref(selectedDate.value || (/* @__PURE__ */ new Date()).getDate());
		const keydownBehavior = keyboardNav(focusedAsDate, moveToDate, () => selectDay(focusedDay.value));
		onMounted(() => {
			document.addEventListener("keydown", keydownBehavior);
			setTimeout(() => dayRefs[focusedDay.value].value[0].focus());
		});
		onDeactivated(() => document.removeEventListener("keydown", keydownBehavior));
		const dayRefs = [...Array(32).keys()].map((day) => useTemplateRef(`day-${day}`));
		watch(focusedDay, (value) => {
			setTimeout(() => dayRefs[value].value[0].focus());
		});
		function previousMonth() {
			if (currentMonth.value == JANUARY) {
				currentMonth.value = DECEMBER;
				currentYear.value--;
			} else currentMonth.value--;
		}
		function nextMonth() {
			if (currentMonth.value == DECEMBER) {
				currentMonth.value = JANUARY;
				currentYear.value++;
			} else currentMonth.value++;
		}
		function selectDay(day) {
			selectedDate.value = day;
			emit("selected", new Date(currentYear.value, currentMonth.value, day));
		}
		function moveToDate(date) {
			currentYear.value = date.getFullYear();
			currentMonth.value = date.getMonth();
			focusedDay.value = date.getDate();
		}
		function focusedAsDate() {
			return new Date(currentYear.value, currentMonth.value, focusedDay.value);
		}
		function isToday(day) {
			const today = /* @__PURE__ */ new Date();
			return day === today.getDate() && currentMonth.value === today.getMonth() && currentYear.value === today.getFullYear();
		}
		function isSelected(day) {
			if (day) return day == selectedDate.value;
			else return false;
		}
		const idPrefix = useId();
		const __returned__ = {
			JANUARY,
			DECEMBER,
			props,
			emit,
			selectedDate,
			currentMonth,
			currentYear,
			calendarWeeks,
			monthLabel,
			focusedDay,
			keydownBehavior,
			dayRefs,
			previousMonth,
			nextMonth,
			selectDay,
			moveToDate,
			focusedAsDate,
			isToday,
			isSelected,
			idPrefix,
			monthId: `${idPrefix}-month`,
			get monthName() {
				return monthName;
			},
			get weeks() {
				return weeks;
			},
			get dayName() {
				return dayName;
			},
			get SUNDAY() {
				return 0;
			},
			get MONDAY() {
				return 1;
			},
			get TUESDAY() {
				return 2;
			},
			get WEDNESDAY() {
				return 3;
			},
			get THURSDAY() {
				return 4;
			},
			get FRIDAY() {
				return 5;
			},
			get SATURDAY() {
				return 6;
			},
			get keyboardNav() {
				return keyboardNav;
			},
			computed,
			onDeactivated,
			onMounted,
			ref,
			watch,
			useTemplateRef,
			useId,
			LuxInputButton: LuxInputButton_default
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
};
var _hoisted_1$1 = { class: "lux-calendar" };
var _hoisted_2 = { scope: "col" };
var _hoisted_3 = { scope: "col" };
var _hoisted_4 = { scope: "col" };
var _hoisted_5 = { scope: "col" };
var _hoisted_6 = { scope: "col" };
var _hoisted_7 = { scope: "col" };
var _hoisted_8 = { scope: "col" };
var _hoisted_9 = [
	"onClick",
	"role",
	"aria-label"
];
function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock(Fragment, null, [
		createVNode($setup["LuxInputButton"], {
			onButtonClicked: _cache[0] || (_cache[0] = ($event) => $setup.previousMonth()),
			type: "button",
			size: "small"
		}, {
			default: withCtx(() => [..._cache[2] || (_cache[2] = [createTextVNode("Previous month", -1)])]),
			_: 1
		}),
		createBaseVNode("span", { id: $setup.monthId }, toDisplayString($setup.monthLabel) + " " + toDisplayString($setup.currentYear), 1),
		createVNode($setup["LuxInputButton"], {
			onButtonClicked: _cache[1] || (_cache[1] = ($event) => $setup.nextMonth()),
			type: "button",
			size: "small"
		}, {
			default: withCtx(() => [..._cache[3] || (_cache[3] = [createTextVNode("Next month", -1)])]),
			_: 1
		}),
		createBaseVNode("table", _hoisted_1$1, [createBaseVNode("tbody", null, [createBaseVNode("tr", null, [
			createBaseVNode("th", _hoisted_2, toDisplayString($setup.dayName($setup.SUNDAY, $setup.props.locale)), 1),
			createBaseVNode("th", _hoisted_3, toDisplayString($setup.dayName($setup.MONDAY, $setup.props.locale)), 1),
			createBaseVNode("th", _hoisted_4, toDisplayString($setup.dayName($setup.TUESDAY, $setup.props.locale)), 1),
			createBaseVNode("th", _hoisted_5, toDisplayString($setup.dayName($setup.WEDNESDAY, $setup.props.locale)), 1),
			createBaseVNode("th", _hoisted_6, toDisplayString($setup.dayName($setup.THURSDAY, $setup.props.locale)), 1),
			createBaseVNode("th", _hoisted_7, toDisplayString($setup.dayName($setup.FRIDAY, $setup.props.locale)), 1),
			createBaseVNode("th", _hoisted_8, toDisplayString($setup.dayName($setup.SATURDAY, $setup.props.locale)), 1)
		]), (openBlock(true), createElementBlock(Fragment, null, renderList($setup.calendarWeeks, (week) => {
			return openBlock(), createElementBlock("tr", { key: week }, [(openBlock(true), createElementBlock(Fragment, null, renderList(week, (day) => {
				return openBlock(), createElementBlock("td", {
					onClick: ($event) => $setup.selectDay(day),
					key: day,
					class: normalizeClass({
						"lux-day": true,
						"lux-highlight-today": $setup.isToday(day),
						"lux-highlight-selected": $setup.isSelected(day)
					}),
					role: day ? "button" : null,
					"aria-label": day,
					"aria-describedby": $setup.monthId,
					tabindex: "-1",
					ref_for: true,
					ref: "day-" + day
				}, toDisplayString(day), 11, _hoisted_9);
			}), 128))]);
		}), 128))])])
	], 64);
}
var _LuxCalendar_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$2, [["render", _sfc_render$2], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/_LuxCalendar.vue"]]);
_sfc_main$2.__file = "src/components/_LuxCalendar.vue";
//#endregion
//#region src/components/NewLuxDatePicker.vue
var _sfc_main$1 = {
	__name: "NewLuxDatePicker",
	props: {
		id: String,
		name: String,
		label: String,
		/**
		* The locale to use for the calendar (e.g. en-US, cs-CZ).  If none is specified, use the user's browser default locale.
		*/
		locale: {
			type: String,
			default: "default"
		}
	},
	setup(__props, { expose: __expose }) {
		__expose();
		const props = __props;
		const dialog = useTemplateRef("dialog");
		const dateString = ref(toString(/* @__PURE__ */ new Date()));
		const backupInputId = useId();
		const inputId = computed(() => props.id || backupInputId);
		const dialogId = useId();
		function isOpen() {
			return Boolean(dialog.value?.isOpen());
		}
		function toggle() {
			if (isOpen()) dialog.value.close();
			else dialog.value.open();
		}
		function writeToInput(date) {
			dateString.value = toString(date);
		}
		const __returned__ = {
			props,
			dialog,
			dateString,
			backupInputId,
			inputId,
			dialogId,
			isOpen,
			toggle,
			writeToInput,
			LuxInputText: LuxInputText_default,
			LuxCalendar: _LuxCalendar_default,
			computed,
			ref,
			useId,
			useTemplateRef,
			get toString() {
				return toString;
			},
			LuxDialog: LuxDialog_default,
			LuxIconBase: LuxIconBase_default,
			LuxInputButton: LuxInputButton_default,
			LuxIconCalendar: LuxIconCalendar_default
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
};
var _hoisted_1 = { class: "lux-datepicker-input-group" };
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock(Fragment, null, [createBaseVNode("div", _hoisted_1, [createVNode($setup["LuxInputText"], {
		value: $setup.dateString,
		id: $setup.inputId,
		name: $setup.props.name,
		label: $setup.props.label
	}, null, 8, [
		"value",
		"id",
		"name",
		"label"
	]), createVNode($setup["LuxInputButton"], {
		type: "button",
		variation: "outline",
		currentColor: "black",
		onButtonClicked: _cache[0] || (_cache[0] = ($event) => $setup.toggle()),
		"aria-controls": $setup.dialogId,
		"aria-expanded": $setup.isOpen()
	}, {
		default: withCtx(() => [createVNode($setup["LuxIconBase"], {
			height: "14",
			width: "14",
			iconName: "toggle calendar"
		}, {
			default: withCtx(() => [createVNode($setup["LuxIconCalendar"])]),
			_: 1
		})]),
		_: 1
	}, 8, ["aria-controls", "aria-expanded"])]), createVNode($setup["LuxDialog"], {
		position: "inline",
		ref: "dialog",
		id: $setup.dialogId
	}, createSlots({
		default: withCtx(() => [createVNode($setup["LuxCalendar"], {
			onSelected: _cache[1] || (_cache[1] = ($event) => $setup.writeToInput($event)),
			locale: $props.locale
		}, null, 8, ["locale"])]),
		_: 2
	}, [$setup.props.label ? {
		name: "title",
		fn: withCtx(() => [createTextVNode(toDisplayString($setup.props.label), 1)]),
		key: "0"
	} : void 0]), 1032, ["id"])], 64);
}
var NewLuxDatePicker_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["render", _sfc_render$1], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/NewLuxDatePicker.vue"]]);
_sfc_main$1.__file = "src/components/NewLuxDatePicker.vue";
//#endregion
//#region src/components/NewLuxDatePicker.story.vue?vue&type=docs&index=0&lang.md
var NewLuxDatePicker_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;new-lux-date-picker label=\"Presentation date\">&#x3C;/new-lux-date-picker></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/NewLuxDatePicker.story.vue
var _sfc_main = {
	__name: "NewLuxDatePicker.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = { NewLuxDatePicker: NewLuxDatePicker_default };
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_Variant = resolveComponent("Variant");
	const _component_Story = resolveComponent("Story");
	return openBlock(), createBlock(_component_Story, {
		title: "NewLuxDatePicker",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [createVNode(_component_Variant, { title: "Presentation date" }, {
			default: withCtx(() => [createVNode($setup["NewLuxDatePicker"], { label: "Presentation date" })]),
			_: 1
		})]),
		_: 1
	});
}
if (typeof NewLuxDatePicker_story_vue_vue_type_docs_index_0_lang_default === "function") NewLuxDatePicker_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var NewLuxDatePicker_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/NewLuxDatePicker.story.vue"]]);
_sfc_main.__file = "src/components/NewLuxDatePicker.story.vue";
//#endregion
export { NewLuxDatePicker_story_default as default };
