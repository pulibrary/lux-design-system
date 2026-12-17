import { Bt as resolveDynamicComponent, Ft as openBlock, Jt as withCtx, Rt as renderSlot, ht as createCommentVNode, mt as createBlock, nn as normalizeClass } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
//#region src/components/LuxTextStyle.vue
var _sfc_main = /*@__PURE__*/ Object.assign({
	name: "LuxTextStyle",
	status: "ready",
	release: "1.0.0",
	type: "Element"
}, {
	__name: "LuxTextStyle",
	props: {
		/**
		* The html element name used for the text
		*/
		type: {
			type: String,
			default: "p"
		},
		/**
		* Style variation to give additional meaning.
		* `default, disabled, strong, positive, negative,small,uppercase`
		*/
		variation: {
			type: String,
			default: "default",
			validator: (value) => {
				return value.match(/(default|disabled|strong|emphasis|positive|negative|small|uppercase)/);
			}
		},
		color: {
			type: String,
			default: "var(--color-rich-black)",
			validator: (value) => {
				return value.match(/(var\(--color-rich-black\)|grey-dark|red|green|blue)/);
			}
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
	return openBlock(), createBlock(resolveDynamicComponent($setup.props.type), { class: normalizeClass([
		"lux-text-style lux-stack lux-reset",
		$setup.props.variation,
		$setup.props.color
	]) }, {
		default: withCtx(() => [createCommentVNode(" @slot The text you'd like to style "), renderSlot(_ctx.$slots, "default")]),
		_: 3
	}, 8, ["class"]);
}
var LuxTextStyle_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxTextStyle.vue"]]);
_sfc_main.__file = "src/components/LuxTextStyle.vue";
//#endregion
export { LuxTextStyle_default as t };
