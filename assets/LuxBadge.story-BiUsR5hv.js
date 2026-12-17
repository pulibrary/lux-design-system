import { Ft as openBlock, Jt as withCtx, bt as createVNode, mt as createBlock, yt as createTextVNode, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxBadge_default } from "./LuxBadge-C0TIFYL7.js";
//#region src/components/LuxBadge.story.vue?vue&type=docs&index=0&lang.md
var LuxBadge_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;lux-badge>A Green Badge&#x3C;/lux-badge></span></span>\n<span class=\"line\"><span>&#x3C;lux-badge color=\"yellow\">A Yellow Badge&#x3C;/lux-badge></span></span>\n<span class=\"line\"><span>&#x3C;lux-badge color=\"blue\">A Blue Badge&#x3C;/lux-badge></span></span>\n<span class=\"line\"><span>&#x3C;lux-badge color=\"gray\">A Gray Badge&#x3C;/lux-badge></span></span>\n<span class=\"line\"><span>&#x3C;lux-badge color=\"red\">A Red Badge&#x3C;/lux-badge></span></span>\n<span class=\"line\"><span>&#x3C;lux-badge color=\"purple\">A Purple Badge&#x3C;/lux-badge></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/LuxBadge.story.vue
var _sfc_main = {
	__name: "LuxBadge.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = { LuxBadge: LuxBadge_default };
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
		title: "LuxBadge",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [
			createVNode(_component_Variant, { title: "A Green Badge" }, {
				default: withCtx(() => [createVNode($setup["LuxBadge"], null, {
					default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode("A Green Badge", -1)])]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "yellow" }, {
				default: withCtx(() => [createVNode($setup["LuxBadge"], { color: "yellow" }, {
					default: withCtx(() => [..._cache[1] || (_cache[1] = [createTextVNode("A Yellow Badge", -1)])]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "blue" }, {
				default: withCtx(() => [createVNode($setup["LuxBadge"], { color: "blue" }, {
					default: withCtx(() => [..._cache[2] || (_cache[2] = [createTextVNode("A Blue Badge", -1)])]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "gray" }, {
				default: withCtx(() => [createVNode($setup["LuxBadge"], { color: "gray" }, {
					default: withCtx(() => [..._cache[3] || (_cache[3] = [createTextVNode("A Gray Badge", -1)])]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "red" }, {
				default: withCtx(() => [createVNode($setup["LuxBadge"], { color: "red" }, {
					default: withCtx(() => [..._cache[4] || (_cache[4] = [createTextVNode("A Red Badge", -1)])]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "purple" }, {
				default: withCtx(() => [createVNode($setup["LuxBadge"], { color: "purple" }, {
					default: withCtx(() => [..._cache[5] || (_cache[5] = [createTextVNode("A Purple Badge", -1)])]),
					_: 1
				})]),
				_: 1
			})
		]),
		_: 1
	});
}
if (typeof LuxBadge_story_vue_vue_type_docs_index_0_lang_default === "function") LuxBadge_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxBadge_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxBadge.story.vue"]]);
_sfc_main.__file = "src/components/LuxBadge.story.vue";
//#endregion
export { LuxBadge_story_default as default };
