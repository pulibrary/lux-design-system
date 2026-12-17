import { $t as ref, Et as mergeModels, Ft as openBlock, Jt as withCtx, Kt as useTemplateRef, Lt as renderList, Rt as renderSlot, Wt as useModel, bt as createVNode, ct as Fragment, ft as computed, gt as createElementBlock, ht as createCommentVNode, in as toDisplayString, mt as createBlock, pt as createBaseVNode, yt as createTextVNode, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxAutocompleteInput_default } from "./LuxAutocompleteInput-CNMj6GTm.js";
import { t as LuxBadge_default } from "./LuxBadge-C0TIFYL7.js";
import { t as LuxIconBase_default } from "./LuxIconBase-CxIhAgmO.js";
import { t as LuxTextStyle_default } from "./LuxTextStyle-CP7Wi1dw.js";
import { t as LuxIconSearch_default } from "./LuxIconSearch-CCAaX8Wq.js";
import { t as LuxInputButton_default } from "./LuxInputButton-Ca4RGDCX.js";
//#region src/components/LuxInputMultiselect.vue
var _sfc_main$1 = /*@__PURE__*/ Object.assign({ name: "LuxInputMultiselect" }, {
	__name: "LuxInputMultiselect",
	props: /*@__PURE__*/ mergeModels({
		/**
		* An array of items.  Each item should be an object with (at minimum) an id and label property.
		*/
		items: {
			type: Array,
			default: () => []
		},
		/**
		* A function to load items asynchronously on user input. It should return an item list in the format [{id: "", label: ""}].
		*/
		asyncLoadItemsFunction: {
			type: Function,
			default: null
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
		* Text to display if the user hasn't selected anything yet
		*/
		noneSelectedLabel: {
			type: String,
			default: "None selected"
		},
		/**
		* Label for the summary of items that the user has selected so far
		*/
		selectedItemsLabel: String,
		/**
		* The milliseconds to wait for more user input before sending the query
		*/
		debounceTimeout: {
			type: Number,
			default: 500
		},
		/**
		* The default selected items. It should be an array in the format [{id: "", label: ""}]
		* You can use this, or (if you have a parent vue component), you can bind a value using
		* v-model.  You should only use one or the other.
		*/
		defaultValues: {
			type: Array,
			default: () => []
		},
		/**
		* Should we run a search when a user clicks into the component
		*/
		searchOnEmptyQuery: {
			type: Boolean,
			required: false,
			default: false
		}
	}, {
		"modelValue": {},
		"modelModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels(["selected"], ["update:modelValue"]),
	setup(__props, { expose: __expose, emit: __emit }) {
		__expose();
		const emit = __emit;
		const model = useModel(__props, "modelValue");
		const props = __props;
		const autocompleteRef = useTemplateRef("autocomplete");
		const allCurrentItems = ref(props.items);
		const unselectedItems = computed(() => allCurrentItems.value.filter((item) => !selectedItems.value.includes(item)));
		const isAsync = computed(() => !(props.asyncLoadItemsFunction === void 0) && !(props.asyncLoadItemsFunction === null));
		const selectedItems = computed(() => model.value || props.defaultValues);
		function pushItem(item) {
			if (model.value) model.value = model.value.concat([item]);
			else model.value = props.defaultValues.concat([item]);
		}
		function addSelected(id) {
			const fullItem = allCurrentItems.value.find((item) => item.id === id);
			pushItem(fullItem);
			emit("selected", fullItem);
			autocompleteRef.value.setResult("");
			if (props.isAsync) allCurrentItems.value = [];
		}
		function removeItem(item) {
			const indexToRemove = selectedItems.value.indexOf(item);
			if (indexToRemove > -1) {
				const before = selectedItems.value.slice(0, indexToRemove);
				const after = selectedItems.value.slice(indexToRemove + 1);
				model.value = before.concat(after);
			}
		}
		async function findNewItems(query) {
			if (!(props.asyncLoadItemsFunction === void 0) && !(props.asyncLoadItemsFunction === null)) {
				if (query || props.searchOnEmptyQuery) await debounceFindNew(query);
				else allCurrentItems.value = [];
			}
		}
		async function findAsyncNewItems(query) {
			allCurrentItems.value = await props.asyncLoadItemsFunction(query);
		}
		const debounceFindNew = debounce(findAsyncNewItems, props.debounceTimeout);
		function debounce(func, delay) {
			let timeout;
			return function(...args) {
				clearTimeout(timeout);
				timeout = setTimeout(() => {
					func.apply(this, args);
				}, delay);
			};
		}
		const __returned__ = {
			emit,
			model,
			props,
			autocompleteRef,
			allCurrentItems,
			unselectedItems,
			isAsync,
			selectedItems,
			pushItem,
			addSelected,
			removeItem,
			findNewItems,
			findAsyncNewItems,
			debounceFindNew,
			debounce,
			LuxAutocompleteInput: LuxAutocompleteInput_default,
			LuxBadge: LuxBadge_default,
			LuxIconBase: LuxIconBase_default,
			LuxIconSearch: LuxIconSearch_default,
			LuxInputButton: LuxInputButton_default,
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
var _hoisted_1$1 = { class: "autocomplete-container" };
var _hoisted_2$1 = { class: "selected-items-frame" };
var _hoisted_3 = {
	key: 0,
	class: "selected-items-label"
};
var _hoisted_4 = { class: "selected-items" };
var _hoisted_5 = {
	key: 0,
	class: "selected-item"
};
var _hoisted_6 = { class: "info" };
var _hoisted_7 = { class: "info-text" };
var _hoisted_8 = { class: "info" };
var _hoisted_9 = { class: "badge-text" };
var _hoisted_10 = { class: "item-text" };
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock(Fragment, null, [
		createBaseVNode("div", _hoisted_1$1, [createVNode($setup["LuxAutocompleteInput"], {
			items: $setup.unselectedItems,
			onSelected: _cache[0] || (_cache[0] = ($event) => $setup.addSelected($event)),
			onInput: _cache[1] || (_cache[1] = ($event) => $setup.findNewItems($event)),
			ref: "autocomplete",
			placeholder: $props.placeholder,
			label: $props.label,
			"hide-label": $props.hideLabel,
			isAsync: $setup.isAsync
		}, null, 8, [
			"items",
			"placeholder",
			"label",
			"hide-label",
			"isAsync"
		]), createVNode($setup["LuxIconBase"], { class: "search-icon" }, {
			default: withCtx(() => [createVNode($setup["LuxIconSearch"])]),
			_: 1
		})]),
		createBaseVNode("div", _hoisted_2$1, [$props.selectedItemsLabel ? (openBlock(), createElementBlock("span", _hoisted_3, toDisplayString($props.selectedItemsLabel), 1)) : createCommentVNode("v-if", true), createBaseVNode("ul", _hoisted_4, [$setup.selectedItems.length == 0 ? (openBlock(), createElementBlock("li", _hoisted_5, [createBaseVNode("div", _hoisted_6, [createBaseVNode("div", _hoisted_7, toDisplayString($props.noneSelectedLabel), 1)])])) : (openBlock(true), createElementBlock(Fragment, { key: 1 }, renderList($setup.selectedItems, (item) => {
			return openBlock(), createElementBlock("li", {
				key: item,
				class: "selected-item"
			}, [
				createCommentVNode("\n          @slot item -- used to adjust the style and format of the items you have selected\n            @binding {object} itemProps an individual item that you would like to style\n        "),
				renderSlot(_ctx.$slots, "item", { itemProps: item }, () => [createBaseVNode("div", _hoisted_8, [createVNode($setup["LuxBadge"], { class: "badge" }, {
					default: withCtx(() => [createBaseVNode("div", _hoisted_9, toDisplayString(item.id), 1)]),
					_: 2
				}, 1024), createBaseVNode("div", _hoisted_10, toDisplayString(item.label), 1)])]),
				createVNode($setup["LuxInputButton"], {
					onButtonClicked: ($event) => $setup.removeItem(item),
					type: "button",
					variation: "icon",
					icon: "close",
					size: "small",
					class: "remove-item"
				}, null, 8, ["onButtonClicked"])
			]);
		}), 128))])]),
		createCommentVNode("\n    @slot hidden-input -- You can use this to pass all of the user's selected values back to the backend (e.g. Rails) on form submit\n      @binding {array} selectedItems an array of items (objects) that the user has selected\n  "),
		renderSlot(_ctx.$slots, "hidden-input", { selectedItems: $setup.selectedItems })
	], 64);
}
var LuxInputMultiselect_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["render", _sfc_render$1], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxInputMultiselect.vue"]]);
_sfc_main$1.__file = "src/components/LuxInputMultiselect.vue";
//#endregion
//#region src/components/LuxInputMultiselect.story.vue?vue&type=docs&index=0&lang.md
var LuxInputMultiselect_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;lux-input-multiselect :items=\"[</span></span>\n<span class=\"line\"><span>          { id: 1, label: 'Apple' },</span></span>\n<span class=\"line\"><span>          { id: 2, label: 'Banana' },</span></span>\n<span class=\"line\"><span>          { id: 3, label: 'Banana split' },</span></span>\n<span class=\"line\"><span>          { id: 4, label: 'Mango' },</span></span>\n<span class=\"line\"><span>        ]\"</span></span>\n<span class=\"line\"><span>        placeholder=\"Please choose a fruit\"</span></span>\n<span class=\"line\"><span>        label=\"Your first fruit\"</span></span>\n<span class=\"line\"><span>        selected-items-label=\"Selected fruits\"</span></span>\n<span class=\"line\"><span>        none-selected-label=\"No fruits selected\" /></span></span>\n<span class=\"line\"><span>&#x3C;lux-input-multiselect</span></span>\n<span class=\"line\"><span>        placeholder=\"Please choose your query\"</span></span>\n<span class=\"line\"><span>        label=\"Your query\"</span></span>\n<span class=\"line\"><span>        selected-items-label=\"Selected Queries\"</span></span>\n<span class=\"line\"><span>        :asyncLoadItemsFunction=\"query => {if (query === '') return []; else return [{id: 'abc', label: query}]}\"</span></span>\n<span class=\"line\"><span>        none-selected-label=\"No query selected\" /></span></span>\n<span class=\"line\"><span>&#x3C;lux-input-multiselect :items=\"[</span></span>\n<span class=\"line\"><span>          { id: 1, label: 'Apple' },</span></span>\n<span class=\"line\"><span>          { id: 2, label: 'Banana' },</span></span>\n<span class=\"line\"><span>          { id: 3, label: 'Banana split' },</span></span>\n<span class=\"line\"><span>          { id: 4, label: 'Mango' },</span></span>\n<span class=\"line\"><span>        ]\"</span></span>\n<span class=\"line\"><span>        label=\"Your second fruit\"</span></span>\n<span class=\"line\"><span>        :hide-label=\"true\"></span></span>\n<span class=\"line\"><span>      &#x3C;template #item=\"{itemProps}\"></span></span>\n<span class=\"line\"><span>        &#x3C;lux-text-style style=\"display: flex\"></span></span>\n<span class=\"line\"><span>          &#x3C;lux-badge>{{itemProps.id}}&#x3C;/lux-badge></span></span>\n<span class=\"line\"><span>          &#x3C;span style=\"background-color:red;color:white;\" v-if=\"itemProps.id === 1\">Apples are delicious!  Good choice!&#x3C;/span></span></span>\n<span class=\"line\"><span>          &#x3C;span v-else>{{itemProps.label}}&#x3C;/span></span></span>\n<span class=\"line\"><span>        &#x3C;/lux-text-style></span></span>\n<span class=\"line\"><span>      &#x3C;/template></span></span>\n<span class=\"line\"><span>    &#x3C;/lux-input-multiselect></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/LuxInputMultiselect.story.vue
var _sfc_main = {
	__name: "LuxInputMultiselect.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = {
			LuxInputMultiselect: LuxInputMultiselect_default,
			LuxBadge: LuxBadge_default,
			LuxTextStyle: LuxTextStyle_default
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
};
var _hoisted_1 = {
	key: 0,
	style: {
		"background-color": "red",
		"color": "white"
	}
};
var _hoisted_2 = { key: 1 };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_Variant = resolveComponent("Variant");
	const _component_Story = resolveComponent("Story");
	return openBlock(), createBlock(_component_Story, {
		title: "LuxInputMultiselect",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [
			createVNode(_component_Variant, { title: "Please choose a fruit" }, {
				default: withCtx(() => [createVNode($setup["LuxInputMultiselect"], {
					items: [
						{
							id: 1,
							label: "Apple"
						},
						{
							id: 2,
							label: "Banana"
						},
						{
							id: 3,
							label: "Banana split"
						},
						{
							id: 4,
							label: "Mango"
						}
					],
					placeholder: "Please choose a fruit",
					label: "Your first fruit",
					"selected-items-label": "Selected fruits",
					"none-selected-label": "No fruits selected"
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "Please choose your query" }, {
				default: withCtx(() => [createVNode($setup["LuxInputMultiselect"], {
					placeholder: "Please choose your query",
					label: "Your query",
					"selected-items-label": "Selected Queries",
					asyncLoadItemsFunction: (query) => {
						if (query === "") return [];
						else return [{
							id: "abc",
							label: query
						}];
					},
					"none-selected-label": "No query selected"
				}, null, 8, ["asyncLoadItemsFunction"])]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "Your second fruit" }, {
				default: withCtx(() => [createVNode($setup["LuxInputMultiselect"], {
					items: [
						{
							id: 1,
							label: "Apple"
						},
						{
							id: 2,
							label: "Banana"
						},
						{
							id: 3,
							label: "Banana split"
						},
						{
							id: 4,
							label: "Mango"
						}
					],
					label: "Your second fruit",
					"hide-label": true
				}, {
					item: withCtx(({ itemProps }) => [createVNode($setup["LuxTextStyle"], { style: { "display": "flex" } }, {
						default: withCtx(() => [createVNode($setup["LuxBadge"], null, {
							default: withCtx(() => [createTextVNode(toDisplayString(itemProps.id), 1)]),
							_: 2
						}, 1024), itemProps.id === 1 ? (openBlock(), createElementBlock("span", _hoisted_1, "Apples are delicious! Good choice!")) : (openBlock(), createElementBlock("span", _hoisted_2, toDisplayString(itemProps.label), 1))]),
						_: 2
					}, 1024)]),
					_: 1
				})]),
				_: 1
			})
		]),
		_: 1
	});
}
if (typeof LuxInputMultiselect_story_vue_vue_type_docs_index_0_lang_default === "function") LuxInputMultiselect_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxInputMultiselect_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxInputMultiselect.story.vue"]]);
_sfc_main.__file = "src/components/LuxInputMultiselect.story.vue";
//#endregion
export { LuxInputMultiselect_story_default as default };
