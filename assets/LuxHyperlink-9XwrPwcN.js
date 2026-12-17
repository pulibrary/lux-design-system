import { Ft as openBlock, Jt as withCtx, Rt as renderSlot, bt as createVNode, gt as createElementBlock, ht as createCommentVNode, mt as createBlock, nn as normalizeClass } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxIconBase_default } from "./LuxIconBase-CxIhAgmO.js";
import { t as LuxIconNewTab_default } from "./LuxIconNewTab-luDi7w72.js";
//#region src/components/LuxHyperlink.vue
/**
* Used to create hyperlinks as text or buttons. Can also be used on Card component
* sub-elements to make the entire card click-able.
*/
var _sfc_main = /*@__PURE__*/ Object.assign({
	name: "LuxHyperlink",
	status: "ready",
	release: "1.0.0",
	type: "Element"
}, {
	__name: "LuxHyperlink",
	props: {
		/**
		* The href value of the link.
		*/
		href: {
			type: String,
			default: "",
			required: true
		},
		/**
		* Whether the link appears as text or as a button. Options include `button solid`
		* and `button outline`.
		*/
		variation: {
			type: String,
			default: "link",
			validator: (value) => {
				return value.match(/(link|button)/);
			}
		},
		/**
		* Sets the size of the button `small`, `medium`, `large`
		*/
		size: {
			type: String,
			default: "medium",
			validator: (value) => {
				return value.match(/(small|medium|large)/);
			}
		},
		/**
		* Should the link open in a new tab?  This can be
		* disconcerting, so don't use it unless necessary.
		*/
		newTab: {
			type: Boolean,
			default: false
		},
		/**
		* Should the link have an underline?
		*/
		underline: {
			type: Boolean,
			default: false
		}
	},
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = {
			props: __props,
			LuxIconBase: LuxIconBase_default,
			LuxIconNewTab: LuxIconNewTab_default
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
var _hoisted_1 = ["href", "target"];
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("a", {
		href: $setup.props.href,
		class: normalizeClass([
			"lux-link",
			$setup.props.variation,
			$setup.props.size,
			$setup.props.underline ? "lux-link-underline" : ""
		]),
		target: $setup.props.newTab ? "_blank" : null
	}, [
		createCommentVNode(" @slot The text of your hyperlink. "),
		renderSlot(_ctx.$slots, "default", {}, void 0, true),
		$setup.props.newTab ? (openBlock(), createBlock($setup["LuxIconBase"], {
			key: 0,
			width: "14",
			height: "14",
			"icon-name": "(opens in new tab)"
		}, {
			default: withCtx(() => [createVNode($setup["LuxIconNewTab"])]),
			_: 1
		})) : createCommentVNode("v-if", true)
	], 10, _hoisted_1);
}
var LuxHyperlink_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [
	["render", _sfc_render],
	["__scopeId", "data-v-7cb0fc63"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxHyperlink.vue"]
]);
_sfc_main.__file = "src/components/LuxHyperlink.vue";
//#endregion
export { LuxHyperlink_default as t };
