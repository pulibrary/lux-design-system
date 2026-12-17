import { Bt as resolveDynamicComponent, Ft as openBlock, Jt as withCtx, Rt as renderSlot, bt as createVNode, ft as computed, gt as createElementBlock, ht as createCommentVNode, in as toDisplayString, mt as createBlock, nn as normalizeClass, pt as createBaseVNode, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxMenuBar_default } from "./LuxMenuBar-n8cgCCqq.js";
import { t as LuxLibraryLogo_default } from "./LuxLibraryLogo-BvmfHVHw.js";
import { t as LuxWrapper_default } from "./LuxWrapper-BRHDiCuR.js";
import { t as LuxSpacer_default } from "./LuxSpacer-C7BrlE0U.js";
//#region src/components/LuxLibraryHeader.vue
/**
* LibraryHeader is the preferred Header styling/behavior for PUL websites.
* Don't forget to create a fallback for this component by also providing the HTML
* rendering in _<noscript></noscript>_ tags.
*/
var _sfc_main$1 = /*@__PURE__*/ Object.assign({
	name: "LuxLibraryHeader",
	status: "ready",
	release: "1.0.0",
	type: "Pattern"
}, {
	__name: "LuxLibraryHeader",
	props: {
		/**
		* The html element name used for the container
		*/
		type: {
			type: String,
			default: "div"
		},
		/**
		* The name of the application or site
		*/
		appName: {
			type: String,
			default: ""
		},
		/**
		* The abbreviation of the application or site's name
		*/
		abbrName: {
			type: String,
			default: ""
		},
		/**
		* The URL of landing page for the application or site
		*/
		appUrl: {
			type: String,
			default: ""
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
			theme: computed(() => props.theme == "light" ? "light" : "dark"),
			computed,
			LuxLibraryLogo: LuxLibraryLogo_default,
			LuxSpacer: LuxSpacer_default,
			LuxWrapper: LuxWrapper_default
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
var _hoisted_1$1 = ["href", "title"];
var _hoisted_2$1 = {
	id: "appName",
	class: "full-name"
};
var _hoisted_3$1 = { class: "abbr-name" };
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createBlock(resolveDynamicComponent($props.type), { class: normalizeClass(["lux-library-header", $setup.theme]) }, {
		default: withCtx(() => [createVNode($setup["LuxWrapper"], {
			class: "lux-header-content",
			maxWidth: $props.maxWidth
		}, {
			default: withCtx(() => [
				createCommentVNode(" @slot A custom logo to display in the Header.  If no logo is provided, it defaults to the Princeton University Library logo. "),
				renderSlot(_ctx.$slots, "logo", {}, () => [createVNode($setup["LuxLibraryLogo"], { theme: $setup.theme }, null, 8, ["theme"])], true),
				$props.appName ? (openBlock(), createElementBlock("a", {
					key: 0,
					class: "lux-app-name",
					href: $props.appUrl,
					title: $props.appName,
					"aria-labelledby": "appName"
				}, [createBaseVNode("span", _hoisted_2$1, toDisplayString($props.appName), 1), createBaseVNode("span", _hoisted_3$1, toDisplayString($props.abbrName), 1)], 8, _hoisted_1$1)) : createCommentVNode("v-if", true),
				createVNode($setup["LuxSpacer"]),
				createCommentVNode(" @slot The content of the header, such as a navigation menu. "),
				renderSlot(_ctx.$slots, "default", {}, void 0, true)
			]),
			_: 3
		}, 8, ["maxWidth"])]),
		_: 3
	}, 8, ["class"]);
}
var LuxLibraryHeader_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [
	["render", _sfc_render$1],
	["__scopeId", "data-v-164e15e3"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxLibraryHeader.vue"]
]);
_sfc_main$1.__file = "src/components/LuxLibraryHeader.vue";
//#endregion
//#region src/components/LuxLibraryHeader.story.vue?vue&type=docs&index=0&lang.md
var LuxLibraryHeader_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;lux-library-header app-name=\"Leave and Travel Requests\" abbr-name=\"LTR\" app-url=\"https://catalog.princeton.edu\" theme=\"dark\"></span></span>\n<span class=\"line\"><span>        &#x3C;lux-menu-bar type=\"main-menu\" :menu-items=\"[</span></span>\n<span class=\"line\"><span>            {name: 'Help', component: 'Help', href: '/help/'},</span></span>\n<span class=\"line\"><span>            {name: 'Feedback', component: 'Feedback', href: '/feedback/'},</span></span>\n<span class=\"line\"><span>            {name: 'Your Account', component: 'Account', href: '/account/', children: [</span></span>\n<span class=\"line\"><span>              {name: 'Logout', component: 'Logout', href: '/account/'}</span></span>\n<span class=\"line\"><span>            ]}</span></span>\n<span class=\"line\"><span>          ]\"</span></span>\n<span class=\"line\"><span>        >&#x3C;/lux-menu-bar></span></span>\n<span class=\"line\"><span>      &#x3C;/lux-library-header></span></span>\n<span class=\"line\"><span>&#x3C;div class=\"do\"></span></span>\n<span class=\"line\"><span>        &#x3C;div class=\"do-dont-example\"></span></span>\n<span class=\"line\"><span>          &#x3C;lux-library-header>&#x3C;/lux-library-header></span></span>\n<span class=\"line\"><span>          &#x3C;noscript>Place fallback header here.&#x3C;/noscript></span></span>\n<span class=\"line\"><span>        &#x3C;/div></span></span>\n<span class=\"line\"><span>        &#x3C;p>Make sure users with JavaScript disabled can see important parts of the page by using &#x26;lt;noscript&#x26;gt; tags.&#x3C;/p></span></span>\n<span class=\"line\"><span>      &#x3C;/div></span></span>\n<span class=\"line\"><span>&#x3C;div class=\"dont\"></span></span>\n<span class=\"line\"><span>        &#x3C;div class=\"do-dont-example\"></span></span>\n<span class=\"line\"><span>          &#x3C;lux-spacer>&#x3C;/lux-spacer></span></span>\n<span class=\"line\"><span>          &#x3C;p>? ? ? &#x3C;/p></span></span>\n<span class=\"line\"><span>          &#x3C;lux-spacer>&#x3C;/lux-spacer></span></span>\n<span class=\"line\"><span>        &#x3C;/div></span></span>\n<span class=\"line\"><span>        &#x3C;p>JavaScript-disabled browsers won't see any branding and may be missing important functionality.&#x3C;/p></span></span>\n<span class=\"line\"><span>      &#x3C;/div></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/LuxLibraryHeader.story.vue
var _sfc_main = {
	__name: "LuxLibraryHeader.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = {
			LuxLibraryHeader: LuxLibraryHeader_default,
			LuxMenuBar: LuxMenuBar_default,
			LuxSpacer: LuxSpacer_default
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
};
var _hoisted_1 = { class: "do" };
var _hoisted_2 = { class: "do-dont-example" };
var _hoisted_3 = { class: "dont" };
var _hoisted_4 = { class: "do-dont-example" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_Variant = resolveComponent("Variant");
	const _component_Story = resolveComponent("Story");
	return openBlock(), createBlock(_component_Story, {
		title: "LuxLibraryHeader",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [
			createVNode(_component_Variant, { title: "Leave and Travel Requests" }, {
				default: withCtx(() => [createVNode($setup["LuxLibraryHeader"], {
					"app-name": "Leave and Travel Requests",
					"abbr-name": "LTR",
					"app-url": "https://catalog.princeton.edu",
					theme: "dark"
				}, {
					default: withCtx(() => [createVNode($setup["LuxMenuBar"], {
						type: "main-menu",
						"menu-items": [
							{
								name: "Help",
								component: "Help",
								href: "/help/"
							},
							{
								name: "Feedback",
								component: "Feedback",
								href: "/feedback/"
							},
							{
								name: "Your Account",
								component: "Account",
								href: "/account/",
								children: [{
									name: "Logout",
									component: "Logout",
									href: "/account/"
								}]
							}
						]
					})]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "do" }, {
				default: withCtx(() => [createBaseVNode("div", _hoisted_1, [createBaseVNode("div", _hoisted_2, [createVNode($setup["LuxLibraryHeader"]), _cache[0] || (_cache[0] = createBaseVNode("noscript", null, "Place fallback header here.", -1))]), _cache[1] || (_cache[1] = createBaseVNode("p", null, " Make sure users with JavaScript disabled can see important parts of the page by using <noscript> tags. ", -1))])]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "dont" }, {
				default: withCtx(() => [createBaseVNode("div", _hoisted_3, [createBaseVNode("div", _hoisted_4, [
					createVNode($setup["LuxSpacer"]),
					_cache[2] || (_cache[2] = createBaseVNode("p", null, "? ? ?", -1)),
					createVNode($setup["LuxSpacer"])
				]), _cache[3] || (_cache[3] = createBaseVNode("p", null, " JavaScript-disabled browsers won't see any branding and may be missing important functionality. ", -1))])]),
				_: 1
			})
		]),
		_: 1
	});
}
if (typeof LuxLibraryHeader_story_vue_vue_type_docs_index_0_lang_default === "function") LuxLibraryHeader_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxLibraryHeader_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxLibraryHeader.story.vue"]]);
_sfc_main.__file = "src/components/LuxLibraryHeader.story.vue";
//#endregion
export { LuxLibraryHeader_story_default as default };
