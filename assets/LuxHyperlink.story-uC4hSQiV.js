import { Ft as openBlock, Jt as withCtx, bt as createVNode, mt as createBlock, yt as createTextVNode, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxIconBase_default } from "./LuxIconBase-CxIhAgmO.js";
import { t as LuxHyperlink_default } from "./LuxHyperlink-9XwrPwcN.js";
import { t as LuxIconArrowRight_default } from "./LuxIconArrowRight-9yzswbHS.js";
//#region src/components/LuxHyperlink.story.vue?vue&type=docs&index=0&lang.md
var LuxHyperlink_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;lux-hyperlink href=\"#\">Foo&#x3C;/lux-hyperlink></span></span>\n<span class=\"line\"><span>&#x3C;lux-hyperlink href=\"#\" variation=\"button solid\">Bar&#x3C;/lux-hyperlink></span></span>\n<span class=\"line\"><span>&#x3C;lux-hyperlink href=\"#\" variation=\"button solid\" size=\"large\">Bar&#x3C;/lux-hyperlink></span></span>\n<span class=\"line\"><span>&#x3C;lux-hyperlink href=\"#\" variation=\"button outline\">Bar&#x3C;/lux-hyperlink></span></span>\n<span class=\"line\"><span>&#x3C;lux-hyperlink href=\"#\" :newTab=\"true\">I open in a new tab&#x3C;/lux-hyperlink></span></span>\n<span class=\"line\"><span>&#x3C;lux-hyperlink href=\"#\" :underline=\"true\"></span></span>\n<span class=\"line\"><span>        I am underlined and have an arrow</span></span>\n<span class=\"line\"><span>        &#x3C;lux-icon-base width=\"14\" height=\"14\"></span></span>\n<span class=\"line\"><span>          &#x3C;lux-icon-arrow-right>&#x3C;/lux-icon-arrow-right></span></span>\n<span class=\"line\"><span>        &#x3C;/lux-icon-base></span></span>\n<span class=\"line\"><span>      &#x3C;/lux-hyperlink></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/LuxHyperlink.story.vue
var _sfc_main = {
	__name: "LuxHyperlink.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = {
			LuxHyperlink: LuxHyperlink_default,
			LuxIconArrowRight: LuxIconArrowRight_default,
			LuxIconBase: LuxIconBase_default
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
		title: "LuxHyperlink",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [
			createVNode(_component_Variant, { title: "Foo" }, {
				default: withCtx(() => [createVNode($setup["LuxHyperlink"], { href: "#" }, {
					default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode("Foo", -1)])]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "button solid" }, {
				default: withCtx(() => [createVNode($setup["LuxHyperlink"], {
					href: "#",
					variation: "button solid"
				}, {
					default: withCtx(() => [..._cache[1] || (_cache[1] = [createTextVNode("Bar", -1)])]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "button solid (1)" }, {
				default: withCtx(() => [createVNode($setup["LuxHyperlink"], {
					href: "#",
					variation: "button solid",
					size: "large"
				}, {
					default: withCtx(() => [..._cache[2] || (_cache[2] = [createTextVNode("Bar", -1)])]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "button outline" }, {
				default: withCtx(() => [createVNode($setup["LuxHyperlink"], {
					href: "#",
					variation: "button outline"
				}, {
					default: withCtx(() => [..._cache[3] || (_cache[3] = [createTextVNode("Bar", -1)])]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "true" }, {
				default: withCtx(() => [createVNode($setup["LuxHyperlink"], {
					href: "#",
					newTab: true
				}, {
					default: withCtx(() => [..._cache[4] || (_cache[4] = [createTextVNode("I open in a new tab", -1)])]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "true (1)" }, {
				default: withCtx(() => [createVNode($setup["LuxHyperlink"], {
					href: "#",
					underline: true
				}, {
					default: withCtx(() => [_cache[5] || (_cache[5] = createTextVNode(" I am underlined and have an arrow ", -1)), createVNode($setup["LuxIconBase"], {
						width: "14",
						height: "14"
					}, {
						default: withCtx(() => [createVNode($setup["LuxIconArrowRight"])]),
						_: 1
					})]),
					_: 1
				})]),
				_: 1
			})
		]),
		_: 1
	});
}
if (typeof LuxHyperlink_story_vue_vue_type_docs_index_0_lang_default === "function") LuxHyperlink_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxHyperlink_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxHyperlink.story.vue"]]);
_sfc_main.__file = "src/components/LuxHyperlink.story.vue";
//#endregion
export { LuxHyperlink_story_default as default };
