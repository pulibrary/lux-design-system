import { Ft as openBlock, Jt as withCtx, bt as createVNode, mt as createBlock, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxDropdownMenu_default } from "./LuxDropdownMenu-BZ3Jgesy.js";
//#region src/components/LuxDropdownMenu.story.vue?vue&type=docs&index=0&lang.md
var LuxDropdownMenu_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;lux-dropdown-menu type=\"links\" button-label=\"Select Options\" :menu-items=\"[</span></span>\n<span class=\"line\"><span>      {name: 'Vegetable'},</span></span>\n<span class=\"line\"><span>      {name: 'Fruit', children: [</span></span>\n<span class=\"line\"><span>        {name: 'Apple'},</span></span>\n<span class=\"line\"><span>        {name: 'Pear'},</span></span>\n<span class=\"line\"><span>      ]},</span></span>\n<span class=\"line\"><span>    ]\"></span></span>\n<span class=\"line\"><span>    &#x3C;/lux-dropdown-menu></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/LuxDropdownMenu.story.vue
var _sfc_main = {
	__name: "LuxDropdownMenu.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = { LuxDropdownMenu: LuxDropdownMenu_default };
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
		title: "LuxDropdownMenu",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [createVNode(_component_Variant, { title: "links" }, {
			default: withCtx(() => [createVNode($setup["LuxDropdownMenu"], {
				type: "links",
				"button-label": "Select Options",
				"menu-items": [{ name: "Vegetable" }, {
					name: "Fruit",
					children: [{ name: "Apple" }, { name: "Pear" }]
				}]
			})]),
			_: 1
		})]),
		_: 1
	});
}
if (typeof LuxDropdownMenu_story_vue_vue_type_docs_index_0_lang_default === "function") LuxDropdownMenu_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxDropdownMenu_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxDropdownMenu.story.vue"]]);
_sfc_main.__file = "src/components/LuxDropdownMenu.story.vue";
//#endregion
export { LuxDropdownMenu_story_default as default };
