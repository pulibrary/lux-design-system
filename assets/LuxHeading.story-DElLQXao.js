import { Ft as openBlock, Jt as withCtx, bt as createVNode, mt as createBlock, pt as createBaseVNode, yt as createTextVNode, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxHeading_default } from "./LuxHeading-Mki_-SVo.js";
//#region src/components/LuxHeading.story.vue?vue&type=docs&index=0&lang.md
var LuxHeading_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;lux-heading level=\"h1\" hidden>The quick brown fox&#x3C;/lux-heading></span></span>\n<span class=\"line\"><span>&#x3C;lux-heading level=\"h2\" size=\"h1\">The quick brown fox&#x3C;/lux-heading></span></span>\n<span class=\"line\"><span>&#x3C;lux-heading level=\"h3\" size=\"h3\">The quick brown fox&#x3C;/lux-heading></span></span>\n<span class=\"line\"><span>&#x3C;lux-heading level=\"h4\" size=\"h5\">The quick brown fox&#x3C;/lux-heading></span></span>\n<span class=\"line\"><span>&#x3C;div class=\"do\"></span></span>\n<span class=\"line\"><span>      &#x3C;div class=\"do-dont-example\"></span></span>\n<span class=\"line\"><span>        &#x3C;lux-heading level=\"h1\">This is an h1&#x3C;/lux-heading></span></span>\n<span class=\"line\"><span>        &#x3C;lux-heading level=\"h2\" size=\"h2\">This is an h2&#x3C;/lux-heading></span></span>\n<span class=\"line\"><span>      &#x3C;/div></span></span>\n<span class=\"line\"><span>      &#x3C;p>Nest headings appropriately by level. You can pick the desired font size with the size prop.&#x3C;/p></span></span>\n<span class=\"line\"><span>    &#x3C;/div></span></span>\n<span class=\"line\"><span>&#x3C;div class=\"dont\"></span></span>\n<span class=\"line\"><span>      &#x3C;div class=\"do-dont-example\"></span></span>\n<span class=\"line\"><span>        &#x3C;lux-heading level=\"h2\" size=\"h2\">This is an h2&#x3C;/lux-heading></span></span>\n<span class=\"line\"><span>        &#x3C;lux-heading level=\"h1\">This is an h1&#x3C;/lux-heading></span></span>\n<span class=\"line\"><span>      &#x3C;/div></span></span>\n<span class=\"line\"><span>      &#x3C;p>If you nest headings out of order or skip levels, the lack of organization of content on the page will confuse users.&#x3C;/p></span></span>\n<span class=\"line\"><span>    &#x3C;/div></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/LuxHeading.story.vue
var _sfc_main = {
	__name: "LuxHeading.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = { LuxHeading: LuxHeading_default };
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
};
var _hoisted_1 = { class: "do" };
var _hoisted_2 = { class: "do-dont-example" };
var _hoisted_3 = { class: "dont" };
var _hoisted_4 = { class: "do-dont-example" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_Variant = resolveComponent("Variant");
	const _component_Story = resolveComponent("Story");
	return openBlock(), createBlock(_component_Story, {
		title: "LuxHeading",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [
			createVNode(_component_Variant, { title: "h1" }, {
				default: withCtx(() => [createVNode($setup["LuxHeading"], {
					level: "h1",
					hidden: ""
				}, {
					default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode("The quick brown fox", -1)])]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "h2" }, {
				default: withCtx(() => [createVNode($setup["LuxHeading"], {
					level: "h2",
					size: "h1"
				}, {
					default: withCtx(() => [..._cache[1] || (_cache[1] = [createTextVNode("The quick brown fox", -1)])]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "h3" }, {
				default: withCtx(() => [createVNode($setup["LuxHeading"], {
					level: "h3",
					size: "h3"
				}, {
					default: withCtx(() => [..._cache[2] || (_cache[2] = [createTextVNode("The quick brown fox", -1)])]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "h4" }, {
				default: withCtx(() => [createVNode($setup["LuxHeading"], {
					level: "h4",
					size: "h5"
				}, {
					default: withCtx(() => [..._cache[3] || (_cache[3] = [createTextVNode("The quick brown fox", -1)])]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "do" }, {
				default: withCtx(() => [createBaseVNode("div", _hoisted_1, [createBaseVNode("div", _hoisted_2, [createVNode($setup["LuxHeading"], { level: "h1" }, {
					default: withCtx(() => [..._cache[4] || (_cache[4] = [createTextVNode("This is an h1", -1)])]),
					_: 1
				}), createVNode($setup["LuxHeading"], {
					level: "h2",
					size: "h2"
				}, {
					default: withCtx(() => [..._cache[5] || (_cache[5] = [createTextVNode("This is an h2", -1)])]),
					_: 1
				})]), _cache[6] || (_cache[6] = createBaseVNode("p", null, " Nest headings appropriately by level. You can pick the desired font size with the size prop. ", -1))])]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "dont" }, {
				default: withCtx(() => [createBaseVNode("div", _hoisted_3, [createBaseVNode("div", _hoisted_4, [createVNode($setup["LuxHeading"], {
					level: "h2",
					size: "h2"
				}, {
					default: withCtx(() => [..._cache[7] || (_cache[7] = [createTextVNode("This is an h2", -1)])]),
					_: 1
				}), createVNode($setup["LuxHeading"], { level: "h1" }, {
					default: withCtx(() => [..._cache[8] || (_cache[8] = [createTextVNode("This is an h1", -1)])]),
					_: 1
				})]), _cache[9] || (_cache[9] = createBaseVNode("p", null, " If you nest headings out of order or skip levels, the lack of organization of content on the page will confuse users. ", -1))])]),
				_: 1
			})
		]),
		_: 1
	});
}
if (typeof LuxHeading_story_vue_vue_type_docs_index_0_lang_default === "function") LuxHeading_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxHeading_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxHeading.story.vue"]]);
_sfc_main.__file = "src/components/LuxHeading.story.vue";
//#endregion
export { LuxHeading_story_default as default };
