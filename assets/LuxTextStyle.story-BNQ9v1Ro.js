import { Ft as openBlock, Jt as withCtx, bt as createVNode, mt as createBlock, yt as createTextVNode, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxTextStyle_default } from "./LuxTextStyle-CP7Wi1dw.js";
//#region src/components/LuxTextStyle.story.vue?vue&type=docs&index=0&lang.md
var LuxTextStyle_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;lux-text-style variation=\"default\">Design isn’t just about the look and feel. Design is how it works.&#x3C;/lux-text-style></span></span>\n<span class=\"line\"><span>&#x3C;lux-text-style variation=\"disabled\">Design isn’t just about the look and feel.&#x3C;/lux-text-style></span></span>\n<span class=\"line\"><span>&#x3C;lux-text-style variation=\"strong\">Design isn’t just about look and feel.&#x3C;/lux-text-style></span></span>\n<span class=\"line\"><span>&#x3C;lux-text-style variation=\"emphasis\">Design is how it works.&#x3C;/lux-text-style></span></span>\n<span class=\"line\"><span>&#x3C;lux-text-style variation=\"strong\" color=\"red\">Design is how it works.&#x3C;/lux-text-style></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/LuxTextStyle.story.vue
var _sfc_main = {
	__name: "LuxTextStyle.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = { LuxTextStyle: LuxTextStyle_default };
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
		title: "LuxTextStyle",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [
			createVNode(_component_Variant, { title: "default" }, {
				default: withCtx(() => [createVNode($setup["LuxTextStyle"], { variation: "default" }, {
					default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode("Design isn’t just about the look and feel. Design is how it works.", -1)])]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "disabled" }, {
				default: withCtx(() => [createVNode($setup["LuxTextStyle"], { variation: "disabled" }, {
					default: withCtx(() => [..._cache[1] || (_cache[1] = [createTextVNode("Design isn’t just about the look and feel.", -1)])]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "strong" }, {
				default: withCtx(() => [createVNode($setup["LuxTextStyle"], { variation: "strong" }, {
					default: withCtx(() => [..._cache[2] || (_cache[2] = [createTextVNode("Design isn’t just about look and feel.", -1)])]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "emphasis" }, {
				default: withCtx(() => [createVNode($setup["LuxTextStyle"], { variation: "emphasis" }, {
					default: withCtx(() => [..._cache[3] || (_cache[3] = [createTextVNode("Design is how it works.", -1)])]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "strong (1)" }, {
				default: withCtx(() => [createVNode($setup["LuxTextStyle"], {
					variation: "strong",
					color: "red"
				}, {
					default: withCtx(() => [..._cache[4] || (_cache[4] = [createTextVNode("Design is how it works.", -1)])]),
					_: 1
				})]),
				_: 1
			})
		]),
		_: 1
	});
}
if (typeof LuxTextStyle_story_vue_vue_type_docs_index_0_lang_default === "function") LuxTextStyle_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxTextStyle_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxTextStyle.story.vue"]]);
_sfc_main.__file = "src/components/LuxTextStyle.story.vue";
//#endregion
export { LuxTextStyle_story_default as default };
