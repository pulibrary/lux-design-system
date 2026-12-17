import { Ft as openBlock, Jt as withCtx, bt as createVNode, gt as createElementBlock, mt as createBlock, pt as createBaseVNode, rn as normalizeStyle, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
//#region src/components/logos/LuxLogoLibraryIcon.vue
var _sfc_main$1 = /*@__PURE__*/ Object.assign({
	name: "LuxLogoLibraryIcon",
	status: "ready",
	release: "1.0.0",
	type: "Element"
}, {
	__name: "LuxLogoLibraryIcon",
	props: {
		/**
		* The width of the logo.
		*/
		width: {
			type: [Number, String],
			default: 97
		},
		/**
		* The height of the logo.
		*/
		height: {
			type: [Number, String],
			default: 97
		},
		color: {
			type: String,
			default: "var(--color-princeton-orange-on-black)"
		}
	},
	setup(__props, { expose: __expose }) {
		__expose();
		/**
		* Official Princeton University Library Brandmark Logo.
		*/
		const __returned__ = {};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
var _hoisted_1 = ["width", "height"];
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		width: $props.width,
		height: $props.height,
		viewBox: "0 0 96 97",
		preserveAspectRatio: "xMinYMid",
		"aria-labelledby": "lux-logo-library-icon",
		role: "img"
	}, [_cache[2] || (_cache[2] = createBaseVNode("title", { id: "lux-logo-library-icon" }, "Princeton University Library", -1)), createBaseVNode("g", null, [
		createBaseVNode("path", {
			d: "M12.2 0h71.5A12.27 12.27 0 0196 12.2v72.5A12.29 12.29 0 0183.7 97H12.2A12.27 12.27 0 010 84.7V12.2A12.25 12.25 0 0112.2 0z",
			style: normalizeStyle({ fill: $props.color })
		}, null, 4),
		_cache[0] || (_cache[0] = createBaseVNode("path", {
			class: "cls-2",
			d: "M10.8 83.5V20.1a22 22 0 006.6-3v59.8h.4a13.42 13.42 0 003.5-.4 39.8 39.8 0 007.6-2.5c1.2-.5 2.4-1.1 3.7-1.7a16.34 16.34 0 015.7-1.7 12 12 0 016.2.8 9.13 9.13 0 012.3 1.5 4.9 4.9 0 011.1 2c0 .1 0 .1.1.2s0-.1 0-.1a4.45 4.45 0 011.2-2.1 8 8 0 013.2-1.9 10.87 10.87 0 014.4-.5 16 16 0 016.4 1.7q3 1.5 6 2.7a27.18 27.18 0 006.2 1.7 12.29 12.29 0 002.7.2h.3V17.1a20.23 20.23 0 006.6 2.8v63.5H10.8z"
		}, null, -1)),
		_cache[1] || (_cache[1] = createBaseVNode("path", {
			class: "cls-2",
			d: "M24.8 32.7A74.92 74.92 0 0125 17l.4.2a17.22 17.22 0 004.8 1.7 13.15 13.15 0 008.9-1.4 19.23 19.23 0 005-3.9 22.63 22.63 0 003.5-4.8l.1-.2.3.2a24.47 24.47 0 005.7 6.7 16.37 16.37 0 006.3 3.2 13.91 13.91 0 007.3-.4 14.76 14.76 0 002.9-1.2l.2-.1h.1a74 74 0 01.2 15.6h-46m11 27.8a54.59 54.59 0 01-5.3-8.7l17.4-17.4 17.4 17.4a47.68 47.68 0 01-5.2 8.7l-6-6-6.1-6.1-12.2 12.1"
		}, null, -1))
	])], 8, _hoisted_1);
}
var LuxLogoLibraryIcon_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [
	["render", _sfc_render$1],
	["__scopeId", "data-v-9142572a"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/logos/LuxLogoLibraryIcon.vue"]
]);
_sfc_main$1.__file = "src/components/logos/LuxLogoLibraryIcon.vue";
//#endregion
//#region src/components/logos/LuxLogoLibraryIcon.story.vue?vue&type=docs&index=0&lang.md
var LuxLogoLibraryIcon_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;lux-logo-library-icon>&#x3C;/lux-logo-library-icon></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/logos/LuxLogoLibraryIcon.story.vue
var _sfc_main = {
	__name: "LuxLogoLibraryIcon.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = { LuxLogoLibraryIcon: LuxLogoLibraryIcon_default };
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
		title: "Logos/LuxLogoLibraryIcon",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [createVNode(_component_Variant, { title: "Example 1" }, {
			default: withCtx(() => [createVNode($setup["LuxLogoLibraryIcon"])]),
			_: 1
		})]),
		_: 1
	});
}
if (typeof LuxLogoLibraryIcon_story_vue_vue_type_docs_index_0_lang_default === "function") LuxLogoLibraryIcon_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxLogoLibraryIcon_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/logos/LuxLogoLibraryIcon.story.vue"]]);
_sfc_main.__file = "src/components/logos/LuxLogoLibraryIcon.story.vue";
//#endregion
export { LuxLogoLibraryIcon_story_default as default };
