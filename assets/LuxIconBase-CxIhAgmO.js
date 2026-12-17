import { Ft as openBlock, Rt as renderSlot, ft as computed, gt as createElementBlock, ht as createCommentVNode, in as toDisplayString } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
//#region src/components/icons/LuxIconBase.vue
/**
* Icons are used to visually communicate core parts of the product and
* available actions. Please be aware that all elements must have closing tags (not "self-closing").
* To add additional icons, please consult [the instructions](/#/Adding%20Icons).
*/
var _sfc_main = /*@__PURE__*/ Object.assign({
	name: "LuxIconBase",
	status: "ready",
	release: "1.0.0",
	type: "Element"
}, {
	__name: "LuxIconBase",
	props: {
		/**
		* The name of the icon to display. Also used as the accessible name of the icon.
		*/
		iconName: {
			required: false,
			type: String,
			default: ""
		},
		/**
		* The width of the icon. For square icons use values of `11px, 13px,
		* 16px, 24px, 36px, 48px, 64px` to follow visual heirachy set by
		* typography.
		*/
		width: {
			type: [Number, String],
			default: 24
		},
		/**
		* The height of the icon. For square icons use values of `11px, 13px,
		* 16px, 24px, 36px, 48px, 64px` to follow visual heirachy set by
		* typography.
		*/
		height: {
			type: [Number, String],
			default: 24
		},
		/**
		* The fill color of the SVG icon.
		*/
		iconColor: {
			type: String,
			default: "currentColor"
		},
		/**
		* If set, put the SVG icon in a circle with the specified color.
		*/
		circleColor: { type: String },
		/**
		* Hides decorative icon from screen readers
		*/
		iconHide: {
			type: [String, Boolean],
			default: false
		}
	},
	setup(__props, { expose: __expose }) {
		__expose();
		const props = __props;
		const __returned__ = {
			props,
			iconTitleId: computed(() => {
				return props.iconName.toLowerCase().replace(/[^\w\d\s-_]/g, "").trim().replace(/\s/g, "-");
			}),
			computed
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
var _hoisted_1 = { class: "lux-icon" };
var _hoisted_2 = [
	"width",
	"height",
	"color",
	"aria-labelledby",
	"aria-hidden"
];
var _hoisted_3 = ["id"];
var _hoisted_4 = ["fill"];
var _hoisted_5 = ["fill"];
var _hoisted_6 = ["fill"];
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("div", _hoisted_1, [(openBlock(), createElementBlock("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: $props.width,
		height: $props.height,
		color: $props.iconColor,
		viewBox: "0 0 24 24",
		overflow: "visible",
		"aria-labelledby": $setup.iconTitleId,
		"aria-hidden": $props.iconHide,
		role: "img"
	}, [
		$props.iconName ? (openBlock(), createElementBlock("title", {
			key: 0,
			id: $setup.iconTitleId,
			lang: "en"
		}, toDisplayString($props.iconName), 9, _hoisted_3)) : createCommentVNode("v-if", true),
		$props.circleColor ? (openBlock(), createElementBlock("circle", {
			key: 1,
			cx: "50%",
			cy: "50%",
			r: "11.8",
			fill: $props.circleColor
		}, null, 8, _hoisted_4)) : createCommentVNode("v-if", true),
		$props.circleColor ? (openBlock(), createElementBlock("g", {
			key: 2,
			fill: $props.iconColor,
			transform: "translate(4.8, 4.8) scale(0.6)"
		}, [renderSlot(_ctx.$slots, "default", {}, void 0, true)], 8, _hoisted_5)) : (openBlock(), createElementBlock("g", {
			key: 3,
			fill: $props.iconColor
		}, [renderSlot(_ctx.$slots, "default", {}, void 0, true)], 8, _hoisted_6))
	], 8, _hoisted_2))]);
}
var LuxIconBase_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [
	["render", _sfc_render],
	["__scopeId", "data-v-6dc5806d"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/icons/LuxIconBase.vue"]
]);
_sfc_main.__file = "src/components/icons/LuxIconBase.vue";
//#endregion
export { LuxIconBase_default as t };
