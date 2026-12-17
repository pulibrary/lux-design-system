import { Bt as resolveDynamicComponent, Ft as openBlock, Jt as withCtx, mt as createBlock, nn as normalizeClass, pt as createBaseVNode } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxLogoLibrary_default } from "./LuxLogoLibrary-CRjXbmpo.js";
//#region src/components/LuxLibraryLogo.vue
/**
* Used to identify that the site is a Princeton University site in the footer
* and links to princeton.edu.
*/
var _sfc_main = /*@__PURE__*/ Object.assign({
	name: "LuxLibraryLogo",
	status: "ready",
	release: "1.0.0",
	type: "Element"
}, {
	__name: "LuxLibraryLogo",
	props: {
		/**
		* The html element name used for the wrapper.
		*/
		type: {
			type: String,
			default: "div"
		},
		/**
		* Whether the theme is dark or light.
		*/
		theme: {
			type: String,
			default: "dark"
		}
	},
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = {
			props: __props,
			LuxLogoLibrary: LuxLogoLibrary_default
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
var _hoisted_1 = { href: "https://library.princeton.edu" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createBlock(resolveDynamicComponent($props.type), { class: normalizeClass(["lux-library-logo", $props.theme]) }, {
		default: withCtx(() => [createBaseVNode("a", _hoisted_1, [$props.theme === "dark" ? (openBlock(), createBlock($setup["LuxLogoLibrary"], {
			key: 0,
			class: "full-logo"
		})) : (openBlock(), createBlock($setup["LuxLogoLibrary"], {
			key: 1,
			color: "#000000",
			class: "full-logo"
		}))])]),
		_: 1
	}, 8, ["class"]);
}
var LuxLibraryLogo_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [
	["render", _sfc_render],
	["__scopeId", "data-v-67c6f236"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxLibraryLogo.vue"]
]);
_sfc_main.__file = "src/components/LuxLibraryLogo.vue";
//#endregion
export { LuxLibraryLogo_default as t };
