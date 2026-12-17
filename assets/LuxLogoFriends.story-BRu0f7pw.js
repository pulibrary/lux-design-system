import { Ft as openBlock, Jt as withCtx, bt as createVNode, mt as createBlock, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxLogoFriends_default } from "./LuxLogoFriends-35XMFgDc.js";
//#region src/components/logos/LuxLogoFriends.story.vue?vue&type=docs&index=0&lang.md
var LuxLogoFriends_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;lux-logo-friends>&#x3C;/lux-logo-friends></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/logos/LuxLogoFriends.story.vue
var _sfc_main = {
	__name: "LuxLogoFriends.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = { LuxLogoFriends: LuxLogoFriends_default };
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
		title: "Logos/LuxLogoFriends",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [createVNode(_component_Variant, { title: "Example 1" }, {
			default: withCtx(() => [createVNode($setup["LuxLogoFriends"])]),
			_: 1
		})]),
		_: 1
	});
}
if (typeof LuxLogoFriends_story_vue_vue_type_docs_index_0_lang_default === "function") LuxLogoFriends_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxLogoFriends_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/logos/LuxLogoFriends.story.vue"]]);
_sfc_main.__file = "src/components/logos/LuxLogoFriends.story.vue";
//#endregion
export { LuxLogoFriends_story_default as default };
