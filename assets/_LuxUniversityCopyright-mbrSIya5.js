import { Bt as resolveDynamicComponent, Ft as openBlock, Jt as withCtx, in as toDisplayString, mt as createBlock, nn as normalizeClass, yt as createTextVNode } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
//#region src/components/_LuxUniversityCopyright.vue
var _sfc_main = /*@__PURE__*/ Object.assign({
	name: "LuxUniversityCopyright",
	status: "ready",
	release: "1.0.0",
	type: "Element"
}, {
	__name: "_LuxUniversityCopyright",
	props: {
		/**
		* The html element name used for the wrapper.
		*/
		type: {
			type: String,
			default: "span"
		},
		theme: {
			type: String,
			default: "dark"
		}
	},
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
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createBlock(resolveDynamicComponent($setup.props.type), { class: normalizeClass(["lux-copyright", $setup.props.theme]) }, {
		default: withCtx(() => [createTextVNode(" © " + toDisplayString((/* @__PURE__ */ new Date()).getFullYear()) + " The Trustees of Princeton University ", 1)]),
		_: 1
	}, 8, ["class"]);
}
var _LuxUniversityCopyright_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [
	["render", _sfc_render],
	["__scopeId", "data-v-23626f83"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/_LuxUniversityCopyright.vue"]
]);
_sfc_main.__file = "src/components/_LuxUniversityCopyright.vue";
//#endregion
export { _LuxUniversityCopyright_default as t };
