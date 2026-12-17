import { Bt as resolveDynamicComponent, Ft as openBlock, Jt as withCtx, Rt as renderSlot, mt as createBlock, nn as normalizeClass, rn as normalizeStyle } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
//#region src/components/LuxWrapper.vue
var _sfc_main = /*@__PURE__*/ Object.assign({
	name: "LuxWrapper",
	status: "ready",
	release: "1.0.0",
	type: "Element"
}, {
	__name: "LuxWrapper",
	props: {
		/**
		* The html element name used for the wrapper.
		*/
		type: {
			type: String,
			default: "div"
		},
		/**
		* The maximum width of the wrapper. Default is set to 1440.
		*/
		maxWidth: {
			type: [String, Number],
			default: 1440
		},
		/**
		* Determines whether the wrapper takes up 100% of the parent container.
		*/
		fullWidth: {
			type: [String, Boolean],
			default: false
		},
		/**
		* Determines how the flexbox wrapper is horizontally aligned. This value defaults to
		* having space between grid items. Options include `start`, `center`, and `end`.
		*/
		horizontal: {
			type: String,
			default: ""
		}
	},
	setup(__props, { expose: __expose }) {
		__expose();
		/**
		* Used to build the outer wrapper of a page, including the page title and
		* associated actions. Wrapper can be span the full width of the viewport or limited to a max-width of 1440px.
		*/
		const __returned__ = {};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createBlock(resolveDynamicComponent($props.type), {
		class: normalizeClass([
			"lux-wrapper",
			{ "lux-full-width": $props.fullWidth },
			$props.horizontal
		]),
		style: normalizeStyle({ "max-width": $props.maxWidth + "px" })
	}, {
		default: withCtx(() => [renderSlot(_ctx.$slots, "default", {}, void 0, true)]),
		_: 3
	}, 8, ["class", "style"]);
}
var LuxWrapper_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [
	["render", _sfc_render],
	["__scopeId", "data-v-814c9aeb"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxWrapper.vue"]
]);
_sfc_main.__file = "src/components/LuxWrapper.vue";
//#endregion
export { LuxWrapper_default as t };
