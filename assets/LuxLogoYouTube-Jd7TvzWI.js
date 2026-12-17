import { Ft as openBlock, ct as Fragment, gt as createElementBlock, ht as createCommentVNode, pt as createBaseVNode } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
//#region src/components/logos/LuxLogoYouTube.vue
var _sfc_main = /*@__PURE__*/ Object.assign({
	name: "LuxLogoYouTube",
	status: "ready",
	release: "7.14.1",
	type: "Element"
}, {
	__name: "LuxLogoYouTube",
	props: {
		/**
		* The width of the logo.
		*/
		width: {
			type: [Number, String],
			default: 24
		},
		/**
		* The height of the logo.
		*/
		height: {
			type: [Number, String],
			default: 24
		}
	},
	setup(__props, { expose: __expose }) {
		__expose();
		/**
		* YouTube logo for social media sharing purposes.
		*/
		const __returned__ = {};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
var _hoisted_1 = ["width", "height"];
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock(Fragment, null, [createCommentVNode(" Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com\n    License - https://fontawesome.com/license/free\n    Copyright 2026 Fonticons, Inc. "), (openBlock(), createElementBlock("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: $props.width,
		height: $props.height,
		viewBox: "0 0 640 640",
		preserveAspectRatio: "xMinYMid",
		"aria-labelledby": "logo-you-tube",
		role: "img",
		fill: "currentColor",
		class: "lux-logo-you-tube"
	}, [..._cache[0] || (_cache[0] = [createBaseVNode("title", {
		id: "logo-you-tube",
		lang: "en"
	}, "PUL YouTube", -1), createBaseVNode("g", null, [createBaseVNode("path", { d: "M581.7 188.1C575.5 164.4 556.9 145.8 533.4 139.5C490.9 128 320.1 128 320.1 128C320.1 128 149.3 128 106.7 139.5C83.2 145.8 64.7 164.4 58.4 188.1C47 231 47 320.4 47 320.4C47 320.4 47 409.8 58.4 452.7C64.7 476.3 83.2 494.2 106.7 500.5C149.3 512 320.1 512 320.1 512C320.1 512 490.9 512 533.5 500.5C557 494.2 575.5 476.3 581.8 452.7C593.2 409.8 593.2 320.4 593.2 320.4C593.2 320.4 593.2 231 581.8 188.1zM264.2 401.6L264.2 239.2L406.9 320.4L264.2 401.6z" }), createBaseVNode("path", {
		fill: "none",
		d: "M0 0h24v24H0z"
	})], -1)])], 8, _hoisted_1))], 2112);
}
var LuxLogoYouTube_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/logos/LuxLogoYouTube.vue"]]);
_sfc_main.__file = "src/components/logos/LuxLogoYouTube.vue";
//#endregion
export { LuxLogoYouTube_default as t };
