import { Ft as openBlock, Jt as withCtx, bt as createVNode, mt as createBlock, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxTag_default } from "./LuxTag-BzWi-HxR.js";
//#region src/components/LuxTag.story.vue?vue&type=docs&index=0&lang.md
var LuxTag_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;lux-tag type=\"tag\" :tag-items=\"[</span></span>\n<span class=\"line\"><span>        {name: 'Cats', href: '/tags/cats', color: 'red', icon: 'denied', style: 'pill'},</span></span>\n<span class=\"line\"><span>        {name: 'Cats', href: '/tags/cats', color: 'yellow', icon: 'alert'},</span></span>\n<span class=\"line\"><span>        {name: 'Cats', href: '/tags/cats', color: 'green', icon: 'approved'},</span></span>\n<span class=\"line\"><span>        {name: 'Cats', href: '/tags/cats', color: 'blue'},</span></span>\n<span class=\"line\"><span>        {name: 'Cats', color: 'blue'}</span></span>\n<span class=\"line\"><span>        ]\"</span></span>\n<span class=\"line\"><span>        horizontal=\"end\"/></span></span>\n<span class=\"line\"><span>&#x3C;lux-tag type=\"filter\" label=\"filtered by\" :tag-items=\"[</span></span>\n<span class=\"line\"><span>        {name: 'Cats', href: '/tags/cats'},</span></span>\n<span class=\"line\"><span>        {name: 'Dogs', href: '/tags/dogs'}</span></span>\n<span class=\"line\"><span>        ]\"/></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/LuxTag.story.vue
var _sfc_main = {
	__name: "LuxTag.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = { LuxTag: LuxTag_default };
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
		title: "LuxTag",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [createVNode(_component_Variant, { title: "tag" }, {
			default: withCtx(() => [createVNode($setup["LuxTag"], {
				type: "tag",
				"tag-items": [
					{
						name: "Cats",
						href: "/tags/cats",
						color: "red",
						icon: "denied",
						style: "pill"
					},
					{
						name: "Cats",
						href: "/tags/cats",
						color: "yellow",
						icon: "alert"
					},
					{
						name: "Cats",
						href: "/tags/cats",
						color: "green",
						icon: "approved"
					},
					{
						name: "Cats",
						href: "/tags/cats",
						color: "blue"
					},
					{
						name: "Cats",
						color: "blue"
					}
				],
				horizontal: "end"
			})]),
			_: 1
		}), createVNode(_component_Variant, { title: "filter" }, {
			default: withCtx(() => [createVNode($setup["LuxTag"], {
				type: "filter",
				label: "filtered by",
				"tag-items": [{
					name: "Cats",
					href: "/tags/cats"
				}, {
					name: "Dogs",
					href: "/tags/dogs"
				}]
			})]),
			_: 1
		})]),
		_: 1
	});
}
if (typeof LuxTag_story_vue_vue_type_docs_index_0_lang_default === "function") LuxTag_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxTag_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxTag.story.vue"]]);
_sfc_main.__file = "src/components/LuxTag.story.vue";
//#endregion
export { LuxTag_story_default as default };
