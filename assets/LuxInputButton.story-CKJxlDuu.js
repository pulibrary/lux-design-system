import { Ft as openBlock, Jt as withCtx, bt as createVNode, mt as createBlock, yt as createTextVNode, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxInputButton_default } from "./LuxInputButton-Ca4RGDCX.js";
//#region src/components/LuxInputButton.story.vue?vue&type=docs&index=0&lang.md
var LuxInputButton_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;lux-input-button type=\"button\" variation=\"icon-prepend\" size=\"small\" icon=\"search\" hideLabel>Search&#x3C;/lux-input-button></span></span>\n<span class=\"line\"><span>&#x3C;lux-input-button variation=\"solid\" size=\"small\">Apply Changes&#x3C;/lux-input-button></span></span>\n<span class=\"line\"><span>&#x3C;lux-input-button type=\"button\" variation=\"solid\">Apply Changes&#x3C;/lux-input-button></span></span>\n<span class=\"line\"><span>&#x3C;lux-input-button type=\"button\" variation=\"solid\" size=\"large\" disabled>Apply Changes&#x3C;/lux-input-button></span></span>\n<span class=\"line\"><span>&#x3C;lux-input-button type=\"submit\" variation=\"solid\" block>Submit&#x3C;/lux-input-button></span></span>\n<span class=\"line\"><span>&#x3C;lux-input-button type=\"button\" variation=\"outline\">Manage Files&#x3C;/lux-input-button></span></span>\n<span class=\"line\"><span>&#x3C;lux-input-button type=\"button\" variation=\"text\">Manage Files&#x3C;/lux-input-button></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/LuxInputButton.story.vue
var _sfc_main = {
	__name: "LuxInputButton.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = { LuxInputButton: LuxInputButton_default };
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
		title: "LuxInputButton",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [
			createVNode(_component_Variant, { title: "use :focused sparingly and only when necessary t…" }, {
				default: withCtx(() => [createVNode($setup["LuxInputButton"], {
					type: "button",
					variation: "icon-prepend",
					size: "small",
					icon: "search",
					hideLabel: ""
				}, {
					default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode("Search", -1)])]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "solid" }, {
				default: withCtx(() => [createVNode($setup["LuxInputButton"], {
					variation: "solid",
					size: "small"
				}, {
					default: withCtx(() => [..._cache[1] || (_cache[1] = [createTextVNode("Apply Changes", -1)])]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "button" }, {
				default: withCtx(() => [createVNode($setup["LuxInputButton"], {
					type: "button",
					variation: "solid"
				}, {
					default: withCtx(() => [..._cache[2] || (_cache[2] = [createTextVNode("Apply Changes", -1)])]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "button (1)" }, {
				default: withCtx(() => [createVNode($setup["LuxInputButton"], {
					type: "button",
					variation: "solid",
					size: "large",
					disabled: ""
				}, {
					default: withCtx(() => [..._cache[3] || (_cache[3] = [createTextVNode("Apply Changes", -1)])]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "submit" }, {
				default: withCtx(() => [createVNode($setup["LuxInputButton"], {
					type: "submit",
					variation: "solid",
					block: ""
				}, {
					default: withCtx(() => [..._cache[4] || (_cache[4] = [createTextVNode("Submit", -1)])]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "button (2)" }, {
				default: withCtx(() => [createVNode($setup["LuxInputButton"], {
					type: "button",
					variation: "outline"
				}, {
					default: withCtx(() => [..._cache[5] || (_cache[5] = [createTextVNode("Manage Files", -1)])]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "button (3)" }, {
				default: withCtx(() => [createVNode($setup["LuxInputButton"], {
					type: "button",
					variation: "text"
				}, {
					default: withCtx(() => [..._cache[6] || (_cache[6] = [createTextVNode("Manage Files", -1)])]),
					_: 1
				})]),
				_: 1
			})
		]),
		_: 1
	});
}
if (typeof LuxInputButton_story_vue_vue_type_docs_index_0_lang_default === "function") LuxInputButton_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxInputButton_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxInputButton.story.vue"]]);
_sfc_main.__file = "src/components/LuxInputButton.story.vue";
//#endregion
export { LuxInputButton_story_default as default };
