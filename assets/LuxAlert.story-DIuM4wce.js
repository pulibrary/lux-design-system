import { $t as ref, Ft as openBlock, Jt as withCtx, Mt as onMounted, Rt as renderSlot, X as Transition, bt as createVNode, ft as computed, gt as createElementBlock, ht as createCommentVNode, in as toDisplayString, mt as createBlock, nn as normalizeClass, pt as createBaseVNode, yt as createTextVNode, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
//#region src/components/LuxAlert.vue
var alertMessage = "Something happened, but we're not sure what.";
var _sfc_main$1 = /*@__PURE__*/ Object.assign({
	name: "LuxAlert",
	status: "ready",
	release: "1.0.0",
	type: "Element",
	metaInfo: {
		title: "Global alert message to user.",
		htmlAttrs: { lang: "en" }
	}
}, {
	__name: "LuxAlert",
	props: {
		/**
		* The intent of the message. Valid options: `alert, indicator`. Alerts are full page and indicators are “inline”.
		*/
		type: {
			type: String,
			default: "indicator",
			validator: (value) => {
				return value.match(/(alert|indicator)/);
			}
		},
		/**
		* Severity of the message. Valid options: `info, warning, success, error`
		*/
		status: {
			type: String,
			default: "info",
			validator: (value) => {
				return value.match(/(info|warning|success|error)/);
			}
		},
		/**
		* Automatically hides the notification after 2 seconds.
		*/
		autoclear: {
			type: Boolean,
			default: false
		},
		/**
		* The number of seconds to wait before autoclearing the
		* notification.  This prop has no effect if autoclear
		* is not true.
		*/
		autoclearSeconds: {
			type: Number,
			default: 2
		},
		/**
		* User can manually hide the notification.  This emits a dismissed
		* event that you can bind to if needed (for example, if you want to
		* record that the user hid the notification in a database or localStorage)
		*/
		dismissible: {
			type: Boolean,
			default: false
		}
	},
	emits: ["dismissed"],
	setup(__props, { expose: __expose, emit: __emit }) {
		__expose();
		const props = __props;
		const emit = __emit;
		/**
		* Alerts are used to provide timely information to a user in response to some event.
		*/
		const show = ref(true);
		const isSuccess = computed(() => props.status === "success");
		const isInfo = computed(() => props.status === "info");
		const isWarning = computed(() => props.status === "warning");
		const isError = computed(() => props.status === "error");
		const isFullScreen = computed(() => props.type === "alert");
		function hideAlert() {
			show.value = false;
			/**
			* The user has dismissed (or hidden) the alert.
			*/
			emit("dismissed");
		}
		onMounted(() => {
			if (props.autoclear) setTimeout(() => {
				show.value = false;
			}, props.autoclearSeconds * 1e3);
		});
		const __returned__ = {
			props,
			emit,
			alertMessage,
			show,
			isSuccess,
			isInfo,
			isWarning,
			isError,
			isFullScreen,
			hideAlert,
			computed,
			onMounted,
			ref
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createBlock(Transition, { name: "fade" }, {
		default: withCtx(() => [$setup.show ? (openBlock(), createElementBlock("div", {
			key: 0,
			class: normalizeClass(["lux-alert", {
				"lux-alert-dismissible": $props.dismissible,
				"lux-alert-success": $setup.isSuccess,
				"lux-alert-warning": $setup.isWarning,
				"lux-alert-error": $setup.isError,
				"lux-alert-info": $setup.isInfo,
				"lux-alert-fullscreen": $setup.isFullScreen
			}]),
			role: "alert"
		}, [createBaseVNode("span", null, [createCommentVNode(" @slot the alert text "), renderSlot(_ctx.$slots, "default", {}, () => [createTextVNode(toDisplayString($setup.alertMessage))])]), $props.dismissible ? (openBlock(), createElementBlock("button", {
			key: 0,
			type: "button",
			class: "lux-close",
			"data-dismiss": "alert",
			"aria-label": "Close",
			onClick: _cache[0] || (_cache[0] = ($event) => $setup.hideAlert())
		}, [..._cache[1] || (_cache[1] = [createBaseVNode("span", { "aria-hidden": "true" }, "×", -1)])])) : createCommentVNode("v-if", true)], 2)) : createCommentVNode("v-if", true)]),
		_: 3
	});
}
var LuxAlert_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["render", _sfc_render$1], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxAlert.vue"]]);
_sfc_main$1.__file = "src/components/LuxAlert.vue";
//#endregion
//#region src/components/LuxAlert.story.vue?vue&type=docs&index=0&lang.md
var LuxAlert_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;lux-alert status=\"warning\" autoclear>How to disappear completely...&#x3C;/lux-alert></span></span>\n<span class=\"line\"><span>&#x3C;lux-alert status=\"error\">&#x3C;/lux-alert></span></span>\n<span class=\"line\"><span>&#x3C;lux-alert status=\"success\">Like a boss!&#x3C;/lux-alert></span></span>\n<span class=\"line\"><span>&#x3C;lux-alert status=\"info\" dismissible>Here's some dismissible info for you.&#x3C;/lux-alert></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/LuxAlert.story.vue
var _sfc_main = {
	__name: "LuxAlert.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = { LuxAlert: LuxAlert_default };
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
		title: "Lux Alert",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [
			createVNode(_component_Variant, { title: "warning" }, {
				default: withCtx(() => [createVNode($setup["LuxAlert"], {
					status: "warning",
					autoclear: ""
				}, {
					default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode("How to disappear completely...", -1)])]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "error" }, {
				default: withCtx(() => [createVNode($setup["LuxAlert"], { status: "error" })]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "success" }, {
				default: withCtx(() => [createVNode($setup["LuxAlert"], { status: "success" }, {
					default: withCtx(() => [..._cache[1] || (_cache[1] = [createTextVNode("Like a boss!", -1)])]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "info" }, {
				default: withCtx(() => [createVNode($setup["LuxAlert"], {
					status: "info",
					dismissible: ""
				}, {
					default: withCtx(() => [..._cache[2] || (_cache[2] = [createTextVNode("Here's some dismissible info for you.", -1)])]),
					_: 1
				})]),
				_: 1
			})
		]),
		_: 1
	});
}
if (typeof LuxAlert_story_vue_vue_type_docs_index_0_lang_default === "function") LuxAlert_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxAlert_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxAlert.story.vue"]]);
_sfc_main.__file = "src/components/LuxAlert.story.vue";
//#endregion
export { LuxAlert_story_default as default };
