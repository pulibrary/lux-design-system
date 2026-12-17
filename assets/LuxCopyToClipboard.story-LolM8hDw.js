import { $t as ref, Ft as openBlock, Jt as withCtx, Yt as withDirectives, bt as createVNode, ct as Fragment, gt as createElementBlock, ht as createCommentVNode, in as toDisplayString, it as vShow, mt as createBlock, pt as createBaseVNode, qt as watch, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxIconBase_default } from "./LuxIconBase-CxIhAgmO.js";
import { t as LuxIconCheck_default } from "./LuxIconCheck-CR8txPsJ.js";
import { t as LuxIconCopy_default } from "./LuxIconCopy-BDQtsWxi.js";
//#region src/components/LuxCopyToClipboard.vue
var _sfc_main$1 = /*@__PURE__*/ Object.assign({ name: "LuxCopyToClipboard" }, {
	__name: "LuxCopyToClipboard",
	props: {
		/**
		* the value to be copied to the clipboard. It can be a string or a number.
		*/
		clipboardValue: {
			type: String,
			required: true
		},
		tooltipText: {
			type: String,
			default: "Copy"
		},
		copiedTooltipText: {
			type: String,
			default: "Copied"
		}
	},
	setup(__props, { expose: __expose }) {
		__expose();
		const props = __props;
		const copiedValue = ref(props.clipboardValue);
		watch(() => props.clipboardValue, (newValue) => {
			copiedValue.value = newValue;
		});
		const isSupported = navigator.clipboard;
		const copied = ref(false);
		const copy = async (text) => {
			await navigator.clipboard.writeText(text);
			copied.value = true;
			setTimeout(() => copied.value = false, 3e3);
		};
		const __returned__ = {
			props,
			copiedValue,
			isSupported,
			copied,
			copy,
			isHover: ref(false),
			ref,
			watch,
			LuxIconBase: LuxIconBase_default,
			LuxIconCheck: LuxIconCheck_default,
			LuxIconCopy: LuxIconCopy_default
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
var _hoisted_1$1 = {
	key: 0,
	class: "copy-box"
};
var _hoisted_2$1 = { key: 1 };
var _hoisted_3 = {
	key: 2,
	class: "copy-paste-tooltip"
};
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock(Fragment, null, [$setup.isSupported ? (openBlock(), createElementBlock("div", _hoisted_1$1, [createBaseVNode("button", {
		onMouseover: _cache[0] || (_cache[0] = ($event) => $setup.isHover = true),
		onMouseleave: _cache[1] || (_cache[1] = ($event) => $setup.isHover = false),
		onClick: _cache[2] || (_cache[2] = ($event) => $setup.copy($setup.copiedValue)),
		class: "sizer",
		"aria-label": "copy"
	}, [createCommentVNode(" `copied` will be reset in 3s "), !$setup.copied ? (openBlock(), createBlock($setup["LuxIconBase"], {
		key: 0,
		width: "20",
		height: "20",
		class: "frames",
		iconName: "copy"
	}, {
		default: withCtx(() => [createVNode($setup["LuxIconCopy"])]),
		_: 1
	})) : (openBlock(), createBlock($setup["LuxIconBase"], {
		key: 1,
		width: "24",
		height: "24",
		class: "check",
		iconName: "copied to clipboard"
	}, {
		default: withCtx(() => [createVNode($setup["LuxIconCheck"])]),
		_: 1
	}))], 32)])) : (openBlock(), createElementBlock("p", _hoisted_2$1, "Your browser does not support Clipboard API")), $setup.isSupported ? (openBlock(), createElementBlock("div", _hoisted_3, [!$setup.copied ? withDirectives((openBlock(), createElementBlock("span", {
		key: 0,
		class: "tooltip-text"
	}, toDisplayString($props.tooltipText), 513)), [[vShow, $setup.isHover]]) : withDirectives((openBlock(), createElementBlock("span", {
		key: 1,
		class: "tooltip-text"
	}, toDisplayString($props.copiedTooltipText), 513)), [[vShow, $setup.isHover]])])) : createCommentVNode("v-if", true)], 64);
}
var LuxCopyToClipboard_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["render", _sfc_render$1], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxCopyToClipboard.vue"]]);
_sfc_main$1.__file = "src/components/LuxCopyToClipboard.vue";
//#endregion
//#region src/components/LuxCopyToClipboard.story.vue?vue&type=docs&index=0&lang.md
var LuxCopyToClipboard_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;div style=\"display: flex; align-items: center; gap: 0.5rem;\"></span></span>\n<span class=\"line\"><span>      &#x3C;div>example to be copied&#x3C;/div></span></span>\n<span class=\"line\"><span>      &#x3C;lux-copy-to-clipboard id=\"example-clip\" clipboard-value=\"example to be copied\"> &#x3C;/lux-copy-to-clipboard></span></span>\n<span class=\"line\"><span>      &#x3C;/div></span></span>\n<span class=\"line\"><span>&#x3C;div style=\"display: flex; align-items: center; gap: 0.5rem;\"></span></span>\n<span class=\"line\"><span>      &#x3C;div>example to be copied&#x3C;/div></span></span>\n<span class=\"line\"><span>      &#x3C;lux-copy-to-clipboard id=\"example-clip\" clipboard-value=\"example to be copied\" tooltip-text=\"Copy example\" copied-tooltip-text=\"Copied example\"> &#x3C;/lux-copy-to-clipboard></span></span>\n<span class=\"line\"><span>      &#x3C;/div></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/LuxCopyToClipboard.story.vue
var _sfc_main = {
	__name: "LuxCopyToClipboard.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = { LuxCopyToClipboard: LuxCopyToClipboard_default };
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
};
var _hoisted_1 = { style: {
	"display": "flex",
	"align-items": "center",
	"gap": "0.5rem"
} };
var _hoisted_2 = { style: {
	"display": "flex",
	"align-items": "center",
	"gap": "0.5rem"
} };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_Variant = resolveComponent("Variant");
	const _component_Story = resolveComponent("Story");
	return openBlock(), createBlock(_component_Story, {
		title: "LuxCopyToClipboard",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [createVNode(_component_Variant, { title: "Copy to clipboard" }, {
			default: withCtx(() => [createBaseVNode("div", _hoisted_1, [_cache[0] || (_cache[0] = createBaseVNode("div", null, "example to be copied", -1)), createVNode($setup["LuxCopyToClipboard"], {
				id: "example-clip",
				"clipboard-value": "example to be copied"
			})])]),
			_: 1
		}), createVNode(_component_Variant, { title: "Copy to clipboard (1)" }, {
			default: withCtx(() => [createBaseVNode("div", _hoisted_2, [_cache[1] || (_cache[1] = createBaseVNode("div", null, "example to be copied", -1)), createVNode($setup["LuxCopyToClipboard"], {
				id: "example-clip",
				"clipboard-value": "example to be copied",
				"tooltip-text": "Copy example",
				"copied-tooltip-text": "Copied example"
			})])]),
			_: 1
		})]),
		_: 1
	});
}
if (typeof LuxCopyToClipboard_story_vue_vue_type_docs_index_0_lang_default === "function") LuxCopyToClipboard_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxCopyToClipboard_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxCopyToClipboard.story.vue"]]);
_sfc_main.__file = "src/components/LuxCopyToClipboard.story.vue";
//#endregion
export { LuxCopyToClipboard_story_default as default };
