import { Ft as openBlock, Jt as withCtx, bt as createVNode, mt as createBlock, yt as createTextVNode, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxWrapper_default } from "./LuxWrapper-BRHDiCuR.js";
//#region src/components/LuxWrapper.story.vue?vue&type=docs&index=0&lang.md
var LuxWrapper_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;lux-wrapper>Wrapper can be used to wrap any components together.&#x3C;/lux-wrapper></span></span>\n<span class=\"line\"><span>&#x3C;lux-wrapper :max-width=\"1400\">Wrapper can be used to wrap any components together.&#x3C;/lux-wrapper></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/LuxWrapper.story.vue
var _sfc_main = {
	__name: "LuxWrapper.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = { LuxWrapper: LuxWrapper_default };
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
		title: "LuxWrapper",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [createVNode(_component_Variant, { title: "Wrapper can be used to wrap any components …" }, {
			default: withCtx(() => [createVNode($setup["LuxWrapper"], null, {
				default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode("Wrapper can be used to wrap any components together.", -1)])]),
				_: 1
			})]),
			_: 1
		}), createVNode(_component_Variant, { title: "Wrapper can be used to wrap any components … (1)" }, {
			default: withCtx(() => [createVNode($setup["LuxWrapper"], { "max-width": 1400 }, {
				default: withCtx(() => [..._cache[1] || (_cache[1] = [createTextVNode("Wrapper can be used to wrap any components together.", -1)])]),
				_: 1
			})]),
			_: 1
		})]),
		_: 1
	});
}
if (typeof LuxWrapper_story_vue_vue_type_docs_index_0_lang_default === "function") LuxWrapper_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxWrapper_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxWrapper.story.vue"]]);
_sfc_main.__file = "src/components/LuxWrapper.story.vue";
//#endregion
export { LuxWrapper_story_default as default };
