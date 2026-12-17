import { $t as ref, Ft as openBlock, Jt as withCtx, bt as createVNode, gt as createElementBlock, mt as createBlock, nn as normalizeClass } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxIconBase_default } from "./LuxIconBase-CxIhAgmO.js";
import { t as LuxIconFile_default } from "./LuxIconFile-D7qsPwTg.js";
//#region src/components/LuxMediaImage.vue
/**
* Media-Image is a component that is used to display an image,
* or an icon if the image can't be resolved.
*/
var _sfc_main = /*@__PURE__*/ Object.assign({
	name: "LuxMediaImage",
	status: "ready",
	release: "1.0.0",
	type: "Element"
}, {
	__name: "LuxMediaImage",
	props: {
		/**
		* The image displayed
		*/
		src: {
			type: String,
			default: null
		},
		/**
		* The alternative text describing the image. Do not include if image is decorative.
		*/
		alt: {
			type: String,
			default: ""
		},
		/**
		* Manually define the height of the image for a card
		*/
		height: {
			type: String,
			default: ""
		},
		/**
		* Whether the image fills the container maintaining aspect ratio and is cropped
		*/
		cover: {
			type: Boolean,
			default: false
		},
		/**
		* Whether the full image is contained within the container maintaining aspect ratio. Note that this property is not recommened for use when the `height` prop is used as it will show the background of the container.
		*/
		contain: {
			type: Boolean,
			default: false
		}
	},
	setup(__props, { expose: __expose }) {
		__expose();
		const props = __props;
		const __returned__ = {
			props,
			source: ref(props.src),
			ref,
			LuxIconBase: LuxIconBase_default,
			LuxIconFile: LuxIconFile_default
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
var _hoisted_1 = ["src", "alt"];
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("div", { class: normalizeClass(["lux-media-image lux-stack lux-reset", [$props.height, { "lux-default-thumbnail": !$setup.source }]]) }, [$setup.source ? (openBlock(), createElementBlock("img", {
		key: 0,
		onError: _cache[0] || (_cache[0] = ($event) => $setup.source = null),
		src: $setup.source,
		alt: $props.alt,
		class: normalizeClass([{ "lux-cover": $props.cover }, { "lux-contain": $props.contain }])
	}, null, 42, _hoisted_1)) : (openBlock(), createBlock($setup["LuxIconBase"], {
		key: 1,
		width: "50",
		height: "50",
		"icon-name": "file",
		"icon-color": "rgb(225,225,225)",
		"icon-hide": "true"
	}, {
		default: withCtx(() => [createVNode($setup["LuxIconFile"])]),
		_: 1
	}))], 2);
}
var LuxMediaImage_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [
	["render", _sfc_render],
	["__scopeId", "data-v-327f7a2b"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxMediaImage.vue"]
]);
_sfc_main.__file = "src/components/LuxMediaImage.vue";
//#endregion
export { LuxMediaImage_default as t };
