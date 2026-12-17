import { Ft as openBlock, Jt as withCtx, bt as createVNode, mt as createBlock, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxIconBase_default } from "./LuxIconBase-CxIhAgmO.js";
import { t as LuxIconReportUnhealthy_default } from "./LuxIconReportUnhealthy-BLrkvQPq.js";
//#region src/components/icons/LuxIconReportUnhealthy.story.vue?vue&type=docs&index=0&lang.md
var LuxIconReportUnhealthy_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;lux-icon-base width=\"12\" height=\"12\" icon-name=\"Unhealthy Report\"></span></span>\n<span class=\"line\"><span>      &#x3C;lux-icon-report-unhealthy>&#x3C;/lux-icon-report-unhealthy></span></span>\n<span class=\"line\"><span>    &#x3C;/lux-icon-base></span></span>\n<span class=\"line\"><span>&#x3C;lux-icon-base icon-name=\"Unhealthy Report\"></span></span>\n<span class=\"line\"><span>      &#x3C;lux-icon-report-unhealthy>&#x3C;/lux-icon-report-unhealthy></span></span>\n<span class=\"line\"><span>    &#x3C;/lux-icon-base></span></span>\n<span class=\"line\"><span>&#x3C;lux-icon-base width=\"30\" height=\"30\" icon-name=\"Unhealthy Report\" icon-color=\"red\"></span></span>\n<span class=\"line\"><span>      &#x3C;lux-icon-report-unhealthy>&#x3C;/lux-icon-report-unhealthy></span></span>\n<span class=\"line\"><span>    &#x3C;/lux-icon-base></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/icons/LuxIconReportUnhealthy.story.vue
var _sfc_main = {
	__name: "LuxIconReportUnhealthy.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = {
			LuxIconReportUnhealthy: LuxIconReportUnhealthy_default,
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
		title: "Icons/LuxIconReportUnhealthy",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [
			createVNode(_component_Variant, { title: "you can pass in a smaller width and height as pr…" }, {
				default: withCtx(() => [createVNode($setup["LuxIconBase"], {
					width: "12",
					height: "12",
					"icon-name": "Unhealthy Report"
				}, {
					default: withCtx(() => [createVNode($setup["LuxIconReportUnhealthy"])]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "or you can use the default, which is 18" }, {
				default: withCtx(() => [createVNode($setup["LuxIconBase"], { "icon-name": "Unhealthy Report" }, {
					default: withCtx(() => [createVNode($setup["LuxIconReportUnhealthy"])]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "or make it a little bigger too, with colors :)" }, {
				default: withCtx(() => [createVNode($setup["LuxIconBase"], {
					width: "30",
					height: "30",
					"icon-name": "Unhealthy Report",
					"icon-color": "red"
				}, {
					default: withCtx(() => [createVNode($setup["LuxIconReportUnhealthy"])]),
					_: 1
				})]),
				_: 1
			})
		]),
		_: 1
	});
}
if (typeof LuxIconReportUnhealthy_story_vue_vue_type_docs_index_0_lang_default === "function") LuxIconReportUnhealthy_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxIconReportUnhealthy_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/icons/LuxIconReportUnhealthy.story.vue"]]);
_sfc_main.__file = "src/components/icons/LuxIconReportUnhealthy.story.vue";
//#endregion
export { LuxIconReportUnhealthy_story_default as default };
