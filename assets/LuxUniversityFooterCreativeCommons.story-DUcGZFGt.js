import { Bt as resolveDynamicComponent, Ft as openBlock, Jt as withCtx, bt as createVNode, mt as createBlock, nn as normalizeClass, yt as createTextVNode, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxHyperlink_default } from "./LuxHyperlink-9XwrPwcN.js";
import { t as LuxIconCreativeCommons_default } from "./LuxIconCreativeCommons-BO1GdsNV.js";
import { t as LuxIconCreativeCommonsBy_default } from "./LuxIconCreativeCommonsBy-DlzKcMea.js";
import { t as LuxWrapper_default } from "./LuxWrapper-BRHDiCuR.js";
//#region src/components/_LuxCreativeCommonsStatement.vue
/**
* Used to show the University’s creative commons statement
*/
var _sfc_main$2 = /*@__PURE__*/ Object.assign({
	name: "LuxCreativeCommonsStatement",
	status: "ready",
	release: "1.0.0",
	type: "Element"
}, {
	__name: "_LuxCreativeCommonsStatement",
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
function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createBlock(resolveDynamicComponent($setup.props.type), { class: normalizeClass(["lux-creative-commons-statement", $setup.props.theme]) }, {
		default: withCtx(() => [_cache[1] || (_cache[1] = createTextVNode(" Metadata on this site is licensed under ", -1)), createVNode($setup["LuxHyperlink"], {
			href: "https://creativecommons.org/licenses/by/4.0/",
			newTab: true
		}, {
			default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode("Creative Commons Attribution 4.0 International License.", -1)])]),
			_: 1
		})]),
		_: 1
	}, 8, ["class"]);
}
var _LuxCreativeCommonsStatement_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$2, [
	["render", _sfc_render$2],
	["__scopeId", "data-v-5774a018"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/_LuxCreativeCommonsStatement.vue"]
]);
_sfc_main$2.__file = "src/components/_LuxCreativeCommonsStatement.vue";
//#endregion
//#region src/components/LuxUniversityFooterCreativeCommons.vue
/**
* UniversityFooter includes footer elements required by the University. It may
* be used when the LibraryFooter is too heavy for or not fully relevant to the
* site in question.
*/
var _sfc_main$1 = /*@__PURE__*/ Object.assign({
	name: "LuxUniversityFooterCreativeCommons",
	status: "ready",
	release: "7.7.3",
	type: "Pattern",
	methods: { value: function(theme) {
		if (theme == "light" || theme == "shade") return theme;
		return "dark";
	} }
}, {
	__name: "LuxUniversityFooterCreativeCommons",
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
		const __returned__ = {
			props: __props,
			LuxIconCreativeCommons: LuxIconCreativeCommons_default,
			LuxIconCreativeCommonsBy: LuxIconCreativeCommonsBy_default,
			LuxCreativeCommonsStatement: _LuxCreativeCommonsStatement_default,
			LuxWrapper: LuxWrapper_default
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createBlock(resolveDynamicComponent($props.type), { class: normalizeClass(["lux-university-footer-creative-commons", $props.theme]) }, {
		default: withCtx(() => [createVNode($setup["LuxWrapper"], {
			class: "lux-footer-creative-commons-content",
			maxWidth: $props.maxWidth
		}, {
			default: withCtx(() => [
				createVNode($setup["LuxIconCreativeCommons"], {
					theme: $props.theme,
					width: "30",
					height: "30"
				}, null, 8, ["theme"]),
				createVNode($setup["LuxIconCreativeCommonsBy"], {
					theme: $props.theme,
					width: "30",
					height: "30"
				}, null, 8, ["theme"]),
				createVNode($setup["LuxCreativeCommonsStatement"], { theme: $props.theme }, null, 8, ["theme"])
			]),
			_: 1
		}, 8, ["maxWidth"])]),
		_: 1
	}, 8, ["class"]);
}
var LuxUniversityFooterCreativeCommons_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [
	["render", _sfc_render$1],
	["__scopeId", "data-v-b2a6d018"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxUniversityFooterCreativeCommons.vue"]
]);
_sfc_main$1.__file = "src/components/LuxUniversityFooterCreativeCommons.vue";
//#endregion
//#region src/components/LuxUniversityFooterCreativeCommons.story.vue?vue&type=docs&index=0&lang.md
var LuxUniversityFooterCreativeCommons_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;lux-university-footer-creative-commons theme=\"dark\">&#x3C;/lux-university-footer-creative-commons></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/LuxUniversityFooterCreativeCommons.story.vue
var _sfc_main = {
	__name: "LuxUniversityFooterCreativeCommons.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = { LuxUniversityFooterCreativeCommons: LuxUniversityFooterCreativeCommons_default };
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
		title: "LuxUniversityFooterCreativeCommons",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [createVNode(_component_Variant, { title: "dark" }, {
			default: withCtx(() => [createVNode($setup["LuxUniversityFooterCreativeCommons"], { theme: "dark" })]),
			_: 1
		})]),
		_: 1
	});
}
if (typeof LuxUniversityFooterCreativeCommons_story_vue_vue_type_docs_index_0_lang_default === "function") LuxUniversityFooterCreativeCommons_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxUniversityFooterCreativeCommons_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxUniversityFooterCreativeCommons.story.vue"]]);
_sfc_main.__file = "src/components/LuxUniversityFooterCreativeCommons.story.vue";
//#endregion
export { LuxUniversityFooterCreativeCommons_story_default as default };
