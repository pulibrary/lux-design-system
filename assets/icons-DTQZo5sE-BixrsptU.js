import { T as useLoadingDelay, p as LoadingDelayBoundary } from "./controls-DpdwHd4q-B-vQPCyU.js";
import { jr as histoireIconNames } from "./vendor-Dus3wX5f.js";import { withCtx, createTextVNode, defineComponent, provide, renderSlot, withDirectives, resolveDynamicComponent, openBlock, vShow, ref, normalizeStyle, computed, createElementBlock, normalizeClass, createCommentVNode, unref, createBlock, toDisplayString, createElementVNode as createBaseVNode, createVNode } from "./b-vue--8DWN1iH.js";
import { r as WorkbenchEmptyState_default } from "./sandbox-shared-BFBQn1_a-UJvY4oS8.js";
import { A as useExtensionView, V as WORKBENCH_COMPONENTS_KEY, w as mergePartClass } from "./extensions-D4ZHok30-y7eVFxLk.js";
import { a as useExtensionHost, t as WorkbenchPanelAction_default } from "./WorkbenchPanelAction-SLby10Vh-BgzEcOYs.js";
import { t as WorkbenchErrorState_default } from "./WorkbenchErrorState-CItnmi-S-rpbLvA9e.js";
import { t as WorkbenchLoadingState_default } from "./WorkbenchLoadingState-CWP4B4oj-Bc9qGjf5.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/WorkbenchPaneHeader-DBuiBHTT.js
var _hoisted_1$2 = { class: "workbench-pane-header htw:flex htw:flex-none htw:items-center htw:gap-2 htw:box-border htw:h-pane-header htw:py-0 htw:px-pane-gutter" };
var _hoisted_2$1 = { class: "htw:flex-1 htw:min-w-0 htw:m-0 htw:truncate htw:text-text htw:text-[15px] htw:font-extrabold" };
var WorkbenchPaneHeader_default = /* @__PURE__ */ defineComponent({
	__name: "WorkbenchPaneHeader",
	props: { title: {} },
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("header", _hoisted_1$2, [createBaseVNode("h2", _hoisted_2$1, toDisplayString(__props.title), 1), renderSlot(_ctx.$slots, "default")]);
		};
	}
});
//#endregion
//#region node_modules/@histoire/app/dist/bundled/chunks/WorkbenchPaneList-cOz9-XSR.js
var _hoisted_1$1 = { class: "htw:flex-1 htw:min-h-0 htw:overflow-auto htw:pt-0 htw:px-pane-gutter htw:pb-pane-gutter" };
//#endregion
//#region node_modules/@histoire/app/dist/bundled/chunks/icons-DTQZo5sE.js
/**
* Standalone workbench implementations of the components plugin-kit `/vue` exports, handed to
* every plugin view by `ExtensionView.vue` (Vue views by injection, DOM views through
* `ViewHost.renderState`).
*/
var workbenchComponents = Object.freeze({
	WorkbenchEmptyState: WorkbenchEmptyState_default,
	WorkbenchLoadingState: WorkbenchLoadingState_default,
	WorkbenchErrorState: WorkbenchErrorState_default,
	WorkbenchPanelAction: WorkbenchPanelAction_default,
	WorkbenchPaneHeader: WorkbenchPaneHeader_default,
	WorkbenchPaneToolbar: /* @__PURE__ */ defineComponent({
		__name: "WorkbenchPaneToolbar",
		props: { position: {} },
		setup(__props) {
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("div", { class: normalizeClass(["workbench-pane-toolbar htw:flex htw:flex-none htw:gap-2 htw:px-pane-gutter htw:pb-pane-gutter", __props.position === "header" ? "htw:pt-0" : __props.position ? "htw:pt-pane-gutter" : "htw:pt-pane-gutter htw:[.workbench-pane-header+&]:pt-0 htw:[.workbench-pane-toolbar+&]:pt-0"]) }, [renderSlot(_ctx.$slots, "default")], 2);
			};
		}
	}),
	WorkbenchPaneList: /* @__PURE__ */ defineComponent({
		__name: "WorkbenchPaneList",
		setup(__props) {
			return (_ctx, _cache) => {
				return openBlock(), createElementBlock("div", _hoisted_1$1, [renderSlot(_ctx.$slots, "default")]);
			};
		}
	})
});
var _hoisted_1 = [
	"inert",
	"data-histoire-interactive",
	"data-histoire-contribution"
];
var _hoisted_2 = {
	key: 1,
	class: "htw:box-border htw:overflow-hidden htw:rounded-control htw:border htw:border-border"
};
var THEME_SCOPE_SELECTOR = ".histoire-app, .histoire-workbench, .histoire-root";
var ExtensionView_default = /* @__PURE__ */ defineComponent({
	__name: "ExtensionView",
	props: {
		classes: {},
		interactive: {
			type: Boolean,
			default: void 0
		},
		contribution: {},
		context: {},
		host: {}
	},
	setup(__props) {
		const props = __props;
		/** Elements carrying the workbench theme tokens (see `style/tokens.pcss`). */
		const root = ref();
		provide(WORKBENCH_COMPONENTS_KEY, workbenchComponents);
		const { id } = props.contribution;
		/** Plugin views with their own visual system receive a neutral frame. */
		const framed = "degradedVisualIntegration" in props.contribution && props.contribution.degradedVisualIntegration === true;
		const { name, component: viewComponent, current, failure, pending, container, onComponentMounted } = useExtensionView({
			host: props.host ?? useExtensionHost().host,
			contribution: props.contribution,
			context: () => props.context,
			components: workbenchComponents,
			overlayParent: () => root.value && (root.value.closest(THEME_SCOPE_SELECTOR) ?? document.body)
		});
		const loadingVisible = useLoadingDelay(() => pending.value && !failure.value && !viewComponent);
		const errorMessage = computed(() => failure.value?.error instanceof Error ? failure.value.error.message : String(failure.value?.error ?? ""));
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				ref_key: "root",
				ref: root,
				class: normalizeClass(unref(mergePartClass)("histoire-extension-view", __props.classes?.root)),
				inert: __props.interactive === false ? true : void 0,
				style: normalizeStyle(__props.interactive === false ? { pointerEvents: "none" } : void 0),
				"data-histoire-interactive": __props.interactive,
				"data-histoire-contribution": unref(id)
			}, [unref(failure) ? renderSlot(_ctx.$slots, "error", {
				key: 0,
				error: unref(failure).error
			}, () => [createVNode(WorkbenchErrorState_default, { title: unref(name) ? `${unref(name)} failed` : "Extension failed" }, {
				default: withCtx(() => [createTextVNode(toDisplayString(errorMessage.value), 1)]),
				_: 1
			}, 8, ["title"])]) : unref(viewComponent) && unref(framed) ? (openBlock(), createElementBlock("div", _hoisted_2, [(openBlock(), createBlock(resolveDynamicComponent(unref(viewComponent)), {
				context: unref(current),
				onVnodeMounted: unref(onComponentMounted)
			}, null, 8, ["context", "onVnodeMounted"]))])) : unref(viewComponent) ? (openBlock(), createBlock(resolveDynamicComponent(unref(viewComponent)), {
				key: 2,
				context: unref(current),
				onVnodeMounted: unref(onComponentMounted)
			}, null, 8, ["context", "onVnodeMounted"])) : unref(loadingVisible) ? (openBlock(), createBlock(unref(LoadingDelayBoundary), { key: 3 }, {
				default: withCtx(() => [renderSlot(_ctx.$slots, "pending", {}, () => [createVNode(WorkbenchLoadingState_default, { title: unref(name) ? `Loading ${unref(name)}` : "Loading extension" }, null, 8, ["title"])])]),
				_: 3
			})) : createCommentVNode("", true), !unref(viewComponent) ? withDirectives((openBlock(), createElementBlock("div", {
				key: 4,
				ref_key: "container",
				ref: container,
				class: normalizeClass([unref(mergePartClass)("histoire-extension-mount", __props.classes?.mount), unref(framed) && "htw:box-border htw:overflow-hidden htw:rounded-control htw:border htw:border-border"])
			}, null, 2)), [[vShow, !unref(failure)]]) : createCommentVNode("", true)], 14, _hoisted_1);
		};
	}
});
/** Glyph shown in place of an icon name missing from the bundled offline set. */
var FALLBACK_CONTRIBUTION_ICON = "plug";
/** Bundled offline Carbon glyph names (`histoire-shared/src/icons/icon-names.json`). */
var ICON_NAMES = new Set(histoireIconNames);
/** Contributions already warned about, so a re-rendered surface warns once. */
var warned = /* @__PURE__ */ new WeakSet();
/**
* Icon a surface renders for one contribution. Plugin icons must be bundled glyph names:
* the workbench never fetches remote icons. Unknown names fall back to a generic glyph
* with one warning per contribution.
* @param contribution Qualified contribution carrying the plugin-provided icon name.
* @param contribution.id Qualified id, named in the warning.
* @param contribution.icon Plugin-provided icon name.
*/
function resolveContributionIcon(contribution) {
	const { icon } = contribution;
	if (typeof icon === "string" && ICON_NAMES.has(icon)) return icon;
	if (!warned.has(contribution)) {
		warned.add(contribution);
		console.warn(`[histoire] contribution "${contribution.id}" uses unknown icon ${JSON.stringify(icon)}; showing "${FALLBACK_CONTRIBUTION_ICON}". Use a glyph name from Histoire's bundled icon set.`);
	}
	return FALLBACK_CONTRIBUTION_ICON;
}
//#endregion
export { resolveContributionIcon as n, WorkbenchPaneHeader_default as r, ExtensionView_default as t };
