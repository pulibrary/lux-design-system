import { Bt as resolveDynamicComponent, Ft as openBlock, Jt as withCtx, bt as createVNode, in as toDisplayString, mt as createBlock, nn as normalizeClass, pt as createBaseVNode, yt as createTextVNode, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxLogoFacebook_default } from "./LuxLogoFacebook-h9-d7bS1.js";
import { t as LuxLogoFriends_default } from "./LuxLogoFriends-35XMFgDc.js";
import { t as LuxLogoGovDocs_default } from "./LuxLogoGovDocs-CcK0W72Y.js";
import { t as _LuxUniversityCopyright_default } from "./_LuxUniversityCopyright-mbrSIya5.js";
//#region src/components/_LuxLibraryContactInfoOld.vue
/**
* Used to show Library's contact information, including address and phone, is
* clear and in the footer.
*/
var _sfc_main$4 = /*@__PURE__*/ Object.assign({
	name: "LibraryContactInfoOld",
	status: "ready",
	release: "5.2.0",
	type: "Element"
}, {
	__name: "_LuxLibraryContactInfoOld",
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
		const __returned__ = {
			props: __props,
			LuxLogoFacebook: LuxLogoFacebook_default,
			LuxLogoGovDocs: LuxLogoGovDocs_default,
			LuxLogoFriends: LuxLogoFriends_default
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
var _hoisted_1$1 = { class: "icons" };
var _hoisted_2 = { href: "http://www.facebook.com/PULibrary" };
var _hoisted_3 = { href: "https://www.youtube.com/@PrincetonUniversityLibrary" };
var _hoisted_4 = { href: "https://libguides.princeton.edu/usgovdocs" };
var _hoisted_5 = { href: "https://fpul.princeton.edu/" };
function _sfc_render$4(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_lux_logo_you_tube = resolveComponent("lux-logo-you-tube");
	return openBlock(), createBlock(resolveDynamicComponent($setup.props.type), { class: "lux-library-contact" }, {
		default: withCtx(() => [_cache[0] || (_cache[0] = createBaseVNode("div", {
			itemscope: "",
			itemtype: "http://schema.org/Organization"
		}, [
			createBaseVNode("h2", { itemprop: "name" }, "Princeton University Library"),
			createBaseVNode("div", {
				itemscope: "",
				itemtype: "http://schema.org/PostalAddress"
			}, [
				createBaseVNode("span", { itemprop: "streetAddress" }, "One Washington Road"),
				createTextVNode(),
				createBaseVNode("br"),
				createBaseVNode("span", { itemprop: "addressLocality" }, "Princeton"),
				createTextVNode(", "),
				createBaseVNode("span", { itemprop: "addressRegion" }, "NJ"),
				createBaseVNode("span", { itemprop: "postalCode" }, " 08544"),
				createTextVNode(),
				createBaseVNode("span", { itemprop: "addressCountry" }, "USA")
			]),
			createBaseVNode("span", { itemprop: "telephone" }, [createBaseVNode("a", { href: "tel:1-609-258-1470" }, "(609) 258-1470")])
		], -1)), createBaseVNode("ul", _hoisted_1$1, [
			createBaseVNode("li", null, [createBaseVNode("a", _hoisted_2, [createVNode($setup["LuxLogoFacebook"], {
				width: "24",
				height: "24"
			})])]),
			createBaseVNode("li", null, [createBaseVNode("a", _hoisted_3, [createVNode(_component_lux_logo_you_tube, {
				width: "32",
				height: "32"
			})])]),
			createBaseVNode("li", null, [createBaseVNode("a", _hoisted_4, [createVNode($setup["LuxLogoGovDocs"], {
				width: "24",
				height: "24"
			})])]),
			createBaseVNode("li", null, [createBaseVNode("a", _hoisted_5, [createVNode($setup["LuxLogoFriends"], {
				width: "87",
				height: "24"
			})])])
		])]),
		_: 1
	});
}
var _LuxLibraryContactInfoOld_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$4, [
	["render", _sfc_render$4],
	["__scopeId", "data-v-48923b1f"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/_LuxLibraryContactInfoOld.vue"]
]);
_sfc_main$4.__file = "src/components/_LuxLibraryContactInfoOld.vue";
//#endregion
//#region src/components/_LuxUniversityAccessibilityOld.vue
var _sfc_main$3 = /*@__PURE__*/ Object.assign({
	name: "LuxUniversityAccessibilityOld",
	status: "ready",
	release: "5.2.0",
	type: "Element"
}, {
	__name: "_LuxUniversityAccessibilityOld",
	props: { 
	/**
	* The html element name used for the wrapper.
	*/
type: {
		type: String,
		default: "span"
	} },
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
	return openBlock(), createBlock(resolveDynamicComponent($setup.props.type), { class: "lux-accessibility" }, {
		default: withCtx(() => [..._cache[0] || (_cache[0] = [createBaseVNode("a", { href: "https://accessibility.princeton.edu/help" }, "Accessibility", -1)])]),
		_: 1
	});
}
var _LuxUniversityAccessibilityOld_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$3, [
	["render", _sfc_render$3],
	["__scopeId", "data-v-877dfdf9"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/_LuxUniversityAccessibilityOld.vue"]
]);
_sfc_main$3.__file = "src/components/_LuxUniversityAccessibilityOld.vue";
//#endregion
//#region src/components/_LuxUniversityCopyrightOld.vue
var _sfc_main$2 = /*@__PURE__*/ Object.assign({
	name: "LuxUniversityCopyrightOld",
	status: "ready",
	release: "5.2.0",
	type: "Element"
}, {
	__name: "_LuxUniversityCopyrightOld",
	props: { 
	/**
	* The html element name used for the wrapper.
	*/
type: {
		type: String,
		default: "span"
	} },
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
function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createBlock(resolveDynamicComponent($setup.props.type), { class: "lux-copyright" }, {
		default: withCtx(() => [createTextVNode(" © " + toDisplayString((/* @__PURE__ */ new Date()).getFullYear()) + " The Trustees of Princeton University ", 1)]),
		_: 1
	});
}
var _LuxUniversityCopyrightOld_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$2, [
	["render", _sfc_render$2],
	["__scopeId", "data-v-77c497c0"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/_LuxUniversityCopyrightOld.vue"]
]);
_sfc_main$2.__file = "src/components/_LuxUniversityCopyrightOld.vue";
//#endregion
//#region src/components/LuxSpecialCollectionsFooter.vue
/**
* LibraryFooter is the preferred Footer styling/behavior for PUL websites.
* Don't forget to create a fallback for this component by providing the HTML
* rendering in _<noscript></noscript>_ tags.
*/
var _sfc_main$1 = /*@__PURE__*/ Object.assign({
	name: "LuxSpecialCollectionsFooter",
	status: "ready",
	release: "1.0.0",
	type: "Pattern",
	components: {
		LuxLibraryContactInfoOld: _LuxLibraryContactInfoOld_default,
		LuxUniversityCopyright: _LuxUniversityCopyright_default,
		LuxUniversityAccessibilityOld: _LuxUniversityAccessibilityOld_default
	}
}, {
	__name: "LuxSpecialCollectionsFooter",
	props: {
		/**
		* The html element name used for the container
		*/
		type: {
			type: String,
			default: "div"
		},
		/**
		* The maximum width of the wrapper. Default is set to 1170.
		*/
		maxWidth: {
			type: Number,
			default: 1170
		}
	},
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = {
			LuxLibraryContactInfoOld: _LuxLibraryContactInfoOld_default,
			LuxUniversityCopyright: _LuxUniversityCopyright_default,
			LuxUniversityAccessibilityOld: _LuxUniversityAccessibilityOld_default,
			LuxUniversityCopyrightOld: _LuxUniversityCopyrightOld_default
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
var _hoisted_1 = { class: "lux-library-links" };
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_lux_logo_university = resolveComponent("lux-logo-university");
	const _component_lux_wrapper = resolveComponent("lux-wrapper");
	return openBlock(), createBlock(resolveDynamicComponent($props.type), { class: normalizeClass(["lux-special-collections-footer"]) }, {
		default: withCtx(() => [createVNode(_component_lux_wrapper, {
			class: "lux-footer-content",
			maxWidth: $props.maxWidth
		}, {
			default: withCtx(() => [
				_cache[0] || (_cache[0] = createBaseVNode("div", { class: "lux-library-links" }, [createBaseVNode("nav", {
					role: "navigation",
					"aria-label": "About Archival Collections"
				}, [createBaseVNode("h2", null, [createBaseVNode("a", { href: "/research_help" }, "About Archival Collections")]), createBaseVNode("ul", null, [
					createBaseVNode("li", null, [createBaseVNode("a", { href: "/research_account" }, "Creating a Research Account")]),
					createBaseVNode("li", null, [createBaseVNode("a", { href: "/requesting_materials" }, "Requesting Materials")]),
					createBaseVNode("li", null, [createBaseVNode("a", { href: "/search_tips" }, "Search Tips")]),
					createBaseVNode("li", null, [createBaseVNode("a", { href: "/av_materials" }, "Statement on Audio Visual Materials")]),
					createBaseVNode("li", null, [createBaseVNode("a", { href: "/faq" }, "Frequently Asked Questions (FAQs)")])
				])])], -1)),
				_cache[1] || (_cache[1] = createBaseVNode("div", { class: "lux-library-links" }, [createBaseVNode("nav", {
					role: "navigation",
					"aria-label": "Library Services"
				}, [createBaseVNode("h2", null, [createBaseVNode("a", { href: "https://library.princeton.edu/services" }, "Library Services")]), createBaseVNode("ul", null, [
					createBaseVNode("li", null, [createBaseVNode("a", {
						href: "https://library.princeton.edu/services/article-express",
						title: "Use our Interlibrary Loan and Article Express Services"
					}, "Article Express")]),
					createBaseVNode("li", null, [createBaseVNode("a", { href: "https://library.princeton.edu/services/borrowdirect" }, "Borrow Direct")]),
					createBaseVNode("li", null, [createBaseVNode("a", { href: "https://library.princeton.edu/services/access/circulation-policies" }, "Circulation")]),
					createBaseVNode("li", null, [createBaseVNode("a", { href: "https://library.princeton.edu/services/reserves" }, "Course Reserves")]),
					createBaseVNode("li", null, [createBaseVNode("a", {
						href: "https://library.princeton.edu/services/interlibrary-services",
						title: "Interlibrary Loan Services, Article Express"
					}, "Interlibrary Loan (ILL)")]),
					createBaseVNode("li", null, [createBaseVNode("a", { href: "https://library.princeton.edu/services/access" }, "Library Access")]),
					createBaseVNode("li", null, [createBaseVNode("a", { href: "https://library.princeton.edu/services/study-spaces" }, "Study Spaces and Lockers")]),
					createBaseVNode("li", null, [createBaseVNode("a", { href: "https://library.princeton.edu/accounts" }, "Your Accounts")])
				])])], -1)),
				_cache[2] || (_cache[2] = createBaseVNode("div", { class: "lux-library-links" }, [createBaseVNode("nav", {
					role: "navigation",
					"aria-label": "About the Library"
				}, [createBaseVNode("h2", null, [createBaseVNode("a", { href: "https://library.princeton.edu/about" }, "About the Library")]), createBaseVNode("ul", null, [
					createBaseVNode("li", null, [createBaseVNode("a", { href: "https://library.princeton.edu/collections-and-collection-development" }, "Collections and Collecting")]),
					createBaseVNode("li", null, [createBaseVNode("a", { href: "https://rbsc.princeton.edu/exhibitions" }, "Exhibitions")]),
					createBaseVNode("li", null, [createBaseVNode("a", { href: "https://library.princeton.edu/about/locations" }, "Library Locations")]),
					createBaseVNode("li", null, [createBaseVNode("a", { href: "https://library.princeton.edu/alumni" }, "For Alumni")]),
					createBaseVNode("li", null, [createBaseVNode("a", { href: "https://library.princeton.edu/staff" }, "For Library Staff")]),
					createBaseVNode("li", null, [createBaseVNode("a", { href: "https://library.princeton.edu/staff/directory" }, "Staff Directory")]),
					createBaseVNode("li", null, [createBaseVNode("a", { href: "https://library.princeton.edu/about/friends" }, "Friends of the Library")]),
					createBaseVNode("li", null, [createBaseVNode("a", { href: "https://library.princeton.edu/services/technology/off-campus-access" }, "Using the Library Off-Campus")])
				])])], -1)),
				createBaseVNode("div", _hoisted_1, [
					createVNode($setup["LuxLibraryContactInfoOld"]),
					createVNode(_component_lux_logo_university, {
						width: "142",
						height: "40"
					}),
					createVNode($setup["LuxUniversityCopyrightOld"], { type: "div" }),
					createVNode($setup["LuxUniversityAccessibilityOld"], { type: "span" })
				])
			]),
			_: 1
		}, 8, ["maxWidth"])]),
		_: 1
	});
}
var LuxSpecialCollectionsFooter_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [
	["render", _sfc_render$1],
	["__scopeId", "data-v-d9aaa3b7"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxSpecialCollectionsFooter.vue"]
]);
_sfc_main$1.__file = "src/components/LuxSpecialCollectionsFooter.vue";
//#endregion
//#region src/components/LuxSpecialCollectionsFooter.story.vue?vue&type=docs&index=0&lang.md
var LuxSpecialCollectionsFooter_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;lux-special-collections-footer>&#x3C;/lux-special-collections-footer></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/LuxSpecialCollectionsFooter.story.vue
var _sfc_main = {
	__name: "LuxSpecialCollectionsFooter.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = { LuxSpecialCollectionsFooter: LuxSpecialCollectionsFooter_default };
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
		title: "LuxSpecialCollectionsFooter",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [createVNode(_component_Variant, { title: "Example 1" }, {
			default: withCtx(() => [createVNode($setup["LuxSpecialCollectionsFooter"])]),
			_: 1
		})]),
		_: 1
	});
}
if (typeof LuxSpecialCollectionsFooter_story_vue_vue_type_docs_index_0_lang_default === "function") LuxSpecialCollectionsFooter_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxSpecialCollectionsFooter_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxSpecialCollectionsFooter.story.vue"]]);
_sfc_main.__file = "src/components/LuxSpecialCollectionsFooter.story.vue";
//#endregion
export { LuxSpecialCollectionsFooter_story_default as default };
