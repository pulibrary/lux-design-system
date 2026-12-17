import { Ft as openBlock, gt as createElementBlock, pt as createBaseVNode } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as themeIsValid } from "./luxTheme-00-hqAHJ.js";
//#region src/components/icons/LuxIconCreativeCommonsBy.vue
var _sfc_main = /*@__PURE__*/ Object.assign({
	name: "LuxIconCreativeCommonsBy",
	status: "ready",
	release: "1.0.0",
	type: "Element"
}, {
	__name: "LuxIconCreativeCommonsBy",
	props: {
		/**
		* The width of the logo.
		*/
		width: {
			type: [Number, String],
			default: 30
		},
		/**
		* The height of the logo.
		*/
		height: {
			type: [Number, String],
			default: 30
		},
		theme: {
			default: "dark",
			validator: themeIsValid
		}
	},
	setup(__props, { expose: __expose }) {
		__expose();
		/**
		* Icons are used to visually communicate core parts of the product and
		* available actions. Please be aware that all elements must have closing tags (not "self-closing").
		* To add additional icons, please consult [the instructions](/#/Adding%20Icons).
		*/
		const __returned__ = { get themeIsValid() {
			return themeIsValid;
		} };
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
var _hoisted_1 = ["width", "height"];
var _hoisted_2 = ["fill"];
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		"xmlns:xlink": "http://www.w3.org/1999/xlink",
		x: "0px",
		y: "0px",
		viewBox: "5.5 -3.5 64 64",
		"enable-background": "new 5.5 -3.5 64 64",
		"xml:space": "preserve",
		width: $props.width,
		height: $props.height,
		role: "img",
		preserveAspectRatio: "xMinYMid",
		"aria-label": "attribution",
		class: "lux-icon-creative-commons-by"
	}, [createBaseVNode("g", null, [_cache[0] || (_cache[0] = createBaseVNode("circle", {
		cx: "37.637",
		cy: "28.806",
		r: "28.276"
	}, null, -1)), createBaseVNode("g", null, [createBaseVNode("path", {
		fill: $props.theme === "dark" ? "#FFFFFF" : "#000000",
		d: "M37.443-3.5c8.988,0,16.57,3.085,22.742,9.257C66.393,11.967,69.5,19.548,69.5,28.5c0,8.991-3.049,16.476-9.145,22.456\n			C53.879,57.319,46.242,60.5,37.443,60.5c-8.649,0-16.153-3.144-22.514-9.43C8.644,44.784,5.5,37.262,5.5,28.5\n			c0-8.761,3.144-16.342,9.429-22.742C21.101-0.415,28.604-3.5,37.443-3.5z M37.557,2.272c-7.276,0-13.428,2.553-18.457,7.657\n			c-5.22,5.334-7.829,11.525-7.829,18.572c0,7.086,2.59,13.22,7.77,18.398c5.181,5.182,11.352,7.771,18.514,7.771\n			c7.123,0,13.334-2.607,18.629-7.828c5.029-4.838,7.543-10.952,7.543-18.343c0-7.276-2.553-13.465-7.656-18.571\n			C50.967,4.824,44.795,2.272,37.557,2.272z M46.129,20.557v13.085h-3.656v15.542h-9.944V33.643h-3.656V20.557\n			c0-0.572,0.2-1.057,0.599-1.457c0.401-0.399,0.887-0.6,1.457-0.6h13.144c0.533,0,1.01,0.2,1.428,0.6\n			C45.918,19.5,46.129,19.986,46.129,20.557z M33.042,12.329c0-3.008,1.485-4.514,4.458-4.514s4.457,1.504,4.457,4.514\n			c0,2.971-1.486,4.457-4.457,4.457S33.042,15.3,33.042,12.329z"
	}, null, 8, _hoisted_2)])])], 8, _hoisted_1);
}
var LuxIconCreativeCommonsBy_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/icons/LuxIconCreativeCommonsBy.vue"]]);
_sfc_main.__file = "src/components/icons/LuxIconCreativeCommonsBy.vue";
//#endregion
export { LuxIconCreativeCommonsBy_default as t };
