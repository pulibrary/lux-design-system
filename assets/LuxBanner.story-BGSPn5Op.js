import { $t as ref, Ft as openBlock, Jt as withCtx, Rt as renderSlot, bt as createVNode, gt as createElementBlock, ht as createCommentVNode, in as toDisplayString, mt as createBlock, n as useCookies, nn as normalizeClass, pt as createBaseVNode, yt as createTextVNode, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
//#region src/components/LuxBanner.vue
/**
* Banners are used to provide timely, general information to users of a website or app.
*/
var bannerMessage = "This is the announcement description.";
var _sfc_main$1 = /*@__PURE__*/ Object.assign({
	name: "LuxBanner",
	status: "prototype",
	release: "2.16.3",
	type: "Element",
	metaInfo: {
		title: "Global alert message to user.",
		htmlAttrs: { lang: "en" }
	}
}, {
	__name: "LuxBanner",
	props: {
		/**
		* Allows the banner to act as an overlay, near the top of the screen.
		*/
		fullscreen: {
			type: Boolean,
			default: false
		},
		/**
		* User can manually hide the notification.
		*/
		dismissible: {
			type: Boolean,
			default: false
		}
	},
	setup(__props, { expose: __expose }) {
		__expose();
		const props = __props;
		const { cookies } = useCookies();
		function initialShowValue() {
			if (cookies.isKey("showBanner")) return cookies.get("showBanner") === "true";
			else return true;
		}
		const show = ref(initialShowValue());
		function hideBanner() {
			show.value = false;
			cookies.set("showBanner", false);
		}
		const __returned__ = {
			props,
			cookies,
			initialShowValue,
			show,
			hideBanner,
			bannerMessage,
			get useCookies() {
				return useCookies;
			},
			ref
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
var _hoisted_1 = {
	class: "lux-announcement open",
	role: "alert"
};
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_lux_wrapper = resolveComponent("lux-wrapper");
	return $setup.show ? (openBlock(), createElementBlock("div", {
		key: 0,
		class: normalizeClass(["lux-banner", { "lux-banner-fullscreen": $setup.props.fullscreen }])
	}, [createBaseVNode("div", _hoisted_1, [createVNode(_component_lux_wrapper, { maxWidth: "1125" }, {
		default: withCtx(() => [
			$setup.props.dismissible ? (openBlock(), createElementBlock("button", {
				key: 0,
				type: "button",
				class: "lux-announcement__close",
				"data-dismiss": "alert",
				"aria-label": "Close",
				onClick: _cache[0] || (_cache[0] = ($event) => $setup.hideBanner())
			}, [..._cache[1] || (_cache[1] = [createBaseVNode("span", { "aria-hidden": "true" }, "×", -1)])])) : createCommentVNode("v-if", true),
			createCommentVNode(" @slot The content for your banner. "),
			renderSlot(_ctx.$slots, "default", {}, () => [createTextVNode(toDisplayString($setup.bannerMessage))])
		]),
		_: 3
	})])], 2)) : createCommentVNode("v-if", true);
}
var LuxBanner_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["render", _sfc_render$1], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxBanner.vue"]]);
_sfc_main$1.__file = "src/components/LuxBanner.vue";
//#endregion
//#region src/components/LuxBanner.story.vue?vue&type=docs&index=0&lang.md
var LuxBanner_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;lux-banner dismissible></span></span>\n<span class=\"line\"><span>      &#x3C;h2>Fall Semester Announcements&#x3C;/h2></span></span>\n<span class=\"line\"><span>      &#x3C;p>We’re currently in beta for students and will be introducing faculty, advisor and staff functionality in the coming months.&#x3C;/p></span></span>\n<span class=\"line\"><span>    &#x3C;/lux-banner></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/LuxBanner.story.vue
var _sfc_main = {
	__name: "LuxBanner.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = { LuxBanner: LuxBanner_default };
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
		title: "LuxBanner",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [createVNode(_component_Variant, { title: "Fall Semester Announcements We’re currently…" }, {
			default: withCtx(() => [createVNode($setup["LuxBanner"], { dismissible: "" }, {
				default: withCtx(() => [..._cache[0] || (_cache[0] = [createBaseVNode("h2", null, "Fall Semester Announcements", -1), createBaseVNode("p", null, " We’re currently in beta for students and will be introducing faculty, advisor and staff functionality in the coming months. ", -1)])]),
				_: 1
			})]),
			_: 1
		})]),
		_: 1
	});
}
if (typeof LuxBanner_story_vue_vue_type_docs_index_0_lang_default === "function") LuxBanner_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxBanner_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxBanner.story.vue"]]);
_sfc_main.__file = "src/components/LuxBanner.story.vue";
//#endregion
export { LuxBanner_story_default as default };
