import { Ft as openBlock, Jt as withCtx, bt as createVNode, mt as createBlock, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxLogoInstagram_default } from "./LuxLogoInstagram-udAcHMZH.js";
//#region src/components/logos/LuxLogoInstagram.story.vue?vue&type=docs&index=0&lang.md
var LuxLogoInstagram_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;lux-logo-instagram>&#x3C;/lux-logo-instagram></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/logos/LuxLogoInstagram.story.vue
var _sfc_main = {
	__name: "LuxLogoInstagram.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = { LuxLogoInstagram: LuxLogoInstagram_default };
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
		title: "Logos/LuxLogoInstagram",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [createVNode(_component_Variant, { title: "Example 1" }, {
			default: withCtx(() => [createVNode($setup["LuxLogoInstagram"])]),
			_: 1
		})]),
		_: 1
	});
}
if (typeof LuxLogoInstagram_story_vue_vue_type_docs_index_0_lang_default === "function") LuxLogoInstagram_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxLogoInstagram_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/logos/LuxLogoInstagram.story.vue"]]);
_sfc_main.__file = "src/components/logos/LuxLogoInstagram.story.vue";
//#endregion
export { LuxLogoInstagram_story_default as default };
