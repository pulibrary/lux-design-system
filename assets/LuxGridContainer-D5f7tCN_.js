import { Bt as resolveDynamicComponent, Ft as openBlock, Jt as withCtx, Rt as renderSlot, ht as createCommentVNode, mt as createBlock, nn as normalizeClass } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
//#region src/components/LuxGridContainer.vue
var _sfc_main = /*@__PURE__*/ Object.assign({
	name: "LuxGridContainer",
	status: "ready",
	release: "1.0.0",
	type: "Element"
}, {
	__name: "LuxGridContainer",
	props: {
		/**
		* The html element name used for the grid container.
		*/
		type: {
			type: String,
			default: "div"
		},
		/**
		* Determines how the flexbox container is horizontally aligned. This value defaults to
		* having space between grid items. Options include `start`, `center`, and `end`.
		*/
		horizontal: {
			type: String,
			default: ""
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
	return openBlock(), createBlock(resolveDynamicComponent($setup.props.type), { class: normalizeClass(["lux-flex-container", $setup.props.horizontal]) }, {
		default: withCtx(() => [createCommentVNode(" @slot The grid items that live in your grid container. "), renderSlot(_ctx.$slots, "default", {}, void 0, true)]),
		_: 3
	}, 8, ["class"]);
}
var LuxGridContainer_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [
	["render", _sfc_render],
	["__scopeId", "data-v-ff6365ae"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxGridContainer.vue"]
]);
_sfc_main.__file = "src/components/LuxGridContainer.vue";
//#endregion
export { LuxGridContainer_default as t };
