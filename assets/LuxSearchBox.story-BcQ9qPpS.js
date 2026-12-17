import { Bt as resolveDynamicComponent, Et as mergeModels, Ft as openBlock, Jt as withCtx, Rt as renderSlot, Wt as useModel, bt as createVNode, ht as createCommentVNode, mt as createBlock, nn as normalizeClass, pt as createBaseVNode, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxInputText_default } from "./LuxInputText-CO3i5C09.js";
import { t as LuxInputButton_default } from "./LuxInputButton-Ca4RGDCX.js";
//#region src/components/LuxSearchBox.vue
/**
* The SearchBox is a wrapper for an input group consisting of an
* InputText and InputButton.  It has a default look and feel,
* which you can override by placing your own input and button
* within the default slot.
*
* The default searchbox implements `v-model`.  If you override
* the default searchbox, you will have to implement it yourself.
*/
var _sfc_main$1 = /*@__PURE__*/ Object.assign({
	name: "LuxSearchBox",
	status: "ready",
	release: "1.0.0",
	type: "Pattern"
}, {
	__name: "LuxSearchBox",
	props: /*@__PURE__*/ mergeModels({
		/**
		* The html element name used for the container
		*/
		type: {
			type: String,
			default: "div"
		},
		/**
		* The name of the input, which will be part of
		* the URL after the search is submitted.
		*/
		name: {
			type: String,
			default: "query"
		},
		/**
		* Whether the corners should be rounded (default)
		* or square.
		*/
		corners: {
			type: String,
			default: "rounded",
			validator: (value) => ["rounded", "square"].includes(value)
		}
	}, {
		"modelValue": {},
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = {
			props: __props,
			model: useModel(__props, "modelValue"),
			LuxInputButton: LuxInputButton_default,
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
	return openBlock(), createBlock(resolveDynamicComponent($props.type), { class: normalizeClass({
		"lux-search-box": true,
		rounded: $props.corners === "rounded"
	}) }, {
		default: withCtx(() => [createCommentVNode(" @slot The input and its button. "), renderSlot(_ctx.$slots, "default", {}, () => [createVNode($setup["LuxInputText"], {
			id: "searchbox",
			name: $props.name,
			label: "Search",
			"hide-label": true,
			size: "large",
			class: "default-input",
			value: $setup.model,
			onInput: _cache[0] || (_cache[0] = ($event) => $setup.model = $event.target.value)
		}, null, 8, ["name", "value"]), createVNode($setup["LuxInputButton"], {
			type: "submit",
			variation: "icon",
			size: "medium",
			icon: "search",
			class: "default-button"
		})], true)]),
		_: 3
	}, 8, ["class"]);
}
var LuxSearchBox_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [
	["render", _sfc_render$1],
	["__scopeId", "data-v-07f43295"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxSearchBox.vue"]
]);
_sfc_main$1.__file = "src/components/LuxSearchBox.vue";
//#endregion
//#region src/components/LuxSearchBox.story.vue?vue&type=docs&index=0&lang.md
var LuxSearchBox_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;div></span></span>\n<span class=\"line\"><span>    &#x3C;lux-search-box corners=\"square\"></span></span>\n<span class=\"line\"><span>        &#x3C;lux-input-text id=\"foo\" name=\"value\" label=\"Search\" :hide-label=\"true\" placeholder=\"Find all the things\" size=\"large\">&#x3C;/lux-input-text></span></span>\n<span class=\"line\"><span>        &#x3C;lux-input-button type=\"button\" variation=\"icon\" size=\"medium\" icon=\"search\">&#x3C;/lux-input-button></span></span>\n<span class=\"line\"><span>    &#x3C;/lux-search-box></span></span>\n<span class=\"line\"><span>    &#x3C;/div></span></span>\n<span class=\"line\"><span>&#x3C;div></span></span>\n<span class=\"line\"><span>      &#x3C;!-- rounded is the default --></span></span>\n<span class=\"line\"><span>      &#x3C;lux-search-box corners=\"rounded\"></span></span>\n<span class=\"line\"><span>      &#x3C;/lux-search-box></span></span>\n<span class=\"line\"><span>    &#x3C;/div></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/LuxSearchBox.story.vue
var _sfc_main = {
	__name: "LuxSearchBox.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = {
			LuxSearchBox: LuxSearchBox_default,
			LuxInputButton: LuxInputButton_default,
			LuxInputText: LuxInputText_default
		};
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
		title: "LuxSearchBox",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [createVNode(_component_Variant, { title: "Example 1" }, {
			default: withCtx(() => [createBaseVNode("div", null, [createVNode($setup["LuxSearchBox"], { corners: "square" }, {
				default: withCtx(() => [createVNode($setup["LuxInputText"], {
					id: "foo",
					name: "value",
					label: "Search",
					"hide-label": true,
					placeholder: "Find all the things",
					size: "large"
				}), createVNode($setup["LuxInputButton"], {
					type: "button",
					variation: "icon",
					size: "medium",
					icon: "search"
				})]),
				_: 1
			})])]),
			_: 1
		}), createVNode(_component_Variant, { title: "Example 2" }, {
			default: withCtx(() => [createBaseVNode("div", null, [createCommentVNode(" rounded is the default "), createVNode($setup["LuxSearchBox"], { corners: "rounded" })])]),
			_: 1
		})]),
		_: 1
	});
}
if (typeof LuxSearchBox_story_vue_vue_type_docs_index_0_lang_default === "function") LuxSearchBox_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxSearchBox_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxSearchBox.story.vue"]]);
_sfc_main.__file = "src/components/LuxSearchBox.story.vue";
//#endregion
export { LuxSearchBox_story_default as default };
