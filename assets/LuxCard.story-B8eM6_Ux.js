import { Bt as resolveDynamicComponent, Ft as openBlock, Jt as withCtx, Rt as renderSlot, bt as createVNode, gt as createElementBlock, ht as createCommentVNode, mt as createBlock, nn as normalizeClass, rn as normalizeStyle, yt as createTextVNode, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxHeading_default } from "./LuxHeading-Mki_-SVo.js";
import { t as LuxIconBase_default } from "./LuxIconBase-CxIhAgmO.js";
import { t as LuxHyperlink_default } from "./LuxHyperlink-9XwrPwcN.js";
import { t as LuxIconGlobe_default } from "./LuxIconGlobe-CS6Nrd98.js";
import { t as LuxMediaImage_default } from "./LuxMediaImage-ZWcGQQrB.js";
import { t as LuxTag_default } from "./LuxTag-BzWi-HxR.js";
import { t as LuxTextStyle_default } from "./LuxTextStyle-CP7Wi1dw.js";
//#region src/components/LuxCard.vue
var _sfc_main$4 = /*@__PURE__*/ Object.assign({
	name: "LuxCard",
	status: "ready",
	release: "1.0.0",
	type: "Element"
}, {
	__name: "LuxCard",
	props: {
		/**
		* Sets the id to reference this card with.
		*/
		id: {
			type: String,
			default: ""
		},
		/**
		* Sets the URL linking to the card content -- this does not seem to be used
		*/
		cardUrl: {
			type: String,
			default: ""
		},
		/**
		* Sets arbitrary card width. It's recommended to use size over this setting.
		*/
		cardPixelWidth: { default: "" },
		/**
		* Sets the size of the card `small, medium, large, full-width`
		*/
		size: {
			type: String,
			default: "medium"
		},
		/**
		* Indicates whether the card is selected.
		*/
		selected: {
			type: Boolean,
			default: false
		},
		/**
		* Indicates whether the object a card represents has been altered from its persisted form.
		*/
		edited: {
			type: Boolean,
			default: false
		},
		/**
		* Indicates the user cannot interact with the card.
		*/
		disabled: {
			type: Boolean,
			default: false
		},
		/**
		* The title of the card -- this prop is not used
		*/
		cardTitle: {
			type: String,
			default: ""
		}
	},
	emits: ["card-click"],
	setup(__props, { expose: __expose, emit: __emit }) {
		__expose();
		/**
		* Cards are used to apply a container around a related grouping of information.
		*/
		const props = __props;
		const emit = __emit;
		function select(event) {
			emit("card-click", event);
		}
		const __returned__ = {
			props,
			emit,
			select
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
var _hoisted_1 = ["id"];
function _sfc_render$4(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("article", {
		id: $setup.props.id,
		onClickCapture: _cache[0] || (_cache[0] = ($event) => $setup.select($event)),
		class: normalizeClass(["lux-card", [
			$setup.props.size,
			{ "lux-card-selected": $setup.props.selected },
			{ "lux-card-edited": $setup.props.edited },
			{ "lux-card-disabled": $setup.props.disabled }
		]]),
		style: normalizeStyle({ "max-width": $setup.props.cardPixelWidth + "px" })
	}, [createCommentVNode(" @slot The heading, media, and other contents of your card.  "), renderSlot(_ctx.$slots, "default", {}, void 0, true)], 46, _hoisted_1);
}
var LuxCard_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$4, [
	["render", _sfc_render$4],
	["__scopeId", "data-v-d3ace9c3"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxCard.vue"]
]);
_sfc_main$4.__file = "src/components/LuxCard.vue";
//#endregion
//#region src/components/_LuxCardContent.vue
var _sfc_main$3 = /*@__PURE__*/ Object.assign({
	name: "LuxCardContent",
	status: "ready",
	release: "1.0.0",
	type: "Element"
}, {
	__name: "_LuxCardContent",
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
		const __returned__ = { props: __props };
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
function _sfc_render$3(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createBlock(resolveDynamicComponent($setup.props.type), { class: "lux-card-content" }, {
		default: withCtx(() => [createCommentVNode(" @slot The supplementary conent in your card "), renderSlot(_ctx.$slots, "default", {}, void 0, true)]),
		_: 3
	});
}
var _LuxCardContent_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$3, [
	["render", _sfc_render$3],
	["__scopeId", "data-v-2df80e91"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/_LuxCardContent.vue"]
]);
_sfc_main$3.__file = "src/components/_LuxCardContent.vue";
//#endregion
//#region src/components/_LuxCardHeader.vue
var _sfc_main$2 = /*@__PURE__*/ Object.assign({
	name: "LuxCardHeader",
	status: "ready",
	release: "1.0.0",
	type: "Element"
}, {
	__name: "_LuxCardHeader",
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
		const __returned__ = { props: __props };
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createBlock(resolveDynamicComponent($setup.props.type), { class: "lux-card-header" }, {
		default: withCtx(() => [createCommentVNode(" @slot The header content.  You should probably include a LuxHeading component in this slot to provide good document structure. "), renderSlot(_ctx.$slots, "default", {}, void 0, true)]),
		_: 3
	});
}
var _LuxCardHeader_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$2, [
	["render", _sfc_render$2],
	["__scopeId", "data-v-f8ba1e8e"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/_LuxCardHeader.vue"]
]);
_sfc_main$2.__file = "src/components/_LuxCardHeader.vue";
//#endregion
//#region src/components/_LuxCardMedia.vue
var _sfc_main$1 = /*@__PURE__*/ Object.assign({
	name: "LuxCardMedia",
	status: "ready",
	release: "1.0.0",
	type: "Element"
}, {
	__name: "_LuxCardMedia",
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
		const __returned__ = { props: __props };
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createBlock(resolveDynamicComponent($setup.props.type), { class: "lux-card-media" }, {
		default: withCtx(() => [createCommentVNode(" @slot the media content or icon you'd like to include in your card "), renderSlot(_ctx.$slots, "default")]),
		_: 3
	});
}
var _LuxCardMedia_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [
	["render", _sfc_render$1],
	["__scopeId", "data-v-70863029"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/_LuxCardMedia.vue"]
]);
_sfc_main$1.__file = "src/components/_LuxCardMedia.vue";
//#endregion
//#region src/components/LuxCard.story.vue?vue&type=docs&index=0&lang.md
var LuxCard_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;lux-card id=\"a\"></span></span>\n<span class=\"line\"><span>        &#x3C;lux-media-image src=\"https://picsum.photos/600/300/?random\" height=\"medium\" cover>&#x3C;/lux-media-image></span></span>\n<span class=\"line\"><span>        &#x3C;lux-heading level=\"h2\">Title&#x3C;/lux-heading></span></span>\n<span class=\"line\"><span>        &#x3C;lux-text-style variation=\"default\">Design isn't just about the look and feel. Design is how it works.&#x3C;/lux-text-style></span></span>\n<span class=\"line\"><span>      &#x3C;/lux-card></span></span>\n<span class=\"line\"><span>&#x3C;lux-card id=\"b\" size=\"full-width\"></span></span>\n<span class=\"line\"><span>        &#x3C;lux-card-media></span></span>\n<span class=\"line\"><span>          &#x3C;lux-icon-base width=\"50\" height=\"50\" icon-hide=\"true\"></span></span>\n<span class=\"line\"><span>            &#x3C;lux-icon-globe>&#x3C;/lux-icon-globe></span></span>\n<span class=\"line\"><span>          &#x3C;/lux-icon-base></span></span>\n<span class=\"line\"><span>        &#x3C;/lux-card-media></span></span>\n<span class=\"line\"><span>        &#x3C;lux-card-header></span></span>\n<span class=\"line\"><span>          &#x3C;!-- Hyperlink is the text screen readers would read, we don't want to wrap the entire card --></span></span>\n<span class=\"line\"><span>          &#x3C;lux-heading level=\"h2\" size=\"h3\">&#x3C;lux-hyperlink href=\"#\">Code4Lib - Trip ID 1234&#x3C;/lux-hyperlink>&#x3C;/lux-heading></span></span>\n<span class=\"line\"><span>          &#x3C;lux-text-style>Jan 9, 2019 to Jan 16, 2019&#x3C;/lux-text-style></span></span>\n<span class=\"line\"><span>        &#x3C;/lux-card-header></span></span>\n<span class=\"line\"><span>        &#x3C;lux-card-content></span></span>\n<span class=\"line\"><span>          &#x3C;lux-tag type=\"tag\" :tag-items=\"[</span></span>\n<span class=\"line\"><span>            {name: 'Pending', color: 'yellow', style: 'pill'}</span></span>\n<span class=\"line\"><span>            ]\"</span></span>\n<span class=\"line\"><span>            horizontal=\"end\"</span></span>\n<span class=\"line\"><span>            size=\"small\"/></span></span>\n<span class=\"line\"><span>          &#x3C;lux-text-style type=\"span\" variation=\"small\">Last Updated on Dec 15, 2018&#x3C;/lux-text-style></span></span>\n<span class=\"line\"><span>        &#x3C;/lux-card-content></span></span>\n<span class=\"line\"><span>      &#x3C;/lux-card></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/LuxCard.story.vue
var _sfc_main = {
	__name: "LuxCard.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = {
			LuxCard: LuxCard_default,
			LuxCardContent: _LuxCardContent_default,
			LuxCardHeader: _LuxCardHeader_default,
			LuxCardMedia: _LuxCardMedia_default,
			LuxHeading: LuxHeading_default,
			LuxHyperlink: LuxHyperlink_default,
			LuxIconBase: LuxIconBase_default,
			LuxIconGlobe: LuxIconGlobe_default,
			LuxMediaImage: LuxMediaImage_default,
			LuxTag: LuxTag_default,
			LuxTextStyle: LuxTextStyle_default
		};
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
		title: "LuxCard",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [createVNode(_component_Variant, { title: "Card without sections" }, {
			default: withCtx(() => [createVNode($setup["LuxCard"], { id: "a" }, {
				default: withCtx(() => [
					createVNode($setup["LuxMediaImage"], {
						src: "https://picsum.photos/600/300/?random",
						height: "medium",
						cover: ""
					}),
					createVNode($setup["LuxHeading"], { level: "h2" }, {
						default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode("Title", -1)])]),
						_: 1
					}),
					createVNode($setup["LuxTextStyle"], { variation: "default" }, {
						default: withCtx(() => [..._cache[1] || (_cache[1] = [createTextVNode("Design isn't just about the look and feel. Design is how it works.", -1)])]),
						_: 1
					})
				]),
				_: 1
			})]),
			_: 1
		}), createVNode(_component_Variant, { title: "Card with sections" }, {
			default: withCtx(() => [createVNode($setup["LuxCard"], {
				id: "b",
				size: "full-width"
			}, {
				default: withCtx(() => [
					createVNode($setup["LuxCardMedia"], null, {
						default: withCtx(() => [createVNode($setup["LuxIconBase"], {
							width: "50",
							height: "50",
							"icon-hide": "true"
						}, {
							default: withCtx(() => [createVNode($setup["LuxIconGlobe"])]),
							_: 1
						})]),
						_: 1
					}),
					createVNode($setup["LuxCardHeader"], null, {
						default: withCtx(() => [
							createCommentVNode(" Hyperlink is the text screen readers would read, we don't want to wrap the entire card "),
							createVNode($setup["LuxHeading"], {
								level: "h2",
								size: "h3"
							}, {
								default: withCtx(() => [createVNode($setup["LuxHyperlink"], { href: "#" }, {
									default: withCtx(() => [..._cache[2] || (_cache[2] = [createTextVNode("Code4Lib - Trip ID 1234", -1)])]),
									_: 1
								})]),
								_: 1
							}),
							createVNode($setup["LuxTextStyle"], null, {
								default: withCtx(() => [..._cache[3] || (_cache[3] = [createTextVNode("Jan 9, 2019 to Jan 16, 2019", -1)])]),
								_: 1
							})
						]),
						_: 1
					}),
					createVNode($setup["LuxCardContent"], null, {
						default: withCtx(() => [createVNode($setup["LuxTag"], {
							type: "tag",
							"tag-items": [{
								name: "Pending",
								color: "yellow",
								style: "pill"
							}],
							horizontal: "end",
							size: "small"
						}), createVNode($setup["LuxTextStyle"], {
							type: "span",
							variation: "small"
						}, {
							default: withCtx(() => [..._cache[4] || (_cache[4] = [createTextVNode("Last Updated on Dec 15, 2018", -1)])]),
							_: 1
						})]),
						_: 1
					})
				]),
				_: 1
			})]),
			_: 1
		})]),
		_: 1
	});
}
if (typeof LuxCard_story_vue_vue_type_docs_index_0_lang_default === "function") LuxCard_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxCard_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxCard.story.vue"]]);
_sfc_main.__file = "src/components/LuxCard.story.vue";
//#endregion
export { LuxCard_story_default as default };
