import { Bt as resolveDynamicComponent, Ft as openBlock, Jt as withCtx, Rt as renderSlot, ht as createCommentVNode, mt as createBlock, nn as normalizeClass } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
//#region src/components/LuxHeading.vue
var _sfc_main = /*@__PURE__*/ Object.assign({
	name: "LuxHeading",
	status: "ready",
	release: "1.0.0",
	type: "Element"
}, {
	__name: "LuxHeading",
	props: {
		/**
		* The heading level used for the heading.
		* `h1, h2, h3, h4, h5, h6`
		*/
		level: {
			type: String,
			default: "h1",
			validator: (value) => {
				return value.match(/(h1|h2|h3|h4|h5|h6)/);
			}
		},
		/**
		* The size of the heading.
		* `h1, h2, h3, h4, h5, h6`
		*/
		size: {
			type: String,
			default: "h1",
			validator: (value) => {
				return value.match(/(h1|h2|h3|h4|h5|h6)/);
			}
		},
		/**
		* Whether the heading is visually hidden or not.
		* `true, false`
		*/
		hidden: {
			type: Boolean,
			default: false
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
	return openBlock(), createBlock(resolveDynamicComponent($setup.props.level), { class: normalizeClass(["lux-heading lux-stack lux-reset", [{ "lux-hidden": $setup.props.hidden }, $setup.props.size]]) }, {
		default: withCtx(() => [createCommentVNode(" @slot The text of your heading. "), renderSlot(_ctx.$slots, "default")]),
		_: 3
	}, 8, ["class"]);
}
var LuxHeading_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxHeading.vue"]]);
_sfc_main.__file = "src/components/LuxHeading.vue";
//#endregion
export { LuxHeading_default as t };
