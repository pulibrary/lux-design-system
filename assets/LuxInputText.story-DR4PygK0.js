import { Ft as openBlock, Jt as withCtx, bt as createVNode, mt as createBlock, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxInputText_default } from "./LuxInputText-CO3i5C09.js";
//#region src/components/LuxInputText.story.vue?vue&type=docs&index=0&lang.md
var LuxInputText_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;lux-input-text id=\"foo\" name=\"value\" label=\"Input\" :hide-label=\"true\" placeholder=\"Write your text\" helper=\"This is helper text to help the user fill out this field\" size=\"large\" required>&#x3C;/lux-input-text></span></span>\n<span class=\"line\"><span>&#x3C;lux-input-text id=\"foo\" name=\"value\" label=\"Input\" :hide-label=\"true\" placeholder=\"Write your text\" helper=\"This is helper text to help the user fill out this field\">&#x3C;/lux-input-text></span></span>\n<span class=\"line\"><span>&#x3C;lux-input-text id=\"foo\" name=\"value\" label=\"Input\" :hide-label=\"true\" placeholder=\"Write your text\" helper=\"This is helper text to help the user fill out this field\" size=\"small\">&#x3C;/lux-input-text></span></span>\n<span class=\"line\"><span>&#x3C;lux-input-text id=\"bar\" name=\"value\" label=\":hover\" hover placeholder=\"Write your text\">&#x3C;/lux-input-text></span></span>\n<span class=\"line\"><span>&#x3C;lux-input-text id=\"foe\" name=\"value\" label=\"[disabled]\" disabled placeholder=\"Disabled input\">&#x3C;/lux-input-text></span></span>\n<span class=\"line\"><span>&#x3C;lux-input-text id=\"foe\" name=\"value\" label=\"Textarea\" type=\"textarea\">&#x3C;/lux-input-text></span></span>\n<span class=\"line\"><span>&#x3C;lux-input-text id=\"foo\" name=\"value\" label=\"Icon\" placeholder=\"Write your text\" icon=\"alert\">&#x3C;/lux-input-text></span></span>\n<span class=\"line\"><span>&#x3C;lux-input-text id=\"foo\" name=\"value\" label=\"Icon\" placeholder=\"Write your text\" icon=\"calendar\">&#x3C;/lux-input-text></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/LuxInputText.story.vue
var _sfc_main = {
	__name: "LuxInputText.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = { LuxInputText: LuxInputText_default };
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
		title: "LuxInputText",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [
			createVNode(_component_Variant, { title: "foo" }, {
				default: withCtx(() => [createVNode($setup["LuxInputText"], {
					id: "foo",
					name: "value",
					label: "Input",
					"hide-label": true,
					placeholder: "Write your text",
					helper: "This is helper text to help the user fill out this field",
					size: "large",
					required: ""
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "foo (1)" }, {
				default: withCtx(() => [createVNode($setup["LuxInputText"], {
					id: "foo",
					name: "value",
					label: "Input",
					"hide-label": true,
					placeholder: "Write your text",
					helper: "This is helper text to help the user fill out this field"
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "foo (2)" }, {
				default: withCtx(() => [createVNode($setup["LuxInputText"], {
					id: "foo",
					name: "value",
					label: "Input",
					"hide-label": true,
					placeholder: "Write your text",
					helper: "This is helper text to help the user fill out this field",
					size: "small"
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "bar" }, {
				default: withCtx(() => [createVNode($setup["LuxInputText"], {
					id: "bar",
					name: "value",
					label: ":hover",
					hover: "",
					placeholder: "Write your text"
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "use :focused sparingly and only when necessary t…" }, {
				default: withCtx(() => [createVNode($setup["LuxInputText"], {
					id: "foe",
					name: "value",
					label: "[disabled]",
					disabled: "",
					placeholder: "Disabled input"
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "foe" }, {
				default: withCtx(() => [createVNode($setup["LuxInputText"], {
					id: "foe",
					name: "value",
					label: "Textarea",
					type: "textarea"
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "with icons" }, {
				default: withCtx(() => [createVNode($setup["LuxInputText"], {
					id: "foo",
					name: "value",
					label: "Icon",
					placeholder: "Write your text",
					icon: "alert"
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "foo (3)" }, {
				default: withCtx(() => [createVNode($setup["LuxInputText"], {
					id: "foo",
					name: "value",
					label: "Icon",
					placeholder: "Write your text",
					icon: "calendar"
				})]),
				_: 1
			})
		]),
		_: 1
	});
}
if (typeof LuxInputText_story_vue_vue_type_docs_index_0_lang_default === "function") LuxInputText_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxInputText_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxInputText.story.vue"]]);
_sfc_main.__file = "src/components/LuxInputText.story.vue";
//#endregion
export { LuxInputText_story_default as default };
