import { Ft as openBlock, gt as createElementBlock, pt as createBaseVNode } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
//#region src/components/logos/LuxLogoFacebook.vue
var _sfc_main = /*@__PURE__*/ Object.assign({
	name: "LuxLogoFacebook",
	status: "ready",
	release: "1.0.0",
	type: "Element"
}, {
	__name: "LuxLogoFacebook",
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
		* Facebook logo for social media sharing purposes.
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
	return openBlock(), createElementBlock("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: $props.width,
		height: $props.height,
		viewBox: "0 0 25 25",
		preserveAspectRatio: "xMinYMid",
		"aria-labelledby": "logo-facebook",
		role: "img",
		fill: "currentColor",
		class: "lux-logo-facebook"
	}, [..._cache[0] || (_cache[0] = [createBaseVNode("title", {
		id: "logo-facebook",
		lang: "en"
	}, "PUL Facebook", -1), createBaseVNode("g", null, [createBaseVNode("path", { d: "M18.768 7.465H14.5V5.56c0-.896.594-1.105 1.012-1.105H18.5V.513L14.171.5C10.244.5 9.5 3.438 9.5 5.32v2.144h-3v4h3v12h5v-12h3.851l.417-3.999z" }), createBaseVNode("path", {
		fill: "none",
		d: "M0 0h24v24H0z"
	})], -1)])], 8, _hoisted_1);
}
var LuxLogoFacebook_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/logos/LuxLogoFacebook.vue"]]);
_sfc_main.__file = "src/components/logos/LuxLogoFacebook.vue";
//#endregion
export { LuxLogoFacebook_default as t };
