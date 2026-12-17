const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DocsTab-4retjxRB-C6dN8RhE.js","assets/vendor-Dus3wX5f.js","assets/rolldown-runtime-D7D4PA-g.js","assets/sandbox-shared-BFBQn1_a-UJvY4oS8.js","assets/controls-DpdwHd4q-B-vQPCyU.js","assets/_virtual__histoire-config-yXhunXIF.js","assets/preload-helper-C-oUlkXR.js","assets/extensions-D4ZHok30-y7eVFxLk.js","assets/keys-DWIOS_k-.js","assets/selection-DkuCiCBn-McKBF6Xm.js","assets/InspectorGuideLink-DuGebLR4-D6xb2jjg.js","assets/WorkbenchGuideLink-COO1XNvp-CG8Eopjt.js","assets/EventsTab-BAAo-KZX-BXtbDOsc.js","assets/TestsTab-DtypHaSn-H79YDgK9.js","assets/WorkbenchErrorState-CItnmi-S-rpbLvA9e.js","assets/WorkbenchLoadingState-CWP4B4oj-Bc9qGjf5.js"])))=>i.map(i=>d[i]);
import { E as __exportAll, T as useLoadingDelay, c as HstPulsatingDisc, n as HstButton, r as HstButtonGroup, t as BuiltinIcon } from "./controls-DpdwHd4q-B-vQPCyU.js";
import { Bn as canOpenHistoireTargetInEditor, Jn as requestHistoireOpenInEditor, Sl as getHistoireTargetKey } from "./vendor-Dus3wX5f.js";import { withCtx, createTextVNode, defineComponent, defineAsyncComponent, provide, watch, renderSlot, Fragment, withDirectives, resolveDynamicComponent, openBlock, vShow, ref, renderList, onBeforeUnmount, useId, computed, inject, createElementBlock, normalizeClass, createCommentVNode, unref, createBlock, shallowRef, toDisplayString, nextTick, createElementVNode as createBaseVNode, onMounted, createVNode, createSlots } from "./b-vue--8DWN1iH.js";
import { t as __vitePreload } from "./preload-helper-C-oUlkXR.js";
import { r as WorkbenchEmptyState_default } from "./sandbox-shared-BFBQn1_a-UJvY4oS8.js";
import { N as useHistoireSnapshot, P as useProvidedHistoireTestsModel, a as HistoireControls, f as HistoireSource, j as useHistoireContext } from "./extensions-D4ZHok30-y7eVFxLk.js";
import { a as useExtensionHost, m as useMenuKeyboard, s as BasePopover_default } from "./WorkbenchPanelAction-SLby10Vh-BgzEcOYs.js";
import { a as createInspectorEventCounter, c as fitOverflowItems, d as getInspectorTabs, f as isInspectorTestsEnabled, g as toolbarAvailableWidth, h as resolveInspectorTab, l as getInspectorTabId, m as measureInlineItem, n as useShell, o as createItemWidthCache, r as ExtensionOutlet_default, s as findChangedSourceLine, u as getInspectorTabKey, y as useWorkbenchTestsModel } from "./shell-VHlsl1Wj-8cHo48AK.js";
import { i as useContextMenu, n as isContextMenuShortcut } from "./context-menu-Cw2xQKsM-DgQw5A2B.js";
import { t as WorkbenchLoadingState_default } from "./WorkbenchLoadingState-CWP4B4oj-Bc9qGjf5.js";
import { n as resolveContributionIcon, t as ExtensionView_default } from "./icons-DTQZo5sE-BixrsptU.js";
import { n as usePageOwnership } from "./ownership-B8nVuL_i-BVR34_rp.js";
import { t as MenuItem_default } from "./MenuItem-BYRJG5YA-B889zjzh.js";
import { t as useSelection } from "./selection-DkuCiCBn-McKBF6Xm.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/StoryInspector-lyPz3AA2.js
/**
* Test state of the selected target: the project-wide cache for the exact target and current
* source, falling back to the selected frame's own tests model.
* @param session Provider session of this inspector.
* @param snapshot Provider snapshot.
* @param projectTestSession Root workbench session holding project-wide test aggregation.
*/
function useInspectorTestsState(session, snapshot, projectTestSession) {
	const tests = useProvidedHistoireTestsModel(session);
	const projectTests = useWorkbenchTestsModel(projectTestSession ?? session);
	/** Project results are displayed only for exact selected target and current source. */
	const entry = computed(() => {
		const target = snapshot.value.selection;
		if (!target || snapshot.value.stale || snapshot.value.status !== "ready") return void 0;
		const value = projectTests?.entries.value.get(getHistoireTargetKey(target));
		return value?.stale && !value.running ? void 0 : value;
	});
	const cachedSummary = computed(() => entry.value?.running || entry.value?.stale || entry.value?.error ? void 0 : entry.value?.summary ?? void 0);
	const cachedCollection = computed(() => entry.value?.stale ? void 0 : entry.value?.collection ?? void 0);
	return {
		entry,
		cachedSummary,
		cachedCollection,
		cachedFailure: computed(() => {
			const error = entry.value?.error;
			return error ? error.message ?? String(error) : void 0;
		}),
		count: computed(() => cachedSummary.value?.total ?? cachedCollection.value?.definitions.length ?? tests?.state.value.collection?.definitions.length ?? 0),
		status: computed(() => {
			const value = tests?.state.value;
			if (value?.status === "running" || value?.status === "collecting" || entry.value?.running) return "running";
			const summary = cachedSummary.value ?? value?.summary;
			if (summary) return summary.ok ? "passed" : "failed";
			if (value?.status === "failed" || entry.value?.error) return "failed";
			return "idle";
		})
	};
}
/** One model per mounted inspector; two inspectors never share it. */
var inspectorModelKey = Symbol("histoire-inspector-model");
/**
* Provides the inspector model to its built-in tab bodies and badges.
* @param model State owned by the calling inspector.
*/
function provideInspectorModel(model) {
	provide(inspectorModelKey, model);
}
/**
* Model of the nearest inspector.
* @throws {Error} Outside a `StoryInspector`.
*/
function useInspectorModel() {
	const model = inject(inspectorModelKey, null);
	if (!model) throw new Error("Histoire inspector model is required");
	return model;
}
var _hoisted_1$7 = ["aria-label"];
var EventsBadge_default = /* @__PURE__ */ defineComponent({
	__name: "EventsBadge",
	setup(__props) {
		const { unseen } = useInspectorModel();
		return (_ctx, _cache) => {
			return unref(unseen) ? (openBlock(), createElementBlock("span", {
				key: 0,
				class: "htw:text-agent-text htw:text-[13px] htw:tabular-nums",
				"aria-label": `${unref(unseen)} unseen events`
			}, toDisplayString(unref(unseen)), 9, _hoisted_1$7)) : createCommentVNode("", true);
		};
	}
});
var _hoisted_1$6 = ["aria-label"];
var WorkbenchLoadingSkeleton_default = /* @__PURE__ */ defineComponent({
	__name: "WorkbenchLoadingSkeleton",
	props: {
		label: { default: "Loading" },
		rows: { default: 3 },
		immediate: {
			type: Boolean,
			default: false
		}
	},
	setup(__props) {
		const props = __props;
		const visible = useLoadingDelay(() => !props.immediate);
		return (_ctx, _cache) => {
			return __props.immediate || unref(visible) ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: "workbench-loading-skeleton htw:grid htw:gap-6 htw:pt-0.5 htw:px-control-wrapper-padding htw:pb-4",
				role: "status",
				"aria-label": __props.label,
				"aria-busy": "true"
			}, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.rows, (row) => {
				return openBlock(), createElementBlock("div", {
					key: row,
					class: "htw:grid htw:gap-3",
					"aria-hidden": "true"
				}, [..._cache[0] || (_cache[0] = [createBaseVNode("div", { class: "htw:w-[30%] htw:h-3 htw:rounded-[4px] htw:bg-chip htw:animate-skeleton-pulse htw:motion-reduce:animate-none" }, null, -1), createBaseVNode("div", { class: "htw:w-full htw:h-control htw:rounded-[7px] htw:bg-chip htw:animate-skeleton-pulse htw:motion-reduce:animate-none" }, null, -1)])]);
			}), 128))], 8, _hoisted_1$6)) : createCommentVNode("", true);
		};
	}
});
var _hoisted_1$5 = {
	class: "htw:min-w-0",
	"data-test-id": "story-controls",
	"aria-label": "Props"
};
var PropsTab_default = /* @__PURE__ */ defineComponent({
	__name: "PropsTab",
	emits: ["error"],
	setup(__props) {
		const snapshot = useHistoireSnapshot();
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("section", _hoisted_1$5, [renderSlot(_ctx.$slots, "matrix", {}, () => [createVNode(unref(HistoireControls), {
				"compact-presets": "",
				classes: {
					root: "htw:pt-0 htw:px-[calc(var(--histoire-inspector-gutter)-var(--histoire-control-wrapper-padding,8px))] htw:pb-[16px]",
					presets: "htw:mt-[2px] htw:mx-control-wrapper-padding htw:mb-[20px]",
					presetTrigger: "htw:w-control htw:h-control htw:p-0",
					reset: "htw:self-start htw:mt-[2px] htw:mx-control-wrapper-padding htw:mb-0 htw:h-control",
					fieldset: "htw:p-0 htw:mt-0 htw:mx-0 htw:mb-[14px] htw:border-0",
					legend: "htw:p-0 htw:mx-control-wrapper-padding htw:mb-[10px] htw:text-muted htw:text-[13px]"
				},
				onError: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("error", $event))
			}, {
				loading: withCtx(() => [createVNode(WorkbenchLoadingSkeleton_default, {
					label: "Loading controls",
					rows: 4
				})]),
				unavailable: withCtx(() => [unref(snapshot).status === "ready" && unref(snapshot).selection?.variantId && !unref(snapshot).stale && unref(snapshot).runtime.status !== "failed" ? (openBlock(), createBlock(WorkbenchLoadingSkeleton_default, {
					key: 0,
					label: "Loading controls",
					rows: 4
				})) : (openBlock(), createBlock(WorkbenchEmptyState_default, {
					key: 1,
					flush: "",
					class: "htw:my-12 htw:mx-control-wrapper-padding",
					icon: "cursor-1",
					title: "Select a variant"
				}))]),
				_: 1
			})])]);
		};
	}
});
var _hoisted_1$4 = ["aria-label"];
var _hoisted_2$4 = ["aria-label"];
var TestsBadge_default = /* @__PURE__ */ defineComponent({
	__name: "TestsBadge",
	setup(__props) {
		const { status, count } = useInspectorModel().tests;
		return (_ctx, _cache) => {
			return unref(status) !== "idle" ? (openBlock(), createElementBlock("span", {
				key: 0,
				class: normalizeClass({
					idle: "",
					running: "htw:text-muted",
					passed: "htw:text-accent",
					failed: "htw:text-danger"
				}[unref(status)]),
				role: "img",
				"aria-label": `Tests ${unref(status)}`
			}, [unref(status) === "running" ? (openBlock(), createBlock(unref(HstPulsatingDisc), {
				key: 0,
				size: 12
			})) : (openBlock(), createBlock(unref(BuiltinIcon), {
				key: 1,
				icon: unref(status) === "passed" ? "checkmark" : "close",
				size: 12
			}, null, 8, ["icon"]))], 10, _hoisted_1$4)) : unref(count) ? (openBlock(), createElementBlock("span", {
				key: 1,
				class: "htw:text-muted htw:text-[13px]",
				"aria-label": `${unref(count)} collected tests`
			}, toDisplayString(unref(count)), 9, _hoisted_2$4)) : createCommentVNode("", true);
		};
	}
});
var DocsTab = defineAsyncComponent(() => globalThis["__vitest_browser_runner__"].wrapDynamicImport(() => __vitePreload(() => import("./DocsTab-4retjxRB-C6dN8RhE.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11]))));
var EventsTab = defineAsyncComponent(() => globalThis["__vitest_browser_runner__"].wrapDynamicImport(() => __vitePreload(() => import("./EventsTab-BAAo-KZX-BXtbDOsc.js"), __vite__mapDeps([12,1,2,3,4,5,6,7,8,10,11,9]))));
var TestsTab = defineAsyncComponent(() => globalThis["__vitest_browser_runner__"].wrapDynamicImport(() => __vitePreload(() => import("./TestsTab-DtypHaSn-H79YDgK9.js"), __vite__mapDeps([13,1,2,3,4,5,6,7,8,14,15,10,11,9]))));
/**
* Built-in tab views keyed by route value; identity and order live in
* `INSPECTOR_BUILTIN_TABS`. A new built-in panel adds one entry in each, never a template branch.
*/
var INSPECTOR_BUILTIN_VIEWS = {
	"": {
		component: PropsTab_default,
		icon: "settings-adjust"
	},
	"docs": {
		component: DocsTab,
		icon: "document"
	},
	"events": {
		component: EventsTab,
		icon: "flash",
		badge: EventsBadge_default
	},
	"tests": {
		component: TestsTab,
		icon: "chemistry",
		badge: TestsBadge_default
	}
};
var InspectorExtensionOutlet_default = /* @__PURE__ */ defineComponent({
	__name: "InspectorExtensionOutlet",
	props: {
		kind: {},
		context: {},
		filter: { type: Function },
		footer: { type: Boolean }
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createBlock(ExtensionOutlet_default, {
				kind: __props.kind,
				context: __props.context,
				filter: __props.filter
			}, {
				default: withCtx(({ contribution, context: viewContext }) => [createVNode(ExtensionView_default, {
					contribution,
					context: viewContext,
					classes: {
						root: __props.footer ? "htw:flex-none htw:pt-pane-gutter htw:px-inspector-gutter htw:pb-0" : __props.kind === "inspector.tab" ? "htw:h-full htw:box-border htw:pt-0 htw:px-inspector-gutter htw:pb-pane-gutter" : "htw:pt-0 htw:px-inspector-gutter htw:pb-pane-gutter",
						mount: __props.kind === "inspector.tab" ? "htw:h-full" : void 0
					}
				}, null, 8, [
					"contribution",
					"context",
					"classes"
				])]),
				_: 1
			}, 8, [
				"kind",
				"context",
				"filter"
			]);
		};
	}
});
var _hoisted_1$3 = { class: "htw:flex htw:items-center htw:gap-[6px] htw:flex-1 htw:min-w-0" };
var _hoisted_2$3 = {
	key: 0,
	class: "htw:flex htw:items-center htw:gap-[4px] htw:min-w-0 htw:max-w-[50%] htw:text-muted htw:text-[13px] htw:whitespace-nowrap"
};
var _hoisted_3$2 = { class: "htw:overflow-hidden htw:text-ellipsis" };
var _hoisted_4$2 = { class: "htw:m-0 htw:min-w-0 htw:overflow-hidden htw:text-ellipsis htw:whitespace-nowrap htw:text-[15px] htw:leading-[1.3] htw:font-extrabold" };
var _hoisted_5$1 = ["href"];
var InspectorHeader_default = /* @__PURE__ */ defineComponent({
	__name: "InspectorHeader",
	props: {
		storyTitle: {},
		variantTitle: {},
		isolatedHref: {}
	},
	emits: ["close", "contextmenu"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		/** Header actions expose their story context menu to keyboard users. */
		function onKeydown(event) {
			if (isContextMenuShortcut(event)) emit("contextmenu", event);
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("header", {
				class: "htw:flex htw:flex-none htw:items-center htw:gap-[8px] htw:box-border htw:h-pane-header htw:py-0 htw:px-inspector-gutter",
				onContextmenu: _cache[1] || (_cache[1] = ($event) => _ctx.$emit("contextmenu", $event)),
				onKeydown
			}, [
				createBaseVNode("div", _hoisted_1$3, [__props.variantTitle && __props.variantTitle !== __props.storyTitle ? (openBlock(), createElementBlock("span", _hoisted_2$3, [createBaseVNode("span", _hoisted_3$2, toDisplayString(__props.storyTitle), 1), createVNode(unref(BuiltinIcon), {
					class: "htw:flex-none",
					icon: "chevron-right",
					size: 12
				})])) : createCommentVNode("", true), createBaseVNode("h2", _hoisted_4$2, toDisplayString(__props.variantTitle || __props.storyTitle), 1)]),
				__props.isolatedHref ? (openBlock(), createElementBlock("a", {
					key: 0,
					href: __props.isolatedHref,
					target: "_blank",
					rel: "noopener noreferrer",
					class: "histoire-icon-button htw:[--histoire-icon-button-size:28px] htw:text-muted htw:hover:bg-chip htw:hover:text-text",
					"aria-label": "Open in new tab",
					title: "Open in new tab"
				}, [createVNode(unref(BuiltinIcon), {
					icon: "launch",
					size: 16
				})], 8, _hoisted_5$1)) : createCommentVNode("", true),
				createVNode(unref(HstButton), {
					"icon-only": "",
					color: "flat",
					type: "button",
					class: "htw:[--histoire-icon-button-size:28px] htw:text-muted htw:hover:bg-chip htw:hover:text-text",
					"aria-label": "Close inspector",
					title: "Close inspector",
					onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("close"))
				}, {
					default: withCtx(() => [createVNode(unref(BuiltinIcon), {
						icon: "close",
						size: 16
					})]),
					_: 1
				})
			], 32);
		};
	}
});
/**
* Tab values that do not fit the row and move to the overflow menu. The active tab takes
* priority; the other tabs fill remaining space in their original order.
* @param values Tab values in display order.
* @param metrics Row geometry; nothing overflows before the first measurement.
* @param active Active tab value.
*/
function getOverflowedTabs(values, metrics, active) {
	if (!metrics) return /* @__PURE__ */ new Set();
	const keepsActive = active !== void 0 && values.includes(active);
	const order = [...keepsActive ? [active] : [], ...values.filter((value) => value !== active)];
	const fitted = fitOverflowItems(order.map((value) => ({ width: metrics.widths.get(value) ?? 0 })), metrics.available, metrics.trigger, metrics.gap);
	return new Set(order.slice(Math.max(fitted, keepsActive ? 1 : 0)));
}
/**
* Whether an active tab with an icon needs its label visually hidden to leave room for the menu.
* @param metrics Row geometry; never compact before the first measurement.
* @param active Active tab value.
* @param hasIcon Whether the active tab has an icon to represent it.
* @param hasOverflow Whether the menu trigger is needed.
*/
function isActiveTabCompact(metrics, active, hasIcon, hasOverflow) {
	return Boolean(metrics && active !== void 0 && hasIcon && hasOverflow && (metrics.widths.get(active) ?? 0) + metrics.trigger + metrics.gap > metrics.available);
}
/**
* Measures the tab row and derives which tabs overflow. Every tab stays rendered (overflowed
* ones hidden), so all natural widths are measurable; measurements reuse the overflow toolbar's
* clone measurement and width cache. Re-measures on mount, tab changes, row resizes and font loads.
* @param list Tab list element; its direct `[role="tab"]` children follow `values()` order.
* @param trigger Overflow trigger element.
* @param values Tab values in display order.
* @param active Active tab value.
* @param activeHasIcon Whether the active tab has an icon.
*/
function useTabOverflow(list, trigger, values, active, activeHasIcon) {
	const metrics = shallowRef(null);
	const cache = createItemWidthCache();
	let resize;
	let mutations;
	let fonts;
	/** Reads all widths in one detached measurement host, then publishes them at once. */
	function measure() {
		const element = list.value;
		if (!element) return;
		const host = element.ownerDocument.createElement("div");
		host.setAttribute("aria-hidden", "true");
		host.inert = true;
		host.style.cssText = "position:absolute;visibility:hidden;pointer-events:none;width:max-content;top:0;inset-inline-start:0";
		element.append(host);
		try {
			const order = values();
			const widths = /* @__PURE__ */ new Map();
			element.querySelectorAll(":scope > [role=\"tab\"]").forEach((tab, index) => {
				if (index < order.length) widths.set(order[index], cache.measure(tab, host));
			});
			const button = trigger();
			const gap = Number.parseFloat(element.ownerDocument.defaultView?.getComputedStyle(element).columnGap ?? "") || 3;
			metrics.value = {
				widths,
				available: toolbarAvailableWidth(element),
				trigger: button && measureInlineItem(button, host) || 28,
				gap
			};
		} finally {
			host.remove();
		}
	}
	/** Styling can change without markup changes (resize, fonts): drop cached widths. */
	function remeasureAll() {
		cache.clear();
		measure();
	}
	watch(values, measure, { flush: "post" });
	onMounted(() => {
		fonts = list.value?.ownerDocument.fonts;
		fonts?.addEventListener("loadingdone", remeasureAll);
		if (typeof MutationObserver !== "undefined" && list.value) {
			mutations = new MutationObserver((records) => {
				if (records.some((record) => {
					const target = record.target instanceof Element ? record.target : record.target.parentElement;
					const tab = target?.closest("[role=\"tab\"]");
					return tab?.parentElement === list.value && (record.type !== "attributes" || target !== tab);
				})) measure();
			});
			mutations.observe(list.value, {
				subtree: true,
				childList: true,
				characterData: true,
				attributes: true,
				attributeFilter: ["class", "style"]
			});
		}
		if (typeof ResizeObserver !== "undefined" && list.value?.parentElement) {
			resize = new ResizeObserver(remeasureAll);
			resize.observe(list.value.parentElement);
		} else measure();
	});
	onBeforeUnmount(() => {
		resize?.disconnect();
		mutations?.disconnect();
		fonts?.removeEventListener("loadingdone", remeasureAll);
	});
	const overflowed = computed(() => getOverflowedTabs(values(), metrics.value, active()));
	return {
		overflowed,
		compact: computed(() => isActiveTabCompact(metrics.value, active(), activeHasIcon(), overflowed.value.size > 0))
	};
}
var _hoisted_1$2 = { class: "histoire-button-group-options htw:mt-0 htw:mx-inspector-gutter htw:mb-pane-gutter" };
var _hoisted_2$2 = ["data-compact"];
var _hoisted_3$1 = {
	key: 2,
	class: "htw:text-muted htw:text-[13px] htw:tabular-nums"
};
var _hoisted_4$1 = {
	key: 1,
	class: "htw:text-muted htw:text-[13px] htw:tabular-nums"
};
var InspectorTabs_default = /* @__PURE__ */ defineComponent({
	__name: "InspectorTabs",
	props: {
		activeTab: {},
		tabs: {},
		idPrefix: {}
	},
	emits: ["select"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const list = shallowRef(null);
		const more = shallowRef(null);
		const trigger = computed(() => more.value?.element ?? null);
		const open = ref(false);
		const { focusLast, openMenu: triggerKey, navigate: menuKey } = useMenuKeyboard({
			open,
			anchor: () => trigger.value
		});
		const values = computed(() => props.tabs.map((tab) => tab.value));
		const { overflowed, compact } = useTabOverflow(list, () => trigger.value, () => values.value, () => props.activeTab, () => Boolean(props.tabs.find((tab) => tab.value === props.activeTab)?.icon));
		const menu = computed(() => props.tabs.filter((tab) => overflowed.value.has(tab.value)));
		watch(() => menu.value.length, (length) => {
			if (!length) open.value = false;
		});
		let pendingFocus;
		/** Focuses the pending tab when it is in the row; returns whether it did. */
		function applyFocus() {
			if (pendingFocus === void 0) return false;
			const tab = list.value?.ownerDocument.getElementById(`${props.idPrefix}-tab-${getInspectorTabKey(pendingFocus)}`);
			if (!tab || tab.hidden) return false;
			tab.focus();
			pendingFocus = void 0;
			return true;
		}
		watch(() => props.activeTab, () => {
			applyFocus();
			pendingFocus = void 0;
		}, { flush: "post" });
		/**
		* Selects a tab and moves focus to it.
		* @param value Tab value.
		*/
		function select(value) {
			pendingFocus = value;
			emit("select", value);
			nextTick(applyFocus);
		}
		/** Arrow/Home/End navigation moves focus and selection together, over overflowed tabs too. */
		function navigate(event) {
			const { tabs } = props;
			const current = tabs.findIndex((tab) => tab.value === props.activeTab);
			const index = event.key === "ArrowRight" ? (current + 1) % tabs.length : event.key === "ArrowLeft" ? (current + tabs.length - 1) % tabs.length : event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : -1;
			if (index < 0) return;
			event.preventDefault();
			select(tabs[index].value);
		}
		/**
		* Picks an overflowed tab from the menu.
		* @param value Tab value.
		*/
		function choose(value) {
			open.value = false;
			select(value);
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$2, [
				createBaseVNode("div", {
					ref_key: "list",
					ref: list,
					class: "htw:relative htw:flex htw:flex-1 htw:gap-[3px] htw:min-w-0",
					role: "tablist",
					"aria-label": "Inspector",
					onKeydown: navigate
				}, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.tabs, (tab) => {
					return openBlock(), createBlock(unref(HstButton), {
						id: `${__props.idPrefix}-tab-${unref(getInspectorTabKey)(tab.value)}`,
						key: tab.value,
						class: normalizeClass(["htw:flex htw:items-center htw:justify-center htw:gap-[5px] htw:min-w-0 htw:min-h-[32px] htw:overflow-hidden htw:text-muted htw:font-bold htw:flex-auto htw:hover:text-text htw:[[hidden]]:hidden", { "htw:opacity-60": tab.dimmed }]),
						color: "flat",
						type: "button",
						role: "tab",
						hidden: unref(overflowed).has(tab.value),
						"aria-selected": __props.activeTab === tab.value,
						"aria-controls": `${__props.idPrefix}-panel-${unref(getInspectorTabKey)(tab.value)}`,
						tabindex: __props.activeTab === tab.value || __props.activeTab === void 0 && !tab.value ? 0 : -1,
						"data-histoire-contribution": unref(getInspectorTabId)(tab.value),
						"data-test-id": tab.value === "tests" ? "story-tests-tab" : void 0,
						onClick: ($event) => select(tab.value)
					}, {
						default: withCtx(() => [
							tab.icon ? (openBlock(), createBlock(unref(BuiltinIcon), {
								key: 0,
								icon: tab.icon,
								class: "htw:flex-none",
								size: 16
							}, null, 8, ["icon"])) : createCommentVNode("", true),
							createBaseVNode("span", {
								class: "htw:min-w-0 htw:overflow-hidden htw:text-ellipsis htw:whitespace-nowrap htw:[[role=tablist]>[role=tab]>&]:data-[compact=true]:absolute htw:[[role=tablist]>[role=tab]>&]:data-[compact=true]:w-px htw:[[role=tablist]>[role=tab]>&]:data-[compact=true]:h-px htw:[[role=tablist]>[role=tab]>&]:data-[compact=true]:[clip-path:inset(50%)]",
								"data-compact": unref(compact) && __props.activeTab === tab.value
							}, toDisplayString(tab.label), 9, _hoisted_2$2),
							_cache[3] || (_cache[3] = createTextVNode(toDisplayString(" "), -1)),
							tab.badge ? (openBlock(), createBlock(resolveDynamicComponent(tab.badge), { key: 1 })) : tab.badgeText !== void 0 ? (openBlock(), createElementBlock("span", _hoisted_3$1, toDisplayString(tab.badgeText), 1)) : createCommentVNode("", true)
						]),
						_: 2
					}, 1032, [
						"id",
						"class",
						"hidden",
						"aria-selected",
						"aria-controls",
						"tabindex",
						"data-histoire-contribution",
						"data-test-id",
						"onClick"
					]);
				}), 128))], 544),
				createVNode(unref(HstButton), {
					ref_key: "more",
					ref: more,
					class: "htw:hover:text-text htw:[[hidden]]:hidden htw:[--histoire-icon-button-size:32px] htw:flex-none htw:text-muted",
					color: "flat",
					type: "button",
					"icon-only": "",
					"aria-label": "More tabs",
					"aria-haspopup": "menu",
					"aria-expanded": open.value,
					hidden: !menu.value.length,
					onClick: _cache[0] || (_cache[0] = ($event) => open.value = !open.value),
					onKeydown: unref(triggerKey)
				}, {
					default: withCtx(() => [createVNode(unref(BuiltinIcon), {
						icon: "chevron-down",
						class: "htw:flex-none",
						size: 16
					})]),
					_: 1
				}, 8, [
					"aria-expanded",
					"hidden",
					"onKeydown"
				]),
				open.value ? (openBlock(), createBlock(BasePopover_default, {
					key: 0,
					open: open.value,
					"onUpdate:open": _cache[2] || (_cache[2] = ($event) => open.value = $event),
					anchor: trigger.value,
					label: "More tabs",
					role: "menu",
					width: 200,
					"focus-last": unref(focusLast)
				}, {
					default: withCtx(() => [createBaseVNode("div", {
						class: "htw:menu-rows",
						onKeydown: _cache[1] || (_cache[1] = (...args) => unref(menuKey) && unref(menuKey)(...args))
					}, [(openBlock(true), createElementBlock(Fragment, null, renderList(menu.value, (tab) => {
						return openBlock(), createBlock(MenuItem_default, {
							key: tab.value,
							label: tab.label,
							icon: tab.icon,
							"data-histoire-contribution": unref(getInspectorTabId)(tab.value),
							class: normalizeClass({ "htw:opacity-60": tab.dimmed }),
							onClick: ($event) => choose(tab.value)
						}, {
							default: withCtx(() => [tab.badge ? (openBlock(), createBlock(resolveDynamicComponent(tab.badge), { key: 0 })) : tab.badgeText !== void 0 ? (openBlock(), createElementBlock("span", _hoisted_4$1, toDisplayString(tab.badgeText), 1)) : createCommentVNode("", true)]),
							_: 2
						}, 1032, [
							"label",
							"icon",
							"data-histoire-contribution",
							"class",
							"onClick"
						]);
					}), 128))], 32)]),
					_: 1
				}, 8, [
					"open",
					"anchor",
					"focus-last"
				])) : createCommentVNode("", true)
			]);
		};
	}
});
/**
* Plugin inspector contributions of the nearest workbench, bound to the selected frame.
* @param snapshot Provider snapshot; its publications re-evaluate `available` predicates and badges.
*/
function useInspectorExtensions(snapshot) {
	const workbench = useExtensionHost();
	const { host, selectedFrame } = workbench;
	const revision = ref(0);
	const ready = ref(false);
	const bump = () => {
		revision.value++;
	};
	const stops = [host.subscribe(bump), selectedFrame.subscribe(bump)];
	onBeforeUnmount(() => {
		for (const stop of stops) stop();
	});
	host.ready.then(() => {
		ready.value = true;
	});
	let last = null;
	/**
	* Context of the selected ready frame. While the next selected frame loads, the previous
	* context is kept so plugin views receive the new one as an update instead of remounting;
	* `null` before any frame was admitted and whenever no variant is selected.
	*/
	const frame = computed(() => {
		revision.value;
		const current = selectedFrame.current()?.context;
		if (current) last = current;
		else if (!workbench.context.selection.target?.variantId) last = null;
		return last;
	});
	/** Plugin tabs shown now, ordered by the registry. */
	const tabs = computed(() => {
		revision.value;
		snapshot.value;
		const context = frame.value;
		if (context) return host.available("inspector.tab", context);
		return host.contributions("inspector.tab").filter((tab) => !tab.devOnly || workbench.context.source.mode === "dev");
	});
	const failedBadges = /* @__PURE__ */ new WeakSet();
	/**
	* Badge text of a plugin tab in the current frame, or `undefined`.
	* @param tab Plugin tab.
	*/
	function badgeOf(tab) {
		revision.value;
		const context = frame.value;
		if (!tab.badge || !context || failedBadges.has(tab)) return void 0;
		try {
			const value = tab.badge(context);
			return value === null || value === "" ? void 0 : value;
		} catch (error) {
			failedBadges.add(tab);
			host.reportViewError(tab.id, error, "update");
			return;
		}
	}
	return {
		frame,
		tabs,
		ready,
		badgeOf
	};
}
var SourceAction_default = /* @__PURE__ */ defineComponent({
	__name: "SourceAction",
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(HstButton), {
				"icon-only": "",
				color: "flat",
				type: "button",
				class: "htw:[--histoire-icon-button-size:26px] htw:text-muted"
			}, {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			});
		};
	}
});
var _hoisted_1$1 = ["data-expanded", "data-tone"];
var _hoisted_2$1 = ["aria-label", "aria-expanded"];
var _hoisted_3 = ["title"];
var _hoisted_4 = {
	key: 0,
	class: "htw:p-[16px] htw:[color:#b4b8c0] htw:text-[12px]"
};
var _hoisted_5 = {
	key: 1,
	class: "htw:absolute htw:inset-0 htw:overflow-auto htw:bg-code htw:[--histoire-text:#e6e7ea] htw:[--histoire-muted:#b4b8c0]"
};
var _hoisted_6 = {
	key: 2,
	class: "htw:p-[16px] htw:[color:#b4b8c0] htw:text-[12px]"
};
var SourceDrawer_default = /* @__PURE__ */ defineComponent({
	__name: "SourceDrawer",
	props: { tone: {} },
	emits: ["error", "contextmenu"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		/** Source header actions share selected story context through native menu keys. */
		function onHeaderKeydown(event) {
			if (isContextMenuShortcut(event)) emit("contextmenu", event);
		}
		const { session, snapshot, story, variant } = useSelection();
		const ownership = usePageOwnership(session);
		const drawerId = `${useId()}-source-content`;
		const { sourceExpanded: expanded, toggleSource } = useShell();
		const mode = ref("dynamic");
		const content = shallowRef();
		const failure = ref();
		const root = ref();
		const panel = ref();
		const copied = ref(false);
		const loading = ref(false);
		/** Source comparison survives native panel's intermediate loading publication. */
		let previousBody;
		/** Metadata determines empty availability; reads remain SDK-owned. */
		const available = computed(() => mode.value === "raw" ? story.value?.content.rawSource : !!variant.value && variant.value.source?.dynamic !== false);
		const dynamicReady = computed(() => mode.value === "raw" || snapshot.value.status === "ready" && !snapshot.value.stale && snapshot.value.runtime.status === "ready");
		const waitingForPreview = computed(() => mode.value === "dynamic" && !!available.value && !dynamicReady.value);
		const loadingVisible = useLoadingDelay(() => loading.value || waitingForPreview.value, () => JSON.stringify([
			snapshot.value.selection?.storyId,
			snapshot.value.selection?.variantId,
			mode.value
		]));
		const fileLabel = computed(() => story.value?.relativePath?.split("/").pop() || "");
		const canEdit = computed(() => canOpenHistoireTargetInEditor(snapshot.value));
		watch([
			() => snapshot.value.status,
			() => snapshot.value.stale,
			() => snapshot.value.source?.sourceId,
			() => snapshot.value.source?.epoch,
			() => snapshot.value.source?.revision,
			() => snapshot.value.selection?.storyId,
			() => mode.value,
			() => mode.value === "dynamic" ? snapshot.value.selection?.variantId : void 0,
			() => mode.value === "dynamic" ? snapshot.value.runtime.status : void 0,
			() => mode.value === "dynamic" ? snapshot.value.runtime.runtimeId : void 0
		], () => {
			content.value = void 0;
			failure.value = void 0;
			copied.value = false;
			loading.value = false;
			previousBody = void 0;
		}, { flush: "sync" });
		/** Generated source changes highlight one line; replacement selection clears comparison. */
		async function receive(value) {
			const changed = mode.value === "dynamic" ? findChangedSourceLine(previousBody, value.body) : -1;
			previousBody = value.body;
			content.value = value;
			failure.value = void 0;
			await nextTick();
			if (content.value !== value) return;
			(root.value?.querySelectorAll(".histoire-source-content .line"))?.forEach((line, index) => line.toggleAttribute("data-source-changed", index === changed));
		}
		/** Clipboard failures stay local and observed; copied state belongs to captured content. */
		async function copy() {
			const current = content.value;
			const owner = ownership.capture();
			if (!current || !ownership.owns(owner)) return;
			try {
				await navigator.clipboard.writeText(current.body);
				if (ownership.owns(owner) && content.value === current) copied.value = true;
			} catch (error) {
				if (ownership.owns(owner) && content.value === current) emit("error", error);
			}
		}
		/** Finite dev capability opens exactly selected story, never a supplied path. */
		function editor() {
			if (!canEdit.value) return;
			const owner = ownership.capture();
			const target = owner.selection;
			if (target && ownership.owns(owner)) requestHistoireOpenInEditor(session, target).catch((error) => {
				if (ownership.owns(owner)) emit("error", error);
			});
		}
		/** Preserve generation failures distinctly from metadata's unavailable content. */
		function report(error) {
			if (!dynamicReady.value) return;
			failure.value = error;
			emit("error", error);
		}
		/** An explicit retry reuses the native panel's captured ownership controller. */
		function retry() {
			failure.value = void 0;
			panel.value?.refresh();
		}
		/** SDK publishes status only while its source request generation remains current. */
		function status(value) {
			loading.value = value.status === "loading";
			if (value.status === "loading" || value.status === "idle") {
				content.value = void 0;
				failure.value = void 0;
				copied.value = false;
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("section", {
				ref_key: "root",
				ref: root,
				class: "inspector-source htw:flex-none htw:min-h-0 htw:data-[expanded=true]:flex htw:data-[expanded=true]:flex-col htw:data-[expanded=true]:basis-[42%] htw:data-[tone=surface]:bg-surface htw:[border-top:1px_solid_var(--histoire-border)]",
				"data-expanded": unref(expanded),
				"data-tone": __props.tone,
				"aria-label": "Source"
			}, [createBaseVNode("div", {
				class: normalizeClass(["htw:flex htw:items-center htw:gap-[7px] htw:min-h-[46px]", { "htw:px-inspector-gutter": unref(expanded) }]),
				onContextmenu: _cache[2] || (_cache[2] = ($event) => emit("contextmenu", $event)),
				onKeydown: onHeaderKeydown
			}, [
				createBaseVNode("button", {
					type: "button",
					class: normalizeClass(["htw:flex htw:min-w-0 htw:cursor-pointer htw:items-center htw:gap-[9px] htw:border-0 htw:bg-transparent htw:text-left htw:text-text htw:hover:bg-chip htw:focus-visible:bg-chip htw:focus-visible:outline-2 htw:focus-visible:-outline-offset-2", unref(expanded) ? "htw:-ms-pane-row-inset htw:h-control htw:rounded-control htw:px-pane-row-inset" : "htw:w-full htw:self-stretch htw:px-inspector-gutter"]),
					"aria-label": unref(expanded) ? "Collapse source" : "Expand source",
					"aria-expanded": unref(expanded),
					"aria-controls": drawerId,
					onClick: _cache[0] || (_cache[0] = (...args) => unref(toggleSource) && unref(toggleSource)(...args))
				}, [
					createVNode(unref(BuiltinIcon), {
						class: "htw:shrink-0 htw:text-muted",
						icon: "code",
						size: 16
					}),
					_cache[3] || (_cache[3] = createBaseVNode("strong", { class: "htw:text-[12px] htw:font-extrabold" }, "Source", -1)),
					!unref(expanded) ? (openBlock(), createElementBlock("span", {
						key: 0,
						class: "htw:min-w-0 htw:flex-1 htw:truncate htw:text-right htw:font-mono htw:text-[10px] htw:text-muted",
						title: unref(story)?.relativePath
					}, toDisplayString(fileLabel.value), 9, _hoisted_3)) : createCommentVNode("", true),
					createVNode(unref(BuiltinIcon), {
						class: "htw:shrink-0 htw:text-muted",
						icon: unref(expanded) ? "chevron-down" : "chevron-up",
						size: 12
					}, null, 8, ["icon"])
				], 10, _hoisted_2$1),
				unref(expanded) ? (openBlock(), createBlock(unref(HstButtonGroup), {
					key: 0,
					modelValue: mode.value,
					"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => mode.value = $event),
					layout: "inline",
					class: "htw:flex htw:flex-1 htw:min-w-0",
					"aria-label": "Source mode",
					options: [{
						value: "dynamic",
						label: "Variant"
					}, {
						value: "raw",
						label: "Story file"
					}]
				}, null, 8, ["modelValue"])) : createCommentVNode("", true),
				unref(expanded) ? (openBlock(), createBlock(SourceAction_default, {
					key: 1,
					disabled: !content.value,
					"aria-label": copied.value ? "Source copied" : "Copy source",
					title: copied.value ? "Copied" : "Copy source",
					onClick: copy
				}, {
					default: withCtx(() => [createVNode(unref(BuiltinIcon), {
						icon: copied.value ? "checkmark" : "copy",
						size: 16
					}, null, 8, ["icon"])]),
					_: 1
				}, 8, [
					"disabled",
					"aria-label",
					"title"
				])) : createCommentVNode("", true),
				unref(expanded) && canEdit.value ? (openBlock(), createBlock(SourceAction_default, {
					key: 2,
					"aria-label": "Open source in editor",
					title: "Open source in editor",
					onClick: editor
				}, {
					default: withCtx(() => [createVNode(unref(BuiltinIcon), {
						icon: "launch",
						size: 16
					})]),
					_: 1
				})) : createCommentVNode("", true)
			], 34), withDirectives(createBaseVNode("div", {
				id: drawerId,
				class: "htw:relative htw:flex-1 htw:min-h-0 htw:mt-0 htw:mx-inspector-gutter htw:mb-4 htw:overflow-auto htw:rounded-[10px] htw:bg-code htw:[color:#e6e7ea]"
			}, [unref(expanded) && !available.value ? (openBlock(), createElementBlock("p", _hoisted_4, toDisplayString(mode.value === "dynamic" ? "No variant source available." : "No story file source available."), 1)) : unref(expanded) ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
				dynamicReady.value ? (openBlock(), createBlock(unref(HistoireSource), {
					key: 0,
					ref_key: "panel",
					ref: panel,
					"show-actions": false,
					classes: {
						root: "htw:h-full",
						pre: "htw:min-w-max htw:font-mono htw:text-[11px] htw:leading-[1.7] htw:p-[14px] htw:bg-transparent! htw:[&_.line]:inline-block htw:[&_.line]:min-w-full htw:[&_.line[data-source-changed]]:bg-accent/15",
						alert: "htw:text-danger htw:text-[12px]"
					},
					mode: mode.value,
					appearance: "dark",
					"data-test-id": "story-source-code",
					onContent: receive,
					onError: report,
					onStatus: status
				}, null, 8, ["mode"])) : createCommentVNode("", true),
				unref(loadingVisible) ? (openBlock(), createElementBlock("div", _hoisted_5, [createVNode(WorkbenchLoadingState_default, {
					title: "Loading source…",
					immediate: ""
				})])) : createCommentVNode("", true),
				content.value?.body === "" ? (openBlock(), createElementBlock("p", _hoisted_6, " Source is empty. ")) : createCommentVNode("", true),
				failure.value ? (openBlock(), createBlock(unref(HstButton), {
					key: 3,
					color: "flat",
					type: "button",
					class: "inspector-source-retry htw:mt-0 htw:mx-inspector-gutter htw:mb-4 htw:text-text htw:p-[7px_10px]",
					onClick: retry
				}, {
					default: withCtx(() => [..._cache[4] || (_cache[4] = [createTextVNode(" Retry source ", -1)])]),
					_: 1
				})) : createCommentVNode("", true)
			], 64)) : createCommentVNode("", true)], 512), [[vShow, unref(expanded)]])], 8, _hoisted_1$1);
		};
	}
});
var _hoisted_1 = ["data-active-tab"];
var _hoisted_2 = [
	"id",
	"aria-labelledby",
	"aria-busy"
];
var StoryInspector_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StoryInspector",
	props: {
		activeTab: {},
		docsAnchor: {},
		isolatedHref: {},
		variantTitle: {},
		projectTestSession: {}
	},
	emits: [
		"panel",
		"close",
		"error"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const { session, snapshot, story, variant } = useSelection();
		const context = useHistoireContext();
		const menu = useContextMenu();
		const id = useId();
		const root = ref();
		const extensions = useInspectorExtensions(snapshot);
		const tests = useInspectorTestsState(session, snapshot, props.projectTestSession);
		const testsEnabled = computed(() => isInspectorTestsEnabled(false, snapshot.value.source?.mode));
		const resolution = computed(() => resolveInspectorTab(props.activeTab ?? "", {
			testsEnabled: testsEnabled.value,
			pluginTabs: extensions.tabs.value.map((tab) => tab.id),
			ready: extensions.ready.value
		}));
		const active = computed(() => resolution.value.value);
		/** Built-in views of the active tab; `undefined` for plugin tabs. */
		const builtin = computed(() => Object.hasOwn(INSPECTOR_BUILTIN_VIEWS, active.value) ? INSPECTOR_BUILTIN_VIEWS[active.value] : void 0);
		/** Qualified id of the active tab; sections attach to it. */
		const activeId = computed(() => getInspectorTabId(active.value));
		const panelKey = computed(() => getInspectorTabKey(active.value));
		const tabs = computed(() => {
			const noDocs = story.value?.content.docs === false;
			const items = [...getInspectorTabs(testsEnabled.value).map((tab) => ({
				value: tab.value,
				label: tab.label,
				icon: INSPECTOR_BUILTIN_VIEWS[tab.value].icon,
				badge: INSPECTOR_BUILTIN_VIEWS[tab.value].badge,
				dimmed: tab.value === "docs" && noDocs
			})), ...extensions.tabs.value.map((tab) => ({
				value: tab.id,
				label: tab.label,
				icon: resolveContributionIcon(tab),
				badgeText: extensions.badgeOf(tab)
			}))];
			return noDocs ? [...items.filter((tab) => tab.value !== "docs"), ...items.filter((tab) => tab.value === "docs")] : items;
		});
		/** A selected variant whose frame is not admitted yet: plugin views wait for it. */
		const frameLoading = computed(() => snapshot.value.status === "ready" && Boolean(snapshot.value.selection?.variantId) && !snapshot.value.stale && snapshot.value.runtime.status !== "failed");
		const unseen = ref(0);
		const counter = createInspectorEventCounter();
		const events = computed(() => snapshot.value.events.items.filter((event) => event.runtimeId === snapshot.value.runtime.runtimeId && event.target.storyId === snapshot.value.selection?.storyId && event.target.variantId === snapshot.value.selection?.variantId));
		provideInspectorModel({
			docsAnchor: computed(() => props.docsAnchor),
			events,
			unseen,
			tests
		});
		watch([snapshot, active], () => unseen.value = counter.observe(snapshot.value, active.value === "events"), {
			immediate: true,
			flush: "sync"
		});
		watch(() => context.panels.docs.value, (intent) => intent && emit("panel", "docs"));
		watch(() => resolution.value.rewrite, (rewrite) => {
			if (!rewrite) return;
			const focused = typeof document !== "undefined" && Boolean(root.value?.contains(document.activeElement));
			emit("panel", active.value);
			if (focused) nextTick(() => document.getElementById(`${id}-tab-${getInspectorTabKey("")}`)?.focus());
		});
		/**
		* Section placement filter.
		* @param tab Qualified tab id or `footer`.
		* @param position Placement around the tab body.
		*/
		function placement(tab, position) {
			return (contribution) => contribution.kind === "inspector.section" && contribution.tab === tab && (!position || contribution.position === position);
		}
		const isBefore = computed(() => placement(activeId.value, "before"));
		const isAfter = computed(() => placement(activeId.value, "after"));
		const isFooter = placement("footer");
		const isActiveTab = computed(() => (contribution) => contribution.id === active.value);
		/** Explicit tab choice retires local search intent, while route mutation stays in host. */
		function select(value) {
			context.panels.clear();
			emit("panel", value);
		}
		/** Inspector target menus reuse exact frame capabilities for selected variants. */
		function openSelectionMenu(event) {
			const target = snapshot.value.selection;
			if (!target || !menu) return;
			const frame = target.variantId ? {
				storyId: target.storyId,
				variantId: target.variantId,
				frameKey: getHistoireTargetKey(target)
			} : void 0;
			const variantTitle = target.variantId ? story.value?.variants.find((item) => item.id === target.variantId)?.title : void 0;
			menu.open(event, {
				kind: "inspector",
				label: `${story.value?.title ?? target.storyId}${variantTitle ? ` › ${variantTitle}` : ""}`,
				selection: target,
				frame
			}, ["context.copy-link"]);
		}
		/** Prop and state rows expose only their supported reset/copy operations. */
		function openControlMenu(event) {
			if ("key" in event && !isContextMenuShortcut(event)) return;
			if (typeof Element === "undefined" || !(event.target instanceof Element) || !menu) return;
			const element = event.target.closest(".histoire-prop-control, .histoire-state-control");
			if (!element) {
				openSelectionMenu(event);
				return;
			}
			const controlKind = element.classList.contains("histoire-prop-control") ? "prop" : "state";
			const label = element.getAttribute("title")?.replace(/ \*$/, "") || element.getAttribute("aria-label") || "Control";
			const resetElement = controlKind === "prop" ? element.querySelector(".histoire-prop-control-reset") ?? void 0 : element.closest(".histoire-controls")?.querySelector(".histoire-controls-reset") ?? void 0;
			const actions = ["control.copy-name", controlKind === "prop" ? "control.reset-override" : "control.reset-state"];
			menu.open(event, {
				kind: "control",
				key: `${controlKind}:${label}`,
				label,
				controlKind,
				element,
				resetElement
			}, actions);
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("section", {
				ref_key: "root",
				ref: root,
				class: "htw:flex htw:flex-col htw:w-full htw:h-full htw:min-w-0 htw:min-h-0 htw:overflow-hidden htw:[border:1px_solid_transparent] htw:rounded-panel htw:text-text htw:bg-surface htw:[&[data-active-tab='docs']]:border-border htw:[&[data-active-tab='docs']]:bg-canvas",
				"data-active-tab": active.value || "props",
				"data-test-id": "story-side-panel",
				"aria-label": "Story inspector"
			}, [
				createVNode(InspectorHeader_default, {
					"story-title": unref(story)?.title || "Story",
					"variant-title": __props.variantTitle || unref(variant)?.title,
					"isolated-href": __props.isolatedHref,
					onClose: _cache[0] || (_cache[0] = ($event) => emit("close")),
					onContextmenu: openSelectionMenu
				}, null, 8, [
					"story-title",
					"variant-title",
					"isolated-href"
				]),
				createVNode(InspectorTabs_default, {
					"id-prefix": unref(id),
					"active-tab": resolution.value.pending ? void 0 : active.value,
					tabs: tabs.value,
					onSelect: select
				}, null, 8, [
					"id-prefix",
					"active-tab",
					"tabs"
				]),
				createBaseVNode("div", {
					id: `${unref(id)}-panel-${panelKey.value}`,
					class: "htw:flex-1 htw:min-h-0 htw:overflow-auto",
					"data-histoire-docs-scroll": "",
					role: "tabpanel",
					"aria-labelledby": resolution.value.pending ? void 0 : `${unref(id)}-tab-${panelKey.value}`,
					"aria-busy": resolution.value.pending || void 0,
					onContextmenu: openControlMenu,
					onKeydown: openControlMenu
				}, [resolution.value.pending ? (openBlock(), createBlock(WorkbenchLoadingState_default, {
					key: 0,
					title: "Loading extensions"
				})) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
					unref(extensions).frame.value ? (openBlock(), createBlock(InspectorExtensionOutlet_default, {
						key: 0,
						kind: "inspector.section",
						context: unref(extensions).frame.value,
						filter: isBefore.value
					}, null, 8, ["context", "filter"])) : createCommentVNode("", true),
					builtin.value ? (openBlock(), createBlock(resolveDynamicComponent(builtin.value.component), {
						key: 1,
						onError: _cache[1] || (_cache[1] = ($event) => emit("error", $event))
					}, createSlots({ _: 2 }, [!active.value && (_ctx.$slots["matrix-props"] || _ctx.$slots.matrix) ? {
						name: "matrix",
						fn: withCtx(() => [renderSlot(_ctx.$slots, "matrix-props", {}, () => [renderSlot(_ctx.$slots, "matrix")])]),
						key: "0"
					} : void 0]), 1056)) : unref(extensions).frame.value ? (openBlock(), createBlock(InspectorExtensionOutlet_default, {
						key: 2,
						kind: "inspector.tab",
						context: unref(extensions).frame.value,
						filter: isActiveTab.value
					}, null, 8, ["context", "filter"])) : frameLoading.value ? (openBlock(), createBlock(WorkbenchLoadingState_default, {
						key: 3,
						title: "Loading variant"
					})) : (openBlock(), createBlock(WorkbenchEmptyState_default, {
						key: 4,
						icon: "cursor-1",
						title: "Select a variant"
					})),
					unref(extensions).frame.value ? (openBlock(), createBlock(InspectorExtensionOutlet_default, {
						key: 5,
						kind: "inspector.section",
						context: unref(extensions).frame.value,
						filter: isAfter.value
					}, null, 8, ["context", "filter"])) : createCommentVNode("", true)
				], 64))], 40, _hoisted_2),
				unref(extensions).frame.value ? (openBlock(), createBlock(InspectorExtensionOutlet_default, {
					key: 0,
					kind: "inspector.section",
					context: unref(extensions).frame.value,
					filter: unref(isFooter),
					footer: ""
				}, null, 8, ["context", "filter"])) : createCommentVNode("", true),
				createVNode(SourceDrawer_default, {
					tone: active.value === "docs" ? "surface" : void 0,
					onError: _cache[2] || (_cache[2] = ($event) => emit("error", $event)),
					onContextmenu: openSelectionMenu
				}, null, 8, ["tone"])
			], 8, _hoisted_1);
		};
	}
});
var StoryInspector_exports = /* @__PURE__ */ __exportAll({ default: () => StoryInspector_default });
var StoryInspector_default = StoryInspector_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { StoryInspector_exports as n, useInspectorModel as r, StoryInspector_default as t };
