import { Ft as openBlock, gt as createElementBlock } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
//#region src/components/icons/LuxIconBookmark.vue
var _sfc_main = /*@__PURE__*/ Object.assign({
	name: "LuxIconBookmark",
	status: "ready",
	release: "1.0.0",
	type: "Element"
}, {
	__name: "LuxIconBookmark",
	props: { 
	/**
	* The outline/stroke color for the bookmark icon.  If not specified,
	* it will use the iconColor of the parent LuxIconBase component.
	*/
lineColor: {
		required: false,
		type: String,
		default: "currentColor"
	} },
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = { props: __props };
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
var _hoisted_1 = ["stroke"];
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("path", {
		d: "M6 3\n  Q5 3 5 4\n  L5 20\n  Q5 21 6 20\n  L11 16\n  Q12 15 13 16\n  L18 20\n  Q19 21 19 19\n  L19 4\n  Q19 3 18 3\n  Z\n  ",
		stroke: $setup.props.lineColor,
		"stroke-width": 1.5
	}, null, 8, _hoisted_1);
}
var LuxIconBookmark_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/icons/LuxIconBookmark.vue"]]);
_sfc_main.__file = "src/components/icons/LuxIconBookmark.vue";
//#endregion
export { LuxIconBookmark_default as t };
