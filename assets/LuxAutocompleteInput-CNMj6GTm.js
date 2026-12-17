import { $t as ref, Ft as openBlock, Kt as useTemplateRef, Lt as renderList, Mt as onMounted, Nt as onUnmounted, Ot as nextTick, Ut as useId, Yt as withDirectives, at as withKeys, ct as Fragment, ft as computed, gt as createElementBlock, ht as createCommentVNode, in as toDisplayString, it as vShow, nn as normalizeClass, ot as withModifiers, pt as createBaseVNode, qt as watch, rt as vModelText } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
//#region src/components/LuxAutocompleteInput.vue
/**
* InputAutocomplete is a cross between a text input and select input.
* This component is used to offer users suggested values that
* filter upon typing, while also allowing them to enter free-form text for the value.
* The id and name supplied to this component are applied to a hidden input field, which
* will contain the preferred value for submission based on the structure of the `items` prop.
*/
var _sfc_main = /*@__PURE__*/ Object.assign({
	name: "LuxAutocompleteInput",
	status: "prototype",
	release: "1.0.0",
	type: "Element"
}, {
	__name: "LuxAutocompleteInput",
	props: {
		/**
		* The available items in the autocomplete. This can be a simple array of strings
		* or an array of objects with an id and a label, if id is needed.
		*/
		items: {
			type: Array,
			required: false,
			default() {
				return [""];
			}
		},
		/**
		* The placeholder value for the form input field.
		*/
		placeholder: {
			type: String,
			default: null
		},
		/**
		* The default value for the form input field.
		*/
		defaultValue: {
			type: String,
			default: ""
		},
		/**
		* The label of the form input field.
		*/
		label: {
			type: String,
			default: ""
		},
		/**
		* Visually hides the label of the form input field.
		*/
		hideLabel: {
			type: Boolean,
			default: false
		},
		/**
		* The id of the hidden form input field (which will contain the selected value)
		*/
		id: {
			type: String,
			default: ""
		},
		/**
		* The id of the visible form input field (where the user will enter their text)
		*/
		displayId: { type: String },
		/**
		* The name of the form input field.
		*/
		name: {
			type: String,
			default: ""
		},
		/**
		* Is the data given by an outside ajax request?
		*/
		isAsync: {
			type: Boolean,
			required: false,
			default: false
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
		* Whether the input is focused or not
		* `true, false`
		*/
		focused: {
			type: Boolean,
			default: false
		}
	},
	emits: ["input", "selected"],
	setup(__props, { expose: __expose, emit: __emit }) {
		const ariaActiveDescendant = computed(() => {
			if (arrowCounter.value < 0) return null;
			else return `lux-autocomplete-${componentId}result-${arrowCounter.value}`;
		});
		onMounted(() => document.addEventListener("click", handleClickOutside));
		onUnmounted(() => document.removeEventListener("click", handleClickOutside));
		const isOpen = ref(false);
		const isLoading = ref(false);
		const search = ref("");
		const arrowCounter = ref(-1);
		const results = ref([]);
		const props = __props;
		const emit = __emit;
		function emitSelectedId(id) {
			/**
			* Emitted when the user selects an "official" value from the list of supplied terms
			*/
			emit("selected", id);
		}
		function onChange() {
			/**
			* Emitted on any input-like action that the user does: focusing the input, typing, etc.
			*/
			emit("input", search.value);
			if (props.isAsync) isLoading.value = true;
			else filterResults();
			isOpen.value = true;
		}
		function filterResults() {
			if (props.items.length && typeof props.items[0] === "object") {
				const preResults = props.items.filter((item) => item.label.toLowerCase().indexOf(search.value.toLowerCase()) > -1);
				results.value = preResults.map((x) => x.label);
			} else results.value = props.items.filter((item) => item.toLowerCase().indexOf(search.value.toLowerCase()) > -1);
		}
		const inputValue = ref("");
		function setResult(result, onSelectCallback = (id) => {}) {
			search.value = result;
			inputValue.value = result;
			isOpen.value = false;
			if (props.items.length && typeof props.items[0] === "object") {
				const item = props.items.find((obj) => {
					return obj.label === result;
				});
				if (typeof item !== "undefined") {
					inputValue.value = item.id;
					onSelectCallback(item.id);
				}
			}
		}
		function onArrowDown() {
			if (arrowCounter.value < results.value.length - 1) {
				arrowCounter.value++;
				scrollToActiveItem();
			}
		}
		function onArrowUp() {
			if (arrowCounter.value > 0) {
				arrowCounter.value--;
				scrollToActiveItem();
			}
		}
		function onEnter() {
			setResult(results.value[arrowCounter.value], emitSelectedId);
			isOpen.value = false;
			arrowCounter.value = -1;
		}
		function onEscape() {
			setResult(search.value);
			isOpen.value = false;
		}
		function onClickResult(result) {
			setResult(result, emitSelectedId);
		}
		function scrollToActiveItem() {
			const itemId = `lux-autocomplete-${componentId}result-${arrowCounter.value}`;
			document.getElementById(itemId).scrollIntoView({
				behavior: "smooth",
				block: "nearest",
				inline: "start"
			});
		}
		const componentRootRef = useTemplateRef("root");
		function handleClickOutside(evt) {
			if (!componentRootRef.value.contains(evt.target)) {
				setResult(search.value);
				isOpen.value = false;
				arrowCounter.value = -1;
			}
		}
		watch(() => props.items, (value) => {
			if (props.isAsync) {
				arrowCounter.value = -1;
				if (value.length > 0) {
					results.value = value.map((result) => typeof result === "object" ? result.label : result.toString());
					isLoading.value = false;
				} else {
					results.value = [];
					isOpen.value = false;
					isLoading.value = false;
				}
			}
		});
		const autoCompleteRef = useTemplateRef("autoComplete");
		nextTick(() => {
			if (props.focused) autoCompleteRef.value.focus();
		});
		const componentId = useId();
		const displayInputDomId = computed(() => {
			return props.displayId || `displayInput-${componentId}`;
		});
		setResult(props.defaultValue);
		__expose({ setResult });
		const __returned__ = {
			ariaActiveDescendant,
			isOpen,
			isLoading,
			search,
			arrowCounter,
			results,
			props,
			emit,
			emitSelectedId,
			onChange,
			filterResults,
			inputValue,
			setResult,
			onArrowDown,
			onArrowUp,
			onEnter,
			onEscape,
			onClickResult,
			scrollToActiveItem,
			componentRootRef,
			handleClickOutside,
			autoCompleteRef,
			componentId,
			displayInputDomId,
			computed,
			ref,
			useId,
			useTemplateRef,
			watch,
			nextTick,
			onMounted,
			onUnmounted
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
var _hoisted_1 = {
	class: "lux-autocomplete lux-stack",
	ref: "root"
};
var _hoisted_2 = ["for"];
var _hoisted_3 = { class: "lux-autocomplete-input" };
var _hoisted_4 = [
	"id",
	"onKeydown",
	"required",
	"aria-activedescendant",
	"placeholder"
];
var _hoisted_5 = { class: "lux-autocomplete-results" };
var _hoisted_6 = {
	key: 0,
	class: "loading"
};
var _hoisted_7 = ["onMousedown", "id"];
var _hoisted_8 = [
	"name",
	"id",
	"value"
];
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("div", _hoisted_1, [$props.label ? (openBlock(), createElementBlock("label", {
		key: 0,
		class: normalizeClass({ "lux-hidden": $props.hideLabel }),
		for: $setup.displayInputDomId
	}, toDisplayString($props.label), 11, _hoisted_2)) : createCommentVNode("v-if", true), createBaseVNode("div", _hoisted_3, [
		withDirectives(createBaseVNode("input", {
			id: $setup.displayInputDomId,
			role: "combobox",
			autocomplete: "off",
			ref: "autoComplete",
			type: "text",
			onInput: $setup.onChange,
			onClick: $setup.onChange,
			onFocus: $setup.onChange,
			"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.search = $event),
			onKeydown: [
				withKeys(withModifiers($setup.onArrowDown, ["prevent"]), ["down"]),
				withKeys(withModifiers($setup.onArrowUp, ["prevent"]), ["up"]),
				withKeys(withModifiers($setup.onEnter, ["prevent"]), ["enter"]),
				withKeys($setup.onEscape, ["esc"]),
				withKeys($setup.onEscape, ["tab"])
			],
			onBlur: $setup.onEscape,
			required: $props.required,
			"aria-activedescendant": $setup.ariaActiveDescendant,
			placeholder: $props.placeholder,
			class: "displayInput"
		}, null, 40, _hoisted_4), [[vModelText, $setup.search]]),
		withDirectives(createBaseVNode("ul", _hoisted_5, [$setup.isLoading ? (openBlock(), createElementBlock("li", _hoisted_6, "Loading results...")) : (openBlock(true), createElementBlock(Fragment, { key: 1 }, renderList($setup.results, (result, i) => {
			return openBlock(), createElementBlock("li", {
				key: i,
				onMousedown: ($event) => $setup.onClickResult(result),
				class: normalizeClass(["lux-autocomplete-result", { "is-active": i === $setup.arrowCounter }]),
				id: "lux-autocomplete-" + $setup.componentId + "result-" + i
			}, toDisplayString(result), 43, _hoisted_7);
		}), 128))], 512), [[vShow, $setup.isOpen]]),
		createBaseVNode("input", {
			name: $props.name,
			id: $props.id,
			type: "hidden",
			value: $setup.inputValue,
			"data-input-value": ""
		}, null, 8, _hoisted_8)
	])], 512);
}
var LuxAutocompleteInput_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxAutocompleteInput.vue"]]);
_sfc_main.__file = "src/components/LuxAutocompleteInput.vue";
//#endregion
export { LuxAutocompleteInput_default as t };
