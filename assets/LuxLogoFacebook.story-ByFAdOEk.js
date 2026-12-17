import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Oj7U5EUj.js";
import { t as LuxLogoFacebook_default } from "./LuxLogoFacebook-YbT8wyR9.js";
import { Ft as openBlock, Jt as withCtx, bt as createVNode, mt as createBlock, zt as resolveComponent } from "./vendor-ogurhM8n.js";
// src/components/logos/LuxLogoFacebook.story.vue?vue&type=docs&index=0&lang.md
var LuxLogoFacebook_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;lux-logo-facebook>&#x3C;/lux-logo-facebook></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
// src/components/logos/LuxLogoFacebook.story.vue
var _sfc_main = {
	__name: "LuxLogoFacebook.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = { LuxLogoFacebook: LuxLogoFacebook_default };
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
		title: "Logos/LuxLogoFacebook",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [createVNode(_component_Variant, { title: "Example 1" }, {
			default: withCtx(() => [createVNode($setup["LuxLogoFacebook"])]),
			_: 1
		})]),
		_: 1
	});
}
if (typeof LuxLogoFacebook_story_vue_vue_type_docs_index_0_lang_default === "function") LuxLogoFacebook_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxLogoFacebook_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/logos/LuxLogoFacebook.story.vue"]]);
_sfc_main.__file = "src/components/logos/LuxLogoFacebook.story.vue";
export { LuxLogoFacebook_story_default as default };
