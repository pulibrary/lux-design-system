import { Bt as resolveDynamicComponent, Ft as openBlock, Jt as withCtx, Lt as renderList, bt as createVNode, ct as Fragment, gt as createElementBlock, in as toDisplayString, mt as createBlock, nn as normalizeClass, pt as createBaseVNode, yt as createTextVNode } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxHyperlink_default } from "./LuxHyperlink-9XwrPwcN.js";
import { t as LuxWrapper_default } from "./LuxWrapper-BRHDiCuR.js";
import { t as _LuxUniversityCopyright_default } from "./_LuxUniversityCopyright-mbrSIya5.js";
import { t as LuxLogoUniversityWhite_default } from "./LuxLogoUniversityWhite-Dd61JdMW.js";
//#region src/components/_LuxUniversityPrivacyNotice.vue
/**
* Used to show the University’s Privacy Notice site in the footer.
*/
var _sfc_main$1 = /*@__PURE__*/ Object.assign({
	name: "LuxUniversityPrivacyNotice",
	status: "ready",
	release: "5.5.1",
	type: "Element"
}, {
	__name: "_LuxUniversityPrivacyNotice",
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
		const __returned__ = {
			props: __props,
			LuxHyperlink: LuxHyperlink_default
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createBlock(resolveDynamicComponent($setup.props.type), { class: normalizeClass(["lux-privacy-notice", $setup.props.theme]) }, {
		default: withCtx(() => [createVNode($setup["LuxHyperlink"], {
			href: "https://www.princeton.edu/privacy-notice",
			newTab: true
		}, {
			default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode("Princeton University Privacy Notice", -1)])]),
			_: 1
		})]),
		_: 1
	}, 8, ["class"]);
}
var _LuxUniversityPrivacyNotice_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [
	["render", _sfc_render$1],
	["__scopeId", "data-v-fbcf6a30"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/_LuxUniversityPrivacyNotice.vue"]
]);
_sfc_main$1.__file = "src/components/_LuxUniversityPrivacyNotice.vue";
//#endregion
//#region src/components/LuxUniversityFooter.vue
/**
* UniversityFooter includes footer elements required by the University. It may
* be used when the LibraryFooter is too heavy for or not fully relevant to the
* site in question.
* Don't forget to create a fallback for this component by providing the HTML
* rendering in _<noscript></noscript>_ tags.
*/
var _sfc_main = /*@__PURE__*/ Object.assign({
	name: "LuxUniversityFooter",
	status: "ready",
	release: "1.0.0",
	type: "Pattern",
	methods: { value: function(theme) {
		if (theme == "light" || theme == "shade") return theme;
		return "dark";
	} }
}, {
	__name: "LuxUniversityFooter",
	props: {
		/**
		* The html element name used for the container
		*/
		type: {
			type: String,
			default: "div"
		},
		/**
		* The maximum width of the wrapper. Default is set to 1440.
		*/
		maxWidth: {
			type: Number,
			default: 1440
		},
		/**
		* Whether the header is dark, shade, or light. Default is set to dark.
		*/
		theme: {
			type: String,
			default: "dark"
		},
		/**
		* Links are supplied via an array of objects containting `text` and `href` properties.  If no links are supplied then a default list is displayed.
		* To remove all links pass an empty array.
		*/
		links: {
			required: false,
			type: Array,
			default(rawProps) {
				return [
					{
						text: "Copyright Policy",
						href: "https://library.princeton.edu/about/policies/copyright-and-permissions-policies"
					},
					{
						text: "Privacy Notice",
						href: "https://www.princeton.edu/privacy-notice"
					},
					{
						text: "Accessibility Help",
						href: "https://accessibility.princeton.edu/help"
					},
					{
						text: "Diversity & Non-Discrimination",
						href: "https://inclusive.princeton.edu/about/our-commitment-equal-opportunity-and-non-discrimination"
					}
				];
			}
		}
	},
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = {
			props: __props,
			LuxUniversityCopyright: _LuxUniversityCopyright_default,
			LuxLogoUniversityWhite: LuxLogoUniversityWhite_default,
			LuxUniversityPrivacyNotice: _LuxUniversityPrivacyNotice_default,
			LuxWrapper: LuxWrapper_default
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
var _hoisted_1 = { class: "lux-footer-bottom bottom-layout" };
var _hoisted_2 = { class: "lux-university-links" };
var _hoisted_3 = ["href"];
var _hoisted_4 = { class: "lux-university-links center-panel" };
var _hoisted_5 = { class: "lux-university-links pu-logo-white" };
var _hoisted_6 = { href: "https://www.princeton.edu" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createBlock(resolveDynamicComponent($props.type), { class: normalizeClass(["lux-university-footer", $props.theme]) }, {
		default: withCtx(() => [createVNode($setup["LuxWrapper"], {
			class: "lux-footer-content",
			maxWidth: $props.maxWidth
		}, {
			default: withCtx(() => [createBaseVNode("div", _hoisted_1, [
				createBaseVNode("div", _hoisted_2, [(openBlock(true), createElementBlock(Fragment, null, renderList($props.links, (link, index) => {
					return openBlock(), createElementBlock("div", {
						class: "policy-links",
						key: index
					}, [createBaseVNode("a", { href: link.href }, toDisplayString(link.text), 9, _hoisted_3)]);
				}), 128))]),
				createBaseVNode("div", _hoisted_4, [createVNode($setup["LuxUniversityCopyright"], {
					type: "div",
					theme: _ctx.value($props.theme)
				}, null, 8, ["theme"])]),
				createBaseVNode("div", _hoisted_5, [createBaseVNode("a", _hoisted_6, [createVNode($setup["LuxLogoUniversityWhite"], {
					width: "200px",
					height: "72px",
					type: "div"
				})])])
			])]),
			_: 1
		}, 8, ["maxWidth"])]),
		_: 1
	}, 8, ["class"]);
}
var LuxUniversityFooter_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [
	["render", _sfc_render],
	["__scopeId", "data-v-ff32b8f0"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxUniversityFooter.vue"]
]);
_sfc_main.__file = "src/components/LuxUniversityFooter.vue";
//#endregion
export { LuxUniversityFooter_default as t };
