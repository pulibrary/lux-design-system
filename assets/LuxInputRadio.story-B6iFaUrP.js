import { Ft as openBlock, Jt as withCtx, bt as createVNode, mt as createBlock, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxInputRadio_default } from "./LuxInputRadio-C22oGGNs.js";
//#region src/components/LuxInputRadio.story.vue?vue&type=docs&index=0&lang.md
var LuxInputRadio_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;lux-input-radio</span></span>\n<span class=\"line\"><span>      id=\"foo\"</span></span>\n<span class=\"line\"><span>      vertical groupLabel=\"Where is my mind?\"</span></span>\n<span class=\"line\"><span>      :options=\"[</span></span>\n<span class=\"line\"><span>        {name: 'radio-group-name', value: 'In the clouds', id: 'radio-opt1', required: true},</span></span>\n<span class=\"line\"><span>        {name: 'radio-group-name', value: 'I don\\'t know', id: 'radio-opt2', disabled: true}</span></span>\n<span class=\"line\"><span>      ]\"></span></span>\n<span class=\"line\"><span>    &#x3C;/lux-input-radio></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/LuxInputRadio.story.vue
var _sfc_main = {
	__name: "LuxInputRadio.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = { LuxInputRadio: LuxInputRadio_default };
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
		title: "LuxInputRadio",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [createVNode(_component_Variant, { title: "foo" }, {
			default: withCtx(() => [createVNode($setup["LuxInputRadio"], {
				id: "foo",
				vertical: "",
				groupLabel: "Where is my mind?",
				options: [{
					name: "radio-group-name",
					value: "In the clouds",
					id: "radio-opt1",
					required: true
				}, {
					name: "radio-group-name",
					value: "I don't know",
					id: "radio-opt2",
					disabled: true
				}]
			})]),
			_: 1
		})]),
		_: 1
	});
}
if (typeof LuxInputRadio_story_vue_vue_type_docs_index_0_lang_default === "function") LuxInputRadio_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxInputRadio_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxInputRadio.story.vue"]]);
_sfc_main.__file = "src/components/LuxInputRadio.story.vue";
//#endregion
export { LuxInputRadio_story_default as default };
