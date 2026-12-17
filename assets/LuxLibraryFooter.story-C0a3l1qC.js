import { Bt as resolveDynamicComponent, Ft as openBlock, Jt as withCtx, bt as createVNode, ft as computed, ht as createCommentVNode, in as toDisplayString, mt as createBlock, nn as normalizeClass, pt as createBaseVNode, yt as createTextVNode, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxInputText_default } from "./LuxInputText-CO3i5C09.js";
import { t as LuxInputButton_default } from "./LuxInputButton-Ca4RGDCX.js";
import { t as LuxLibraryLogo_default } from "./LuxLibraryLogo-BvmfHVHw.js";
import { t as LuxLogoFacebook_default } from "./LuxLogoFacebook-h9-d7bS1.js";
import { t as LuxLogoYouTube_default } from "./LuxLogoYouTube-Jd7TvzWI.js";
import { t as LuxLogoFriends_default } from "./LuxLogoFriends-35XMFgDc.js";
import { t as LuxLogoGovDocs_default } from "./LuxLogoGovDocs-CcK0W72Y.js";
import { t as LuxLogoInstagram_default } from "./LuxLogoInstagram-udAcHMZH.js";
import { t as LuxWrapper_default } from "./LuxWrapper-BRHDiCuR.js";
import { t as LuxUniversityFooter_default } from "./LuxUniversityFooter-DGP9r_Be.js";
//#region src/components/_LuxLibraryContactInfo.vue
var _sfc_main$3 = /*@__PURE__*/ Object.assign({
	name: "LuxLibraryContactInfo",
	status: "ready",
	release: "1.0.0",
	type: "Element"
}, {
	__name: "_LuxLibraryContactInfo",
	props: {
		/**
		* The html element name used for the wrapper.
		*/
		type: {
			type: String,
			default: "div"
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
function _sfc_render$3(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createBlock(resolveDynamicComponent($setup.props.type), { class: normalizeClass(["lux-library-contact", $setup.props.theme]) }, {
		default: withCtx(() => [..._cache[0] || (_cache[0] = [createBaseVNode("div", {
			itemscope: "",
			itemtype: "http://schema.org/Organization"
		}, [createBaseVNode("div", {
			itemscope: "",
			itemtype: "http://schema.org/PostalAddress"
		}, [
			createBaseVNode("span", { itemprop: "streetAddress" }, "One Washington Road"),
			createTextVNode(),
			createBaseVNode("br"),
			createBaseVNode("span", { itemprop: "addressLocality" }, "Princeton"),
			createTextVNode(", "),
			createBaseVNode("span", { itemprop: "addressRegion" }, "NJ"),
			createBaseVNode("span", { itemprop: "postalCode" }, " 08544-2098"),
			createTextVNode(),
			createBaseVNode("span", { itemprop: "addressCountry" }, "USA")
		]), createBaseVNode("div", { class: "phone" }, [createBaseVNode("span", { itemprop: "telephone" }, [createBaseVNode("a", { href: "tel:1-609-258-1470" }, "(609) 258-1470")])])], -1)])]),
		_: 1
	}, 8, ["class"]);
}
var _LuxLibraryContactInfo_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$3, [
	["render", _sfc_render$3],
	["__scopeId", "data-v-6d9ab381"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/_LuxLibraryContactInfo.vue"]
]);
_sfc_main$3.__file = "src/components/_LuxLibraryContactInfo.vue";
//#endregion
//#region src/components/_LuxSubscribeNewsletter.vue
/**
* Used to add a Subscribe Newsletter input.
*/
var _sfc_main$2 = /*@__PURE__*/ Object.assign({
	name: "LuxSubscribeNewsletter",
	status: "ready",
	release: "5.2.0",
	type: "Element"
}, {
	__name: "_LuxSubscribeNewsletter",
	props: {
		/**
		* The html element name used for the wrapper.
		*/
		type: {
			type: String,
			default: "div"
		},
		buttonLabel: {
			type: String,
			default: "Subscribe"
		}
	},
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = {
			props: __props,
			LuxInputButton: LuxInputButton_default,
			LuxInputText: LuxInputText_default
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
var _hoisted_1$1 = {
	id: "mc-embedded-subscribe-form",
	action: "https://princeton.us4.list-manage.com/subscribe/post?u=f1159e2c2a8bc35d62147f282&id=6c19fe9a37",
	method: "post",
	name: "mc-embedded-subscribe-form",
	class: "validate",
	target: "_blank",
	novalidate: ""
};
var _hoisted_2$1 = {
	id: "mc_embed_signup_scroll",
	class: "newsletter-signup"
};
function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createBlock(resolveDynamicComponent($setup.props.type), { class: "lux-subscribe-newsletter" }, {
		default: withCtx(() => [createBaseVNode("form", _hoisted_1$1, [createBaseVNode("div", _hoisted_2$1, [
			createVNode($setup["LuxInputText"], {
				id: "mce-EMAIL",
				type: "email",
				name: "EMAIL",
				label: "Email address",
				hideLabel: true
			}),
			createVNode($setup["LuxInputButton"], {
				id: "mc-embedded-subscribe",
				type: "submit",
				name: "subscribe",
				class: "lux-subscribe-newsletter",
				variation: "outline",
				"aria-describedby": "describe-mailchimp-form"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString($props.buttonLabel), 1)]),
				_: 1
			}),
			_cache[0] || (_cache[0] = createBaseVNode("div", { id: "describe-mailchimp-form" }, "Opens the form in a new tab", -1)),
			createCommentVNode(" The following input is only to catch bots. User will not see the field "),
			_cache[1] || (_cache[1] = createBaseVNode("div", {
				style: {
					"position": "absolute",
					"left": "-5000px"
				},
				"aria-hidden": "true"
			}, [createBaseVNode("input", {
				type: "text",
				name: "b_f1159e2c2a8bc35d62147f282_6c19fe9a37",
				tabindex: "-1",
				value: ""
			})], -1))
		])])]),
		_: 1
	});
}
var _LuxSubscribeNewsletter_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$2, [
	["render", _sfc_render$2],
	["__scopeId", "data-v-810f0286"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/_LuxSubscribeNewsletter.vue"]
]);
_sfc_main$2.__file = "src/components/_LuxSubscribeNewsletter.vue";
//#endregion
//#region src/components/LuxLibraryFooter.vue
/**
* LibraryFooter is the preferred Footer styling/behavior for the PUL main
* website. Other sites tightly integrated with the main site may also want
* to use this footer.
* Don't forget to create a fallback for this component by providing the HTML
* rendering in _<noscript></noscript>_ tags.
*/
var _sfc_main$1 = /*@__PURE__*/ Object.assign({
	name: "LuxLibraryFooter",
	status: "ready",
	release: "1.0.0",
	type: "Pattern"
}, {
	__name: "LuxLibraryFooter",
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
		}
	},
	setup(__props, { expose: __expose }) {
		__expose();
		const props = __props;
		const __returned__ = {
			props,
			theme: computed(() => {
				if (props.theme == "light" || props.theme == "shade") return props.theme;
				return "dark";
			}),
			computed,
			LuxLibraryContactInfo: _LuxLibraryContactInfo_default,
			LuxLibraryLogo: LuxLibraryLogo_default,
			LuxLogoFacebook: LuxLogoFacebook_default,
			LuxLogoYouTube: LuxLogoYouTube_default,
			LuxLogoFriends: LuxLogoFriends_default,
			LuxLogoGovDocs: LuxLogoGovDocs_default,
			LuxLogoInstagram: LuxLogoInstagram_default,
			LuxSubscribeNewsletter: _LuxSubscribeNewsletter_default,
			LuxWrapper: LuxWrapper_default,
			LuxUniversityFooter: LuxUniversityFooter_default
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
var _hoisted_1 = { class: "lux-footer-main" };
var _hoisted_2 = { class: "lux-library-links contact-info-layout" };
var _hoisted_3 = { class: "lux-library-links subscribe-layout" };
var _hoisted_4 = { class: "social-pul-icons" };
var _hoisted_5 = { href: "http://www.facebook.com/PULibrary" };
var _hoisted_6 = { href: "https://www.instagram.com/PULibrary/" };
var _hoisted_7 = { href: "https://www.youtube.com/@PrincetonUniversityLibrary" };
var _hoisted_8 = { href: "https://libguides.princeton.edu/usgovdocs" };
var _hoisted_9 = { href: "https://fpul.princeton.edu/" };
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createBlock(resolveDynamicComponent($setup.props.type), { class: normalizeClass(["lux-library-footer", $setup.theme]) }, {
		default: withCtx(() => [createVNode($setup["LuxWrapper"], {
			class: "lux-footer-content",
			maxWidth: $setup.props.maxWidth
		}, {
			default: withCtx(() => [createBaseVNode("div", _hoisted_1, [
				createBaseVNode("div", _hoisted_2, [createBaseVNode("div", null, [createVNode($setup["LuxLibraryLogo"], { theme: $setup.theme }, null, 8, ["theme"]), createVNode($setup["LuxLibraryContactInfo"], { theme: $setup.theme }, null, 8, ["theme"])])]),
				createBaseVNode("div", _hoisted_3, [
					_cache[0] || (_cache[0] = createBaseVNode("h2", null, "Subscribe to our Newsletter", -1)),
					createVNode($setup["LuxSubscribeNewsletter"], { type: "div" }),
					createBaseVNode("div", _hoisted_4, [
						createBaseVNode("a", _hoisted_5, [createVNode($setup["LuxLogoFacebook"], {
							width: "24",
							height: "24"
						})]),
						createBaseVNode("a", _hoisted_6, [createVNode($setup["LuxLogoInstagram"], {
							width: "24",
							height: "24"
						})]),
						createBaseVNode("a", _hoisted_7, [createVNode($setup["LuxLogoYouTube"], {
							width: "32",
							height: "32"
						})]),
						createBaseVNode("a", _hoisted_8, [createVNode($setup["LuxLogoGovDocs"], {
							width: "30",
							height: "30"
						})]),
						createBaseVNode("a", _hoisted_9, [createVNode($setup["LuxLogoFriends"], {
							width: "120",
							height: "35"
						})])
					])
				]),
				_cache[1] || (_cache[1] = createBaseVNode("div", { class: "lux-library-links" }, [createBaseVNode("nav", {
					role: "navigation",
					"aria-label": "Library Staff"
				}, [createBaseVNode("ul", null, [
					createBaseVNode("li", null, [createBaseVNode("a", { href: "https://library.princeton.edu/library-staff" }, "For Library Staff")]),
					createBaseVNode("li", null, [createBaseVNode("a", { href: "https://library.princeton.edu/about/staff-directory" }, "Staff Directory")]),
					createBaseVNode("li", null, [createBaseVNode("a", { href: "https://library.princeton.edu/about/employment" }, "Library Jobs")])
				])])], -1))
			])]),
			_: 1
		}, 8, ["maxWidth"]), createVNode($setup["LuxUniversityFooter"], { theme: $setup.theme }, null, 8, ["theme"])]),
		_: 1
	}, 8, ["class"]);
}
var LuxLibraryFooter_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [
	["render", _sfc_render$1],
	["__scopeId", "data-v-a1901a6e"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxLibraryFooter.vue"]
]);
_sfc_main$1.__file = "src/components/LuxLibraryFooter.vue";
//#endregion
//#region src/components/LuxLibraryFooter.story.vue?vue&type=docs&index=0&lang.md
var LuxLibraryFooter_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;lux-library-footer theme=\"dark\">&#x3C;/lux-library-footer></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/LuxLibraryFooter.story.vue
var _sfc_main = {
	__name: "LuxLibraryFooter.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = { LuxLibraryFooter: LuxLibraryFooter_default };
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_Variant = resolveComponent("Variant");
	const _component_Story = resolveComponent("Story");
	return openBlock(), createBlock(_component_Story, {
		title: "LuxLibraryFooter",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [createVNode(_component_Variant, { title: "dark" }, {
			default: withCtx(() => [createVNode($setup["LuxLibraryFooter"], { theme: "dark" })]),
			_: 1
		})]),
		_: 1
	});
}
if (typeof LuxLibraryFooter_story_vue_vue_type_docs_index_0_lang_default === "function") LuxLibraryFooter_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxLibraryFooter_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxLibraryFooter.story.vue"]]);
_sfc_main.__file = "src/components/LuxLibraryFooter.story.vue";
//#endregion
export { LuxLibraryFooter_story_default as default };
