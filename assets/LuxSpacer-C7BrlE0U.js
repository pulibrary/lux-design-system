import { Bt as resolveDynamicComponent, Ft as openBlock, Jt as withCtx, Rt as renderSlot, ht as createCommentVNode, mt as createBlock } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
//#region src/components/LuxSpacer.vue
var _sfc_main = /*@__PURE__*/ Object.assign({
	name: "LuxSpacer",
	status: "ready",
	release: "1.0.0",
	type: "Element"
}, {
	__name: "LuxSpacer",
	props: { 
	/**
	* The html element name used for the wrapper.
	*/
type: {
		type: String,
		default: "div"
	} },
	setup(__props, { expose: __expose }) {
		__expose();
		/**
		* Used to fill available space or make space between two components.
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
	return openBlock(), createBlock(resolveDynamicComponent($props.type), { class: "lux-spacer" }, {
		default: withCtx(() => [createCommentVNode(" @slot Optional: some content that should be spaced. "), renderSlot(_ctx.$slots, "default", {}, void 0, true)]),
		_: 3
	});
}
var LuxSpacer_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [
	["render", _sfc_render],
	["__scopeId", "data-v-519f3548"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxSpacer.vue"]
]);
_sfc_main.__file = "src/components/LuxSpacer.vue";
//#endregion
export { LuxSpacer_default as t };
