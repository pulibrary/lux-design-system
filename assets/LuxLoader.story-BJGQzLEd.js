import { Bt as resolveDynamicComponent, Ft as openBlock, Jt as withCtx, bt as createVNode, mt as createBlock, nn as normalizeClass, pt as createBaseVNode, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
//#region src/components/LuxLoader.vue
var _sfc_main$1 = /*@__PURE__*/ Object.assign({
	name: "LuxLoader",
	status: "ready",
	release: "1.0.0",
	type: "Element"
}, {
	__name: "LuxLoader",
	props: {
		/**
		* Sets the diameter of the circle. `x-small, small, medium, large, x-large`
		*/
		size: {
			type: String,
			default: "medium",
			validator: (value) => {
				return value.match(/(x-small|small|medium|large|x-large)/);
			}
		},
		/**
		* Determines whether the loader fills the entire screen (with overlay) or the container it's in (no overlay).
		*/
		fullscreen: {
			type: Boolean,
			default: false
		},
		/**
		* The html element name used for the wrapper.
		* `div, section`
		*/
		wrapper: {
			type: String,
			default: "div",
			validator: (value) => {
				return value.match(/(div|span)/);
			}
		}
	},
	setup(__props, { expose: __expose }) {
		__expose();
		/**
		* Loaders indicate to the user that the component is waiting for some task to finish
		* before updating the view.
		*/
		const __returned__ = {};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
var _hoisted_1 = ["size"];
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createBlock(resolveDynamicComponent($props.wrapper), { class: normalizeClass(["lux-overlay", { "lux-fullscreen": $props.fullscreen }]) }, {
		default: withCtx(() => [createBaseVNode("div", {
			class: "lux-loader",
			size: $props.size
		}, null, 8, _hoisted_1)]),
		_: 1
	}, 8, ["class"]);
}
var LuxLoader_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [
	["render", _sfc_render$1],
	["__scopeId", "data-v-a8288144"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxLoader.vue"]
]);
_sfc_main$1.__file = "src/components/LuxLoader.vue";
//#endregion
//#region src/components/LuxLoader.story.vue?vue&type=docs&index=0&lang.md
var LuxLoader_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;lux-loader size=\"medium\">&#x3C;/lux-loader></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/LuxLoader.story.vue
var _sfc_main = {
	__name: "LuxLoader.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = { LuxLoader: LuxLoader_default };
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
		title: "LuxLoader",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [createVNode(_component_Variant, { title: "medium" }, {
			default: withCtx(() => [createVNode($setup["LuxLoader"], { size: "medium" })]),
			_: 1
		})]),
		_: 1
	});
}
if (typeof LuxLoader_story_vue_vue_type_docs_index_0_lang_default === "function") LuxLoader_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxLoader_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxLoader.story.vue"]]);
_sfc_main.__file = "src/components/LuxLoader.story.vue";
//#endregion
export { LuxLoader_story_default as default };
