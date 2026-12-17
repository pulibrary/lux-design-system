import { $t as ref, Ft as openBlock, Jt as withCtx, Kt as useTemplateRef, Rt as renderSlot, bt as createVNode, ct as Fragment, ft as computed, gt as createElementBlock, ht as createCommentVNode, mt as createBlock, pt as createBaseVNode, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxAutocompleteInput_default } from "./LuxAutocompleteInput-CNMj6GTm.js";
import { t as LuxIconBase_default } from "./LuxIconBase-CxIhAgmO.js";
import { t as LuxIconSearch_default } from "./LuxIconSearch-CCAaX8Wq.js";
//#region src/components/LuxInputAsyncSelect.vue
/** 
This component can be utilized to provide asynchronous data to a LuxAutocompleteInput.
This component only allows the user to choose one option from the list.
When the user types into the search box asyncLoadItemsFunction is triggered to get the options shown to the user.

- Utilize LuxInputSelect if you have a small number of static options for the user to scroll through.
LuxInputSelect allows for a static list of options.
- Utilize LuxAutocompleteInput if you want to allow the user to search a static list of options, not just scroll them.
LuxAutocompleteInput allows for a static list of options.
- Utilize LuxInputMultiselect if you want to allow the user to select multiple options.
LuxInputMultiselect allows for both a static list or an asynchronous list of options.

*/
var _sfc_main$1 = /*@__PURE__*/ Object.assign({ name: "LuxInputAsyncSelect" }, {
	__name: "LuxInputAsyncSelect",
	props: {
		/**
		* A function to load items asynchronously on user input. It should return an item list in the format [{id: "", label: ""}].
		*/
		asyncLoadItemsFunction: {
			type: Function,
			required: true
		},
		/**
		* Placeholder text to display
		*/
		placeholder: String,
		/**
		* The label of the form input field.
		*/
		label: {
			type: String,
			required: true
		},
		/**
		* Visually hides the label of the form input field.
		*/
		hideLabel: {
			type: Boolean,
			default: false
		},
		/**
		* The milliseconds to wait for more user input before sending the query
		*/
		debounceTimeout: {
			type: Number,
			default: 500
		},
		/**
		* The default value for the form input field.
		*/
		defaultValue: { type: Object },
		/**
		* Should we run a search when a user clicks into the component
		*/
		searchOnEmptyQuery: {
			type: Boolean,
			required: false,
			default: false
		}
	},
	emits: ["selected"],
	setup(__props, { expose: __expose, emit: __emit }) {
		__expose();
		const emit = __emit;
		const props = __props;
		const autocompleteRef = useTemplateRef("autocomplete");
		const allCurrentItems = ref([props.defaultValue]);
		const isAsync = computed(() => true);
		const selectedItem = ref(props.defaultValue);
		function setSelected(id) {
			const fullItem = allCurrentItems.value.find((item) => item.id === id);
			selectedItem.value = fullItem;
			emit("selected", fullItem);
		}
		async function findNewItems(query) {
			allCurrentItems.value = await props.asyncLoadItemsFunction(query);
		}
		const debounceFindNew = debounce(findNewItems, props.debounceTimeout);
		function debounce(func, delay) {
			let timeout;
			return function(...args) {
				clearTimeout(timeout);
				timeout = setTimeout(() => {
					func.apply(this, args);
				}, delay);
			};
		}
		function onInput(query) {
			if (query || props.searchOnEmptyQuery) debounceFindNew(query);
			else {
				allCurrentItems.value = [];
				selectedItem.value = {};
			}
		}
		const __returned__ = {
			emit,
			props,
			autocompleteRef,
			allCurrentItems,
			isAsync,
			selectedItem,
			setSelected,
			findNewItems,
			debounceFindNew,
			debounce,
			onInput,
			LuxAutocompleteInput: LuxAutocompleteInput_default,
			LuxIconBase: LuxIconBase_default,
			LuxIconSearch: LuxIconSearch_default,
			computed,
			ref,
			useTemplateRef
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
var _hoisted_1 = { class: "autocomplete-container" };
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock(Fragment, null, [
		createBaseVNode("div", _hoisted_1, [createVNode($setup["LuxAutocompleteInput"], {
			items: $setup.allCurrentItems,
			onSelected: _cache[0] || (_cache[0] = ($event) => $setup.setSelected($event)),
			onInput: _cache[1] || (_cache[1] = ($event) => $setup.onInput($event)),
			ref: "autocomplete",
			placeholder: $props.placeholder,
			label: $props.label,
			"hide-label": $props.hideLabel,
			isAsync: $setup.isAsync,
			defaultValue: $props.defaultValue?.label
		}, null, 8, [
			"items",
			"placeholder",
			"label",
			"hide-label",
			"isAsync",
			"defaultValue"
		]), createVNode($setup["LuxIconBase"], { class: "search-icon" }, {
			default: withCtx(() => [createVNode($setup["LuxIconSearch"])]),
			_: 1
		})]),
		createCommentVNode("\n  @slot hidden-input -- You can use this to pass the user's selected value back to the backend (e.g. Rails) on form submit\n      @binding {string} selectedItem an array of items (objects) that the user has selected\n  "),
		renderSlot(_ctx.$slots, "hidden-input", { selectedItem: $setup.selectedItem })
	], 64);
}
var LuxInputAsyncSelect_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["render", _sfc_render$1], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxInputAsyncSelect.vue"]]);
_sfc_main$1.__file = "src/components/LuxInputAsyncSelect.vue";
//#endregion
//#region src/components/LuxInputAsyncSelect.story.vue?vue&type=docs&index=0&lang.md
var LuxInputAsyncSelect_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;lux-input-async-select</span></span>\n<span class=\"line\"><span>          placeholder=\"Please choose your query\"</span></span>\n<span class=\"line\"><span>          label=\"Your query\"</span></span>\n<span class=\"line\"><span>          :asyncLoadItemsFunction=\"query => [{id: 'abc', label: query}]\"</span></span>\n<span class=\"line\"><span>          none-selected-label=\"No query selected\" /></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/LuxInputAsyncSelect.story.vue
var _sfc_main = {
	__name: "LuxInputAsyncSelect.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = { LuxInputAsyncSelect: LuxInputAsyncSelect_default };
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
		title: "LuxInputAsyncSelect",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [createVNode(_component_Variant, { title: "Please choose your query" }, {
			default: withCtx(() => [createVNode($setup["LuxInputAsyncSelect"], {
				placeholder: "Please choose your query",
				label: "Your query",
				asyncLoadItemsFunction: (query) => [{
					id: "abc",
					label: query
				}],
				"none-selected-label": "No query selected"
			}, null, 8, ["asyncLoadItemsFunction"])]),
			_: 1
		})]),
		_: 1
	});
}
if (typeof LuxInputAsyncSelect_story_vue_vue_type_docs_index_0_lang_default === "function") LuxInputAsyncSelect_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxInputAsyncSelect_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxInputAsyncSelect.story.vue"]]);
_sfc_main.__file = "src/components/LuxInputAsyncSelect.story.vue";
//#endregion
export { LuxInputAsyncSelect_story_default as default };
