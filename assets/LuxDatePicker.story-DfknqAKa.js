import { $t as ref, Dt as mergeProps, Ft as openBlock, Jt as withCtx, Vt as toHandlers, bt as createVNode, ft as computed, gt as createElementBlock, ht as createCommentVNode, mt as createBlock, nn as normalizeClass, t as DatePicker, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxInputText_default } from "./LuxInputText-CO3i5C09.js";
//#region src/components/LuxDatePicker.vue
var _sfc_main$1 = /*@__PURE__*/ Object.assign({ name: "LuxDatePicker" }, {
	__name: "LuxDatePicker",
	props: {
		/**
		* Allows for a single date or a date range to be selected. Possible values are: `single, range`.
		*/
		mode: {
			type: String,
			default: "single",
			validator: (value) => {
				return value.match(/(single|range)/);
			}
		},
		/**
		* The label of the form input field.
		*/
		label: {
			type: String,
			default: ""
		},
		/**
		* Unique identifier of the form input field.
		*/
		id: {
			type: String,
			default: "",
			required: true
		},
		/**
		* The name attribute for the form input field.
		*/
		name: {
			type: String,
			default: "",
			required: true
		},
		/**
		* The width of the form input field.
		* `auto, expand`
		*/
		width: {
			type: String,
			default: "auto",
			validator: (value) => {
				return value.match(/(auto|expand)/);
			}
		},
		/**
		* Sets the size of the input area `small, medium, large`
		*/
		size: {
			type: String,
			default: "medium",
			validator: (value) => {
				return value.match(/(small|medium|large)/);
			}
		},
		/**
		* Whether the form input field is required or not.
		* `true, false`
		*/
		required: {
			type: Boolean,
			default: false
		},
		/**
		* Placeholder text to display
		*/
		placeholder: {
			type: String,
			default: ""
		},
		/**
		* defaultDate offers a way to add data that may already exist for the field when `mode='single'`.
		* It takes the form of a Javascript Date object.
		* Example: `:defaultDate="new Date(2019, 05, 01)"`
		*/
		defaultDate: {
			type: Date,
			default: null,
			required: false
		},
		/**
		* defaultDates offer a way to add data that may already exist for the field when `mode='range'`.
		* It takes the form of an Object containing two properties (start and,
		* optionally, end date) with values that are Javascript date objects.
		* Example: `:defaultDates="{ start: new Date(2019, 05, 01), end: new Date(2019, 05, 02)}"`
		*/
		defaultDates: {
			type: Object,
			default: null,
			required: false
		},
		/**
		* Disable dates using the date object or date range format. This example makes the
		* month of June 2019 selectable, but nothing else: `[{ start: null, end: new Date(2019, 05, 01)}, { start: new Date(2019, 05, 30), end: null }]`
		* Note: In Javascript, months start at zero, which is why 05 = June.
		*/
		disabledDates: {
			type: Array,
			default: null,
			required: false
		},
		/**
		* Highlight PUL holidays using an array of strings in YYYY-MM-DD format. Example: ["2019-11-28","2019-11-29"]
		*/
		holidays: {
			type: Array,
			default: null,
			required: false
		},
		/**
		* The helper text a user should get.
		*/
		helper: {
			type: String,
			default: ""
		},
		icon: {
			type: String,
			default: ""
		},
		components: { LuxInputText: LuxInputText_default }
	},
	emits: ["updateInput", "updateRangeInput"],
	setup(__props, { expose: __expose, emit: __emit }) {
		__expose();
		/**
		* Date Pickers allow users to select a valid date or date range as a text input field value.
		* The LUX DatePicker uses [vCalendar](https://vcalendar.io/) and can be modified to support
		* existing vCalendar functionality.
		*/
		const props = __props;
		const emit = __emit;
		const date = ref(props.defaultDate);
		const range = ref(props.defaultDates);
		const attributes = ref([{
			bar: {
				color: "red",
				class: "lux-holiday-highlight"
			},
			dates: props.holidays,
			popover: { label: "Official PUL Holiday" }
		}]);
		const formattedRange = computed({
			get() {
				return !range.value ? "" : `${formatStart()} - ${formatEnd()}`;
			},
			set(newValue) {
				updateRangeInput(newValue);
			}
		});
		function calendarClosedSingle(value) {
			if (date.value && isValidFormat(date.value.toLocaleDateString("en-US"))) {
				const dateAsText = date.value.toLocaleDateString("en-US");
				emit("updateInput", dateAsText);
			}
		}
		function calendarClosedRange(value) {
			if (range.value && isValidFormat(range.value.start.toLocaleDateString("en-US")) && isValidFormat(range.value.end.toLocaleDateString("en-US"))) {
				const rangeAsText = formatStart() + " - " + formatEnd();
				emit("updateRangeInput", rangeAsText);
			}
		}
		function formatEnd() {
			if (range.value.hasOwnProperty("end")) return range.value.end.toLocaleDateString("en-US");
		}
		function formatStart() {
			if (range.value.hasOwnProperty("start")) return range.value.start.toLocaleDateString("en-US");
		}
		function parseDate(value) {
			if (value.includes("/")) {
				const d = value.split("/");
				return /* @__PURE__ */ new Date(d[2] + "-" + d[0] + "-" + d[1]);
			}
		}
		function updateInput(value) {
			if (isValidFormat(value)) {
				if (value.trim().length === 0) date.value = null;
				else date.value = parseDate(value);
				emit("updateInput", value);
			}
		}
		function updateRangeInput(value) {
			if (stringSeemsLikeDateRange(value)) {
				const r = value.split(" - ");
				if (isValidFormat(r[0]) && isValidFormat(r[1])) {
					if (!range.value) range.value = {};
					range.value = {
						start: parseDate(r[0]),
						end: parseDate(r[1])
					};
					range.value.end = parseDate(r[1]);
					emit("updateRangeInput", value);
				}
			}
		}
		function isValidFormat(d) {
			if (d.trim().length === 0) return true;
			return /^\d{1,2}\/\d{1,2}\/\d{4}$/.test(d);
		}
		function stringSeemsLikeDateRange(possibleRange) {
			return possibleRange.includes(" - ") && !possibleRange.endsWith(" - ");
		}
		const __returned__ = {
			props,
			emit,
			date,
			range,
			attributes,
			formattedRange,
			calendarClosedSingle,
			calendarClosedRange,
			formatEnd,
			formatStart,
			parseDate,
			updateInput,
			updateRangeInput,
			isValidFormat,
			stringSeemsLikeDateRange,
			get DatePicker() {
				return DatePicker;
			},
			ref,
			computed,
			LuxInputText: LuxInputText_default
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("div", { class: normalizeClass([
		"lux-date-picker",
		"lux-stack",
		$props.size
	]) }, [$props.mode == "single" ? (openBlock(), createBlock($setup["DatePicker"], {
		key: 0,
		mode: "single",
		"disabled-dates": $props.disabledDates,
		"update-on-input": true,
		attributes: $setup.attributes,
		modelValue: $setup.date,
		"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.date = $event),
		onPopoverDidDisappear: _cache[1] || (_cache[1] = ($event) => $setup.calendarClosedSingle($event))
	}, {
		default: withCtx(({ inputValue, inputEvents }) => [createVNode($setup["LuxInputText"], mergeProps({
			id: $props.id,
			label: $props.label,
			name: $props.name,
			required: $props.required,
			width: $props.width,
			size: $props.size
		}, toHandlers(inputEvents), {
			value: inputValue,
			placeholder: $props.placeholder,
			helper: $props.helper,
			icon: $props.icon
		}), null, 16, [
			"id",
			"label",
			"name",
			"required",
			"width",
			"size",
			"value",
			"placeholder",
			"helper",
			"icon"
		])]),
		_: 1
	}, 8, [
		"disabled-dates",
		"attributes",
		"modelValue"
	])) : createCommentVNode("v-if", true), $props.mode == "range" ? (openBlock(), createBlock($setup["DatePicker"], {
		key: 1,
		"disabled-dates": $props.disabledDates,
		"update-on-input": true,
		attributes: $setup.attributes,
		modelValue: $setup.range,
		"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.range = $event),
		modelModifiers: { range: true },
		onPopoverDidDisappear: _cache[4] || (_cache[4] = ($event) => $setup.calendarClosedRange($event))
	}, {
		default: withCtx(({ inputEvents }) => [createVNode($setup["LuxInputText"], mergeProps({
			id: $props.id,
			label: $props.label,
			name: $props.name,
			width: $props.width,
			size: $props.size,
			required: $props.required
		}, toHandlers(inputEvents.start), {
			value: $setup.formattedRange,
			"onUpdate:value": _cache[2] || (_cache[2] = ($event) => $setup.formattedRange = $event),
			placeholder: $props.placeholder,
			helper: $props.helper,
			icon: $props.icon
		}), null, 16, [
			"id",
			"label",
			"name",
			"width",
			"size",
			"required",
			"value",
			"placeholder",
			"helper",
			"icon"
		])]),
		_: 1
	}, 8, [
		"disabled-dates",
		"attributes",
		"modelValue"
	])) : createCommentVNode("v-if", true)], 2);
}
var LuxDatePicker_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["render", _sfc_render$1], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxDatePicker.vue"]]);
_sfc_main$1.__file = "src/components/LuxDatePicker.vue";
//#endregion
//#region src/components/LuxDatePicker.story.vue?vue&type=docs&index=0&lang.md
var LuxDatePicker_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;lux-date-picker id=\"dateRange\" name=\"daterange\" label=\"Date Range\" helper=\"Please enter both start and end dates.\" mode=\"range\" :disabled-dates=\"[{ start: null, end: new Date(2019, 5, 1)}, { start: new Date(), end: null }]\"  placeholder=\"01/10/2020\" /></span></span>\n<span class=\"line\"><span>&#x3C;lux-date-picker id=\"today\" name=\"today\" label=\"Today's Date\" mode=\"single\" :holidays=\"['2020-02-20','2020-02-21']\" :defaultDate=\"new Date()\" /></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/LuxDatePicker.story.vue
var _sfc_main = {
	__name: "LuxDatePicker.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = { LuxDatePicker: LuxDatePicker_default };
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
		title: "LuxDatePicker",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [createVNode(_component_Variant, { title: "dateRange" }, {
			default: withCtx(() => [createVNode($setup["LuxDatePicker"], {
				id: "dateRange",
				name: "daterange",
				label: "Date Range",
				helper: "Please enter both start and end dates.",
				mode: "range",
				"disabled-dates": [{
					start: null,
					end: new Date(2019, 5, 1)
				}, {
					start: /* @__PURE__ */ new Date(),
					end: null
				}],
				placeholder: "01/10/2020"
			}, null, 8, ["disabled-dates"])]),
			_: 1
		}), createVNode(_component_Variant, { title: "today" }, {
			default: withCtx(() => [createVNode($setup["LuxDatePicker"], {
				id: "today",
				name: "today",
				label: "Today's Date",
				mode: "single",
				holidays: ["2020-02-20", "2020-02-21"],
				defaultDate: /* @__PURE__ */ new Date()
			}, null, 8, ["defaultDate"])]),
			_: 1
		})]),
		_: 1
	});
}
if (typeof LuxDatePicker_story_vue_vue_type_docs_index_0_lang_default === "function") LuxDatePicker_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxDatePicker_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxDatePicker.story.vue"]]);
_sfc_main.__file = "src/components/LuxDatePicker.story.vue";
//#endregion
export { LuxDatePicker_story_default as default };
