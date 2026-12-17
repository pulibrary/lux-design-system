import { $t as ref, Ft as openBlock, It as provide, Jt as withCtx, Lt as renderList, Rt as renderSlot, bt as createVNode, ct as Fragment, ft as computed, gt as createElementBlock, ht as createCommentVNode, in as toDisplayString, mt as createBlock, pt as createBaseVNode, wt as inject, yt as createTextVNode, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
//#region src/components/LuxTabWrapper.vue
var _sfc_main$2 = /*@__PURE__*/ Object.assign({
	name: "LuxTabWrapper",
	status: "ready",
	release: "7.10.0",
	type: "Element"
}, {
	__name: "LuxTabWrapper",
	setup(__props, { expose: __expose }) {
		__expose();
		/**
		* LuxTabWrapper should be used as a parent of LuxTab. Each LuxTab will register itself with the parent and show/hide its content based on the active tab index.
		*
		*/
		const tabs = ref([]);
		const activeIndexRef = ref(0);
		provide("activeIndex", activeIndexRef);
		function registerTab(title) {
			const idx = tabs.value.length;
			tabs.value.push(title);
			return idx;
		}
		provide("registerTab", registerTab);
		const __returned__ = {
			tabs,
			activeIndexRef,
			registerTab,
			activeIndex: activeIndexRef,
			ref,
			provide
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
var _hoisted_1$1 = {
	class: "tabs-header",
	role: "tablist"
};
var _hoisted_2 = ["aria-selected", "onClick"];
var _hoisted_3 = { class: "tabs-body" };
function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("div", null, [createBaseVNode("div", _hoisted_1$1, [(openBlock(true), createElementBlock(Fragment, null, renderList($setup.tabs, (title, idx) => {
		return openBlock(), createElementBlock("button", {
			key: title,
			type: "button",
			role: "tab",
			"aria-selected": $setup.activeIndex === idx,
			onClick: ($event) => $setup.activeIndex = idx
		}, toDisplayString(title), 9, _hoisted_2);
	}), 128))]), createBaseVNode("div", _hoisted_3, [renderSlot(_ctx.$slots, "default")])]);
}
var LuxTabWrapper_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$2, [["render", _sfc_render$2], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxTabWrapper.vue"]]);
_sfc_main$2.__file = "src/components/LuxTabWrapper.vue";
//#endregion
//#region src/components/LuxTab.vue
var _sfc_main$1 = /*@__PURE__*/ Object.assign({
	name: "LuxTab",
	status: "ready",
	release: "7.10.0",
	type: "Element"
}, {
	__name: "LuxTab",
	props: { title: {
		type: String,
		required: true
	} },
	setup(__props, { expose: __expose }) {
		__expose();
		/**
		* Tabs are used to organize content into separate views, allowing users to switch between them.
		*
		* Each LuxTab should be used as a child of LuxTabWrapper.
		*/
		const props = __props;
		const registerTab = inject("registerTab", null);
		const activeIndex = inject("activeIndex", null);
		const myIndex = registerTab ? registerTab(props.title) : 0;
		const __returned__ = {
			props,
			registerTab,
			activeIndex,
			myIndex,
			isActive: computed(() => myIndex === activeIndex?.value),
			inject,
			computed
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
var _hoisted_1 = {
	key: 0,
	class: "lux-tab-panel"
};
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
	return $setup.isActive ? (openBlock(), createElementBlock("div", _hoisted_1, [renderSlot(_ctx.$slots, "default")])) : createCommentVNode("v-if", true);
}
var LuxTab_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["render", _sfc_render$1], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxTab.vue"]]);
_sfc_main$1.__file = "src/components/LuxTab.vue";
//#endregion
//#region src/components/LuxTabWrapper.story.vue?vue&type=docs&index=0&lang.md
var LuxTabWrapper_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;lux-tab-wrapper></span></span>\n<span class=\"line\"><span>      &#x3C;lux-tab title=\"Dog\">Aspen is a cute dog!&#x3C;/lux-tab></span></span>\n<span class=\"line\"><span>      &#x3C;lux-tab title=\"Tree\">Aspen is a majestic tree!&#x3C;/lux-tab></span></span>\n<span class=\"line\"><span>    &#x3C;/lux-tab-wrapper></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/LuxTabWrapper.story.vue
var _sfc_main = {
	__name: "LuxTabWrapper.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = {
			LuxTabWrapper: LuxTabWrapper_default,
			LuxTab: LuxTab_default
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
		title: "LuxTabWrapper",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [createVNode(_component_Variant, { title: "Aspen is a cute dog! Aspen is a majestic tr…" }, {
			default: withCtx(() => [createVNode($setup["LuxTabWrapper"], null, {
				default: withCtx(() => [createVNode($setup["LuxTab"], { title: "Dog" }, {
					default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode("Aspen is a cute dog!", -1)])]),
					_: 1
				}), createVNode($setup["LuxTab"], { title: "Tree" }, {
					default: withCtx(() => [..._cache[1] || (_cache[1] = [createTextVNode("Aspen is a majestic tree!", -1)])]),
					_: 1
				})]),
				_: 1
			})]),
			_: 1
		})]),
		_: 1
	});
}
if (typeof LuxTabWrapper_story_vue_vue_type_docs_index_0_lang_default === "function") LuxTabWrapper_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxTabWrapper_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxTabWrapper.story.vue"]]);
_sfc_main.__file = "src/components/LuxTabWrapper.story.vue";
//#endregion
export { LuxTabWrapper_story_default as default };
