import { c as HstPulsatingDisc, d as HstText, f as HstTextarea, i as HstCheckbox, l as HstSelect, n as HstButton, r as HstButtonGroup, t as BuiltinIcon, u as HstSwitch } from "./controls-DpdwHd4q-B-vQPCyU.js";
import { withCtx, createTextVNode, onScopeDispose, defineComponent, watch, renderSlot, withModifiers, Fragment, resolveDynamicComponent, openBlock, ref, renderList, onBeforeUnmount, useId, computed, createElementBlock, normalizeClass, createCommentVNode, unref, createBlock, shallowRef, toDisplayString, nextTick, createElementVNode as createBaseVNode, createVNode, createSlots } from "./b-vue--8DWN1iH.js";import { executablePackageManagers, manualConfigSteps, packageCommand } from "./dist-AS4Ta3cT.js";
import { r as WorkbenchEmptyState_default } from "./sandbox-shared-BFBQn1_a-CDP6oLZW.js";
import { t as WorkbenchPanelAction_default } from "./WorkbenchPanelAction-SLby10Vh-BgzEcOYs.js";
import { t as useContributionLookup } from "./shell-extensions-BRqMTtWV-ChmLl6v3.js";
import { t as WorkbenchErrorState_default } from "./WorkbenchErrorState-CItnmi-S-C8RUDL9y.js";
import { t as WorkbenchLoadingState_default } from "./WorkbenchLoadingState-CWP4B4oj-C_v5DSPq.js";
import { a as useMarketplaceStore, i as useCatalogCollections, n as jobProgressLabel } from "./marketplace-BG93qZqL-BX4SngDv.js";
import { t as workbenchPluginId } from "./workbench-plugin-id-BgjbPURy-dj74Xk7g.js";
import { t as MenuItem_default } from "./MenuItem-BYRJG5YA-B889zjzh.js";
import { n as PluginTile_default, t as BaseChip_default } from "./PluginTile-CfplGy7m-C9652tvQ.js";
import { i as useInstallPlan, n as ConfigDiff_default, r as ReleaseNotes_default, t as CommandBlock_default } from "./use-install-plan-DFGm0eRc-BOubfgSh.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/MarketplaceView-DNYnN2Sb.js
var _hoisted_1$25 = {
	key: 2,
	role: "status",
	class: "htw:m-0 htw:rounded-control htw:bg-chip htw:p-[12px] htw:text-[12px] htw:text-muted"
};
var _hoisted_2$24 = { key: 0 };
var _hoisted_3$23 = {
	key: 3,
	role: "status",
	class: "htw:m-0 htw:rounded-control htw:bg-chip htw:p-[12px] htw:text-[12px] htw:text-muted"
};
var CatalogState_default = /* @__PURE__ */ defineComponent({
	__name: "CatalogState",
	props: { view: {} },
	setup(__props) {
		const props = __props;
		const store = useMarketplaceStore();
		const ready = computed(() => !!store.page.value && store.pageView.value === props.view);
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock(Fragment, null, [
				unref(store).loading.value && !ready.value ? (openBlock(), createBlock(WorkbenchLoadingState_default, {
					key: 0,
					title: "Loading plugins"
				})) : createCommentVNode("", true),
				unref(store).error.value ? (openBlock(), createBlock(WorkbenchErrorState_default, {
					key: 1,
					title: "Couldn't load plugins"
				}, {
					actions: withCtx(() => [createVNode(unref(HstButton), {
						color: "flat",
						"aria-label": "Retry loading plugins",
						onClick: unref(store).loadCatalog
					}, {
						default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode(" Retry ", -1)])]),
						_: 1
					}, 8, ["onClick"])]),
					default: withCtx(() => [createTextVNode(toDisplayString(unref(store).error.value) + " ", 1)]),
					_: 1
				})) : createCommentVNode("", true),
				ready.value && ["stale", "error"].includes(unref(store).page.value.sources.community) ? (openBlock(), createElementBlock("p", _hoisted_1$25, [_cache[1] || (_cache[1] = createTextVNode(" Community plugins unavailable", -1)), unref(store).page.value.sources.community === "stale" ? (openBlock(), createElementBlock("span", _hoisted_2$24, " · Showing saved results")) : createCommentVNode("", true)])) : createCommentVNode("", true),
				ready.value && unref(store).page.value.sources.official !== "ok" ? (openBlock(), createElementBlock("p", _hoisted_3$23, toDisplayString(unref(store).page.value.sources.official === "stale" ? "Showing saved official plugins" : "Showing bundled official plugins"), 1)) : createCommentVNode("", true),
				ready.value ? renderSlot(_ctx.$slots, "default", { key: 4 }) : createCommentVNode("", true)
			], 64);
		};
	}
});
/** Shared visible category names for navigation, facets and cards. */
var categories = {
	testing: "Testing",
	design: "Design",
	inspection: "Inspection",
	frameworks: "Frameworks",
	data: "Data & mocks"
};
/** Shared contribution labels, avoiding raw protocol values in controls. */
var additions = {
	"rail-pane": "Project pane",
	"inspector-tab": "Inspector tab",
	"toolbar-tool": "Toolbar tool",
	"story-tests": "Story tests",
	"cli-command": "CLI command",
	"settings-section": "Settings section",
	"canvas-view": "Canvas view"
};
/** Human-readable stack names, preserving unknown framework names. */
function frameworkLabel(value) {
	return {
		vue: "Vue 3",
		react: "React",
		svelte: "Svelte",
		vite: "Vite",
		tailwindcss: "Tailwind CSS",
		vitest: "Vitest"
	}[value] ?? value.replace(/^vite (?=\d+$)/, "Vite ");
}
/** Shared facet editing keeps checkbox, chip and switch behavior consistent. */
function useCatalogFilters() {
	const store = useMarketplaceStore();
	const chips = computed(() => {
		const filters = store.filters.value;
		return [
			...filters.category ? [{
				key: "category",
				label: categories[filters.category],
				field: "category"
			}] : [],
			...(filters.frameworks ?? []).map((value) => ({
				key: `framework-${value}`,
				label: frameworkLabel(value),
				field: "frameworks",
				value
			})),
			...filters.officialOnly ? [{
				key: "official",
				label: "Official only",
				field: "officialOnly"
			}] : [],
			...(filters.adds ?? []).map((value) => ({
				key: `add-${value}`,
				label: additions[value],
				field: "adds",
				value
			})),
			...filters.collection ? [{
				key: "collection",
				label: filters.collection,
				field: "collection"
			}] : []
		];
	});
	/** Change only chosen members and drop empty arrays from outgoing requests. */
	function toggle(field, values, checked) {
		const selected = new Set(store.filters.value[field] ?? []);
		for (const value of values) if (checked) selected.add(value);
		else selected.delete(value);
		const filters = {
			...store.filters.value,
			[field]: [...selected]
		};
		if (!selected.size) delete filters[field];
		store.setFilters(filters);
	}
	/** Remove one chip without resetting unrelated filters or search. */
	function remove(chip) {
		if (chip.field === "frameworks" || chip.field === "adds") toggle(chip.field, [chip.value], false);
		else {
			const filters = { ...store.filters.value };
			delete filters[chip.field];
			store.setFilters(filters);
		}
	}
	return {
		chips,
		toggle,
		remove
	};
}
var _hoisted_1$24 = {
	"aria-label": "Plugin facets",
	class: "htw:box-border htw:flex htw:w-[240px] htw:shrink-0 htw:flex-col htw:gap-[20px] htw:overflow-auto htw:border-0 htw:border-r htw:border-solid htw:border-border htw:bg-surface htw:p-[16px]"
};
var _hoisted_2$23 = { class: "htw:flex htw:items-center htw:justify-between" };
var _hoisted_3$22 = { class: "htw:m-0 htw:min-w-0 htw:border-0 htw:p-0" };
var _hoisted_4$20 = { class: "htw:font-sans htw:font-normal" };
var _hoisted_5$18 = { class: "htw:font-mono htw:text-[11px] htw:text-muted" };
var _hoisted_6$15 = { class: "htw:m-0 htw:min-w-0 htw:border-0 htw:p-0" };
var _hoisted_7$11 = { class: "htw:font-sans htw:font-normal" };
var _hoisted_8$9 = {
	key: 0,
	class: "htw:text-[11px] htw:text-muted"
};
var _hoisted_9$5 = { class: "htw:font-mono htw:text-[11px] htw:text-muted" };
var _hoisted_10$3 = { class: "htw:m-0 htw:min-w-0 htw:border-0 htw:p-0" };
var _hoisted_11$2 = { class: "htw:flex htw:h-[30px] htw:items-center htw:gap-[8px]" };
var _hoisted_12$1 = { class: "htw:font-mono htw:text-[11px] htw:text-muted" };
var _hoisted_13$1 = { class: "htw:m-0 htw:min-w-0 htw:border-0 htw:p-0" };
var _hoisted_14$1 = { class: "htw:font-sans htw:font-normal" };
var _hoisted_15$1 = { class: "htw:font-mono htw:text-[11px] htw:text-muted" };
var FacetPanel_default = /* @__PURE__ */ defineComponent({
	__name: "FacetPanel",
	props: { page: {} },
	setup(__props) {
		const props = __props;
		const store = useMarketplaceStore();
		const { toggle } = useCatalogFilters();
		const frameworks = computed(() => [.../* @__PURE__ */ new Set([
			...Object.keys(props.page.facets.frameworks),
			...props.page.project.frameworks,
			...store.filters.value.frameworks ?? []
		])]);
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("aside", _hoisted_1$24, [
				createBaseVNode("div", _hoisted_2$23, [_cache[3] || (_cache[3] = createBaseVNode("h2", { class: "htw:m-0 htw:text-[15px] htw:font-extrabold" }, " Filters ", -1)), createVNode(unref(HstButton), {
					color: "flat",
					"aria-label": "Reset facets",
					class: "htw:h-[28px] htw:px-[10px] htw:text-[12px]",
					onClick: _cache[0] || (_cache[0] = ($event) => unref(store).setFilters({}))
				}, {
					default: withCtx(() => [..._cache[2] || (_cache[2] = [createTextVNode(" Reset ", -1)])]),
					_: 1
				})]),
				createBaseVNode("fieldset", _hoisted_3$22, [_cache[5] || (_cache[5] = createBaseVNode("legend", { class: "htw:mb-[8px] htw:p-0 htw:text-[11px] htw:font-bold htw:tracking-[0.04em] htw:text-muted htw:uppercase" }, " Category ", -1)), (openBlock(true), createElementBlock(Fragment, null, renderList(unref(categories), (label, category) => {
					return openBlock(), createElementBlock("div", {
						key: category,
						class: "htw:flex htw:h-[30px] htw:items-center htw:gap-[8px]"
					}, [createVNode(unref(HstCheckbox), {
						"aria-label": `Category: ${label}`,
						"model-value": unref(store).filters.value.category === category,
						class: "htw:m-0 htw:min-w-0 htw:flex-1 htw:flex-row-reverse htw:p-0 htw:text-[13px]",
						"onUpdate:modelValue": ($event) => unref(store).setFilters({
							...unref(store).filters.value,
							category: $event ? category : void 0
						})
					}, {
						default: withCtx(() => [createBaseVNode("span", _hoisted_4$20, [_cache[4] || (_cache[4] = createBaseVNode("span", { class: "htw:sr-only" }, "Category: ", -1)), createTextVNode(toDisplayString(label), 1)])]),
						_: 2
					}, 1032, [
						"aria-label",
						"model-value",
						"onUpdate:modelValue"
					]), createBaseVNode("span", _hoisted_5$18, toDisplayString(__props.page.facets.category[category]), 1)]);
				}), 128))]),
				createBaseVNode("fieldset", _hoisted_6$15, [_cache[7] || (_cache[7] = createBaseVNode("legend", { class: "htw:mb-[8px] htw:p-0 htw:text-[11px] htw:font-bold htw:tracking-[0.04em] htw:text-muted htw:uppercase" }, " Framework ", -1)), (openBlock(true), createElementBlock(Fragment, null, renderList(frameworks.value, (framework) => {
					return openBlock(), createElementBlock("div", {
						key: framework,
						class: "htw:flex htw:h-[30px] htw:items-center htw:gap-[8px]"
					}, [
						createVNode(unref(HstCheckbox), {
							"aria-label": `Framework: ${unref(frameworkLabel)(framework)}`,
							"model-value": unref(store).filters.value.frameworks?.includes(framework),
							class: "htw:m-0 htw:min-w-0 htw:flex-1 htw:flex-row-reverse htw:p-0 htw:text-[13px]",
							"onUpdate:modelValue": ($event) => unref(toggle)("frameworks", [framework], !!$event)
						}, {
							default: withCtx(() => [createBaseVNode("span", _hoisted_7$11, [_cache[6] || (_cache[6] = createBaseVNode("span", { class: "htw:sr-only" }, "Framework: ", -1)), createTextVNode(toDisplayString(unref(frameworkLabel)(framework)), 1)])]),
							_: 2
						}, 1032, [
							"aria-label",
							"model-value",
							"onUpdate:modelValue"
						]),
						__props.page.project.frameworks.includes(framework) ? (openBlock(), createElementBlock("span", _hoisted_8$9, "detected")) : createCommentVNode("", true),
						createBaseVNode("span", _hoisted_9$5, toDisplayString(__props.page.facets.frameworks[framework] ?? 0), 1)
					]);
				}), 128))]),
				createBaseVNode("fieldset", _hoisted_10$3, [_cache[9] || (_cache[9] = createBaseVNode("legend", { class: "htw:mb-[8px] htw:p-0 htw:text-[11px] htw:font-bold htw:tracking-[0.04em] htw:text-muted htw:uppercase" }, " Publisher ", -1)), createBaseVNode("div", _hoisted_11$2, [createVNode(unref(HstCheckbox), {
					"aria-label": "Official only",
					"model-value": unref(store).filters.value.officialOnly,
					class: "htw:m-0 htw:min-w-0 htw:flex-1 htw:flex-row-reverse htw:p-0 htw:text-[13px]",
					"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(store).setFilters({
						...unref(store).filters.value,
						officialOnly: !!$event || void 0
					}))
				}, {
					default: withCtx(() => [..._cache[8] || (_cache[8] = [createBaseVNode("span", { class: "htw:font-sans htw:font-normal" }, "Official only", -1)])]),
					_: 1
				}, 8, ["model-value"]), createBaseVNode("span", _hoisted_12$1, toDisplayString(__props.page.facets.official), 1)])]),
				createBaseVNode("fieldset", _hoisted_13$1, [_cache[11] || (_cache[11] = createBaseVNode("legend", { class: "htw:mb-[8px] htw:p-0 htw:text-[11px] htw:font-bold htw:tracking-[0.04em] htw:text-muted htw:uppercase" }, " Adds ", -1)), (openBlock(true), createElementBlock(Fragment, null, renderList(unref(additions), (label, kind) => {
					return openBlock(), createElementBlock("div", {
						key: kind,
						class: "htw:flex htw:h-[30px] htw:items-center htw:gap-[8px]"
					}, [createVNode(unref(HstCheckbox), {
						"aria-label": `Adds: ${label}`,
						"model-value": unref(store).filters.value.adds?.includes(kind),
						class: "htw:m-0 htw:min-w-0 htw:flex-1 htw:flex-row-reverse htw:p-0 htw:text-[13px]",
						"onUpdate:modelValue": ($event) => unref(toggle)("adds", [kind], !!$event)
					}, {
						default: withCtx(() => [createBaseVNode("span", _hoisted_14$1, [_cache[10] || (_cache[10] = createBaseVNode("span", { class: "htw:sr-only" }, "Adds: ", -1)), createTextVNode(toDisplayString(label), 1)])]),
						_: 2
					}, 1032, [
						"aria-label",
						"model-value",
						"onUpdate:modelValue"
					]), createBaseVNode("span", _hoisted_15$1, toDisplayString(__props.page.facets.adds[kind]), 1)]);
				}), 128))])
			]);
		};
	}
});
var _hoisted_1$23 = { class: "htw:mx-auto htw:flex htw:w-full htw:max-w-[920px] htw:flex-col htw:items-center htw:gap-[16px]" };
var _hoisted_2$22 = { key: 0 };
var _hoisted_3$21 = {
	key: 1,
	class: "htw:block"
};
var _hoisted_4$19 = {
	key: 0,
	class: "htw:flex htw:flex-wrap htw:items-center htw:justify-center htw:gap-[8px] htw:text-[12px]"
};
var _hoisted_5$17 = { class: "htw:mt-[32px] htw:box-border htw:flex htw:w-full htw:max-w-[560px] htw:items-center htw:gap-[14px] htw:rounded-[14px] htw:border htw:border-solid htw:border-border htw:bg-surface htw:px-[18px] htw:py-[16px]" };
var _hoisted_6$14 = {
	"aria-hidden": "true",
	class: "htw:grid htw:size-[36px] htw:shrink-0 htw:place-items-center htw:rounded-[10px] htw:bg-chip htw:text-body"
};
var NoResults_default = /* @__PURE__ */ defineComponent({
	__name: "NoResults",
	props: { collections: {} },
	emits: ["clear", "collection"],
	setup(__props) {
		const store = useMarketplaceStore();
		/** Describe actual active facets without inventing a query. */
		const context = computed(() => [
			store.filters.value.category && categories[store.filters.value.category],
			...store.filters.value.frameworks?.map(frameworkLabel) ?? [],
			store.filters.value.officialOnly && "Official only",
			...store.filters.value.adds?.map((kind) => additions[kind]) ?? []
		].filter(Boolean).join(" · "));
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$23, [
				createVNode(WorkbenchEmptyState_default, {
					icon: "search",
					title: "No matches"
				}, createSlots({
					actions: withCtx(() => [!unref(store).prefs.value.community ? (openBlock(), createBlock(unref(HstButton), {
						key: 0,
						color: "flat",
						"aria-label": "Include community plugins",
						onClick: _cache[0] || (_cache[0] = ($event) => unref(store).prefs.value.community = true)
					}, {
						default: withCtx(() => [..._cache[3] || (_cache[3] = [createTextVNode(" Include community plugins ", -1)])]),
						_: 1
					})) : createCommentVNode("", true), createVNode(unref(HstButton), {
						color: "flat",
						"aria-label": "Clear filters",
						onClick: _cache[1] || (_cache[1] = ($event) => _ctx.$emit("clear"))
					}, {
						default: withCtx(() => [..._cache[4] || (_cache[4] = [createTextVNode(" Clear filters ", -1)])]),
						_: 1
					})]),
					_: 2
				}, [unref(store).query.value || context.value ? {
					name: "default",
					fn: withCtx(() => [unref(store).query.value ? (openBlock(), createElementBlock("span", _hoisted_2$22, [_cache[2] || (_cache[2] = createTextVNode("Nothing for ", -1)), createBaseVNode("q", null, toDisplayString(unref(store).query.value), 1)])) : createCommentVNode("", true), context.value ? (openBlock(), createElementBlock("span", _hoisted_3$21, toDisplayString(context.value), 1)) : createCommentVNode("", true)]),
					key: "0"
				} : void 0]), 1024),
				__props.collections.length ? (openBlock(), createElementBlock("div", _hoisted_4$19, [_cache[5] || (_cache[5] = createBaseVNode("span", { class: "htw:text-muted" }, "Try", -1)), (openBlock(true), createElementBlock(Fragment, null, renderList(__props.collections, (collection) => {
					return openBlock(), createBlock(BaseChip_default, {
						key: collection.id,
						as: "button",
						tone: "outline",
						"aria-label": `Try ${collection.title}`,
						onClick: ($event) => _ctx.$emit("collection", collection)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(collection.title), 1)]),
						_: 2
					}, 1032, ["aria-label", "onClick"]);
				}), 128))])) : createCommentVNode("", true),
				createBaseVNode("div", _hoisted_5$17, [
					createBaseVNode("span", _hoisted_6$14, [createVNode(unref(BuiltinIcon), {
						icon: "code",
						size: 18
					})]),
					_cache[7] || (_cache[7] = createBaseVNode("div", { class: "htw:min-w-0 htw:flex-1 htw:text-[13px]" }, [createBaseVNode("h3", { class: "htw:m-0 htw:text-[13px] htw:font-extrabold" }, " Build it yourself "), createBaseVNode("p", { class: "htw:m-0 htw:text-muted" }, " Workbench plugins add panes, inspector tabs and toolbar tools ")], -1)),
					createVNode(unref(HstButton), {
						as: "a",
						href: "https://histoire.dev/guide/plugins/development",
						target: "_blank",
						rel: "noopener noreferrer",
						class: "htw:h-[28px] htw:shrink-0 htw:px-[10px] htw:text-[12px]"
					}, {
						default: withCtx(() => [..._cache[6] || (_cache[6] = [createTextVNode(" Plugin guide ", -1)])]),
						_: 1
					})
				])
			]);
		};
	}
});
/** Keep missing server compatibility reasons consistent across catalog and version views. */
function incompatibleReason(reason) {
	return reason || "Incompatible with this project";
}
var _hoisted_1$22 = {
	key: 0,
	class: "htw:rounded-[2px] htw:bg-warn/25 htw:text-inherit"
};
var MatchText_default = /* @__PURE__ */ defineComponent({
	__name: "MatchText",
	props: {
		text: {},
		ranges: {}
	},
	setup(__props) {
		const props = __props;
		/** Clamp, sort and merge ranges before slicing so overlapping matches never duplicate text. */
		const segments = computed(() => {
			const ranges = (props.ranges ?? []).filter(([start, end]) => Number.isInteger(start) && Number.isInteger(end) && start <= end && end >= 0 && start < props.text.length).map(([start, end]) => [Math.max(0, start), Math.min(props.text.length, end + 1)]).sort((a, b) => a[0] - b[0]);
			const result = [];
			let position = 0;
			for (let index = 0; index < ranges.length; index++) {
				const [start, initialEnd] = ranges[index];
				let end = initialEnd;
				while (index + 1 < ranges.length && ranges[index + 1][0] <= end) end = Math.max(end, ranges[++index][1]);
				if (start > position) result.push({
					text: props.text.slice(position, start),
					matched: false
				});
				result.push({
					text: props.text.slice(start, end),
					matched: true
				});
				position = end;
			}
			if (position < props.text.length) result.push({
				text: props.text.slice(position),
				matched: false
			});
			return result;
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("span", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(segments.value, (segment, index) => {
				return openBlock(), createElementBlock(Fragment, { key: index }, [segment.matched ? (openBlock(), createElementBlock("mark", _hoisted_1$22, toDisplayString(segment.text), 1)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createTextVNode(toDisplayString(segment.text), 1)], 64))], 64);
			}), 128))]);
		};
	}
});
/** Capture local preferences when entering review from a card or project recommendation. */
function installPlugin(store, id) {
	store.startInstall({
		kind: "install",
		id,
		prefs: {
			...store.prefs.value,
			skippedVersions: { ...store.prefs.value.skippedVersions }
		}
	});
}
var PluginInstallAction_default = /* @__PURE__ */ defineComponent({
	__name: "PluginInstallAction",
	props: {
		plugin: {},
		primary: {
			type: Boolean,
			default: false
		}
	},
	setup(__props) {
		const store = useMarketplaceStore();
		return (_ctx, _cache) => {
			return __props.plugin.installed ? (openBlock(), createBlock(BaseChip_default, {
				key: 0,
				tone: "accent"
			}, {
				default: withCtx(() => [createVNode(unref(BuiltinIcon), {
					icon: "checkmark",
					size: 12
				}), _cache[1] || (_cache[1] = createTextVNode("Installed ", -1))]),
				_: 1
			})) : (openBlock(), createBlock(unref(HstButton), {
				key: 1,
				color: __props.primary ? "primary" : "default",
				"aria-label": `Install ${__props.plugin.displayName}`,
				class: normalizeClass([__props.primary ? "htw:h-[32px] htw:px-[12px] htw:text-[13px]" : "htw:h-[28px] htw:px-[10px] htw:text-[12px]", "htw:shrink-0 htw:rounded-[8px]"]),
				onClick: _cache[0] || (_cache[0] = withModifiers(($event) => unref(installPlugin)(unref(store), __props.plugin.id), ["stop"]))
			}, {
				default: withCtx(() => [..._cache[2] || (_cache[2] = [createTextVNode(" Install ", -1)])]),
				_: 1
			}, 8, [
				"color",
				"aria-label",
				"class"
			]));
		};
	}
});
var _hoisted_1$21 = { class: "htw:flex htw:flex-wrap htw:items-center htw:gap-[6px]" };
var _hoisted_2$21 = { class: "htw:m-0 htw:text-[14px] htw:font-extrabold" };
var _hoisted_3$20 = ["aria-label"];
var _hoisted_4$18 = {
	key: 0,
	class: "htw:break-all htw:font-mono htw:text-[11px] htw:text-muted"
};
var _hoisted_5$16 = { class: "htw:col-start-2 htw:row-start-2 htw:m-0 htw:text-body" };
var _hoisted_6$13 = {
	key: 0,
	class: "htw:col-start-2 htw:row-start-3 htw:mt-[4px] htw:flex htw:flex-wrap htw:items-center htw:gap-[6px]"
};
var _hoisted_7$10 = {
	key: 2,
	class: "htw:col-span-full htw:m-0 htw:text-[12px] htw:text-muted"
};
var PluginCard_default = /* @__PURE__ */ defineComponent({
	__name: "PluginCard",
	props: {
		plugin: {},
		layout: { default: "list" }
	},
	setup(__props) {
		const props = __props;
		const store = useMarketplaceStore();
		/** Keep the same content/actions across rows and picks; only their grid placement changes. */
		const layouts = {
			/** Search rows share their enclosing card border and separate each result. */
			list: "htw:grid-cols-[40px_minmax(0,1fr)_auto] htw:gap-x-[14px] htw:gap-y-[4px] htw:border-0 htw:border-b htw:border-solid htw:border-border htw:px-[18px] htw:py-[16px] htw:last:border-b-0",
			/** Compact recommendations keep install next to the heading. */
			pick: "htw:flex-1 htw:grid-cols-[40px_minmax(0,1fr)_auto] htw:gap-x-[12px] htw:gap-y-[6px] htw:rounded-[14px] htw:border htw:border-solid htw:border-border htw:p-[16px]"
		};
		/** Inclusive matches for exactly the field being rendered. */
		function ranges(field) {
			return props.plugin.match?.filter((match) => match.field === field).flatMap((match) => match.ranges) ?? [];
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("article", {
				class: normalizeClass(["htw:grid htw:min-w-0 htw:content-start htw:bg-surface htw:text-[13px]", layouts[__props.layout]]),
				onClick: _cache[1] || (_cache[1] = ($event) => unref(store).showPlugin(__props.plugin.id))
			}, [
				createVNode(PluginTile_default, {
					plugin: __props.plugin,
					size: 40,
					class: "htw:col-start-1 htw:row-start-1 htw:row-span-3 htw:text-[13px]"
				}, null, 8, ["plugin"]),
				createBaseVNode("div", { class: normalizeClass(["htw:col-start-2 htw:row-start-1 htw:min-w-0 htw:self-center", __props.layout === "list" ? "htw:flex htw:flex-wrap htw:items-baseline htw:gap-[8px]" : ""]) }, [
					createBaseVNode("div", _hoisted_1$21, [createBaseVNode("h3", _hoisted_2$21, [createBaseVNode("button", {
						type: "button",
						"aria-label": `Details for ${__props.plugin.displayName}`,
						class: "htw:m-0 htw:cursor-pointer htw:rounded-[3px] htw:border-0 htw:bg-transparent htw:p-0 htw:text-left htw:text-inherit htw:[font:inherit] htw:hover:text-accent-text htw:focus-visible:outline-2 htw:focus-visible:outline-accent",
						onClick: _cache[0] || (_cache[0] = withModifiers(($event) => unref(store).showPlugin(__props.plugin.id), ["stop"]))
					}, [createVNode(MatchText_default, {
						text: __props.plugin.displayName,
						ranges: ranges("displayName")
					}, null, 8, ["text", "ranges"])], 8, _hoisted_3$20)])]),
					__props.layout === "list" ? (openBlock(), createElementBlock("span", _hoisted_4$18, [createVNode(MatchText_default, {
						text: __props.plugin.id,
						ranges: ranges("id")
					}, null, 8, ["text", "ranges"])])) : createCommentVNode("", true),
					__props.plugin.official && __props.layout === "list" ? (openBlock(), createBlock(BaseChip_default, {
						key: 1,
						tone: "accent",
						compact: ""
					}, {
						default: withCtx(() => [..._cache[2] || (_cache[2] = [createTextVNode(" Official ", -1)])]),
						_: 1
					})) : createCommentVNode("", true)
				], 2),
				createVNode(PluginInstallAction_default, {
					plugin: __props.plugin,
					class: "htw:col-start-3 htw:row-start-1 htw:self-start"
				}, null, 8, ["plugin"]),
				createBaseVNode("p", _hoisted_5$16, [createVNode(MatchText_default, {
					text: __props.plugin.summary,
					ranges: ranges("summary")
				}, null, 8, ["text", "ranges"])]),
				__props.layout === "list" ? (openBlock(), createElementBlock("div", _hoisted_6$13, [(openBlock(true), createElementBlock(Fragment, null, renderList([...new Set(__props.plugin.adds.map((add) => add.kind))], (kind) => {
					return openBlock(), createBlock(BaseChip_default, { key: kind }, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(additions)[kind]), 1)]),
						_: 2
					}, 1024);
				}), 128))])) : createCommentVNode("", true),
				__props.plugin.reason && __props.layout === "pick" ? (openBlock(), createBlock(BaseChip_default, {
					key: 1,
					tone: "accent",
					class: "htw:col-start-2 htw:row-start-3 htw:justify-self-start"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(__props.plugin.reason), 1)]),
					_: 1
				})) : createCommentVNode("", true),
				!__props.plugin.compatible.ok ? (openBlock(), createElementBlock("p", _hoisted_7$10, toDisplayString(unref(incompatibleReason)(__props.plugin.compatible.reason)), 1)) : createCommentVNode("", true)
			], 2);
		};
	}
});
var _hoisted_1$20 = { class: "htw:flex htw:flex-wrap htw:items-center htw:gap-[8px] htw:text-[13px]" };
var _hoisted_2$20 = {
	"aria-live": "polite",
	class: "htw:mr-[4px] htw:font-semibold htw:text-muted"
};
var _hoisted_3$19 = ["aria-label", "onClick"];
var _hoisted_4$17 = { class: "htw:ml-auto htw:flex htw:items-center htw:gap-[16px]" };
var _hoisted_5$15 = {
	key: 0,
	class: "htw:flex htw:cursor-pointer htw:items-center htw:gap-[8px] htw:font-semibold htw:text-body"
};
var ResultsBar_default = /* @__PURE__ */ defineComponent({
	__name: "ResultsBar",
	props: {
		total: {},
		frameworks: {},
		collectionTitle: {}
	},
	setup(__props) {
		const props = __props;
		const store = useMarketplaceStore();
		const { chips: activeFilters, toggle, remove } = useCatalogFilters();
		const chips = computed(() => activeFilters.value.map((chip) => chip.field === "collection" ? {
			...chip,
			label: props.collectionTitle ?? chip.label
		} : chip));
		const frameworkTitle = computed(() => `Works with ${props.frameworks.map(frameworkLabel).join(", ")}`);
		const matchesProject = computed(() => props.frameworks.length > 0 && props.frameworks.every((value) => store.filters.value.frameworks?.includes(value)));
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$20, [
				createBaseVNode("span", _hoisted_2$20, toDisplayString(__props.total) + " " + toDisplayString(__props.total === 1 ? "plugin" : "plugins"), 1),
				(openBlock(true), createElementBlock(Fragment, null, renderList(chips.value, (chip) => {
					return openBlock(), createBlock(BaseChip_default, {
						key: chip.key,
						tone: "accent"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(chip.label) + " ", 1), createBaseVNode("button", {
							type: "button",
							"aria-label": `Remove ${chip.label} filter`,
							class: "htw:m-0 htw:flex htw:cursor-pointer htw:items-center htw:rounded-[3px] htw:border-0 htw:bg-transparent htw:p-0 htw:text-inherit htw:[font:inherit] htw:focus-visible:outline-2 htw:focus-visible:outline-accent",
							onClick: ($event) => unref(remove)(chip)
						}, [createVNode(unref(BuiltinIcon), {
							icon: "close",
							size: 12
						})], 8, _hoisted_3$19)]),
						_: 2
					}, 1024);
				}), 128)),
				createBaseVNode("div", _hoisted_4$17, [__props.frameworks.length ? (openBlock(), createElementBlock("label", _hoisted_5$15, [createVNode(unref(HstSwitch), {
					layout: "inline",
					"aria-label": frameworkTitle.value,
					"model-value": matchesProject.value,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(toggle)("frameworks", __props.frameworks, $event))
				}, null, 8, ["aria-label", "model-value"]), createTextVNode(" " + toDisplayString(frameworkTitle.value), 1)])) : createCommentVNode("", true), createVNode(unref(HstSelect), {
					layout: "inline",
					"aria-label": "Sort plugins",
					"model-value": unref(store).sort.value,
					options: [
						{
							value: "relevance",
							label: "Relevance"
						},
						{
							value: "name",
							label: "Name"
						},
						{
							value: "updated",
							label: "Recently updated"
						}
					],
					"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(store).sort.value = $event)
				}, null, 8, ["model-value"])])
			]);
		};
	}
});
/** Adapt shared store data without starting a second first-page request owner. */
function useCatalogQuery() {
	const store = useMarketplaceStore();
	const { collections, selectedCollection, selectCollection } = useCatalogCollections(store);
	let activeMore;
	/** Additional server pages, separate from the store's retained first page. */
	const extra = shallowRef([]);
	/** Next opaque page cursor. */
	const cursor = ref();
	/** Cursor request activity, independent from first-page refreshes. */
	const loadingMore = ref(false);
	/** Recoverable cursor error keeps existing rows usable. */
	const moreError = ref();
	const entries = computed(() => [...store.page.value?.entries ?? [], ...extra.value]);
	watch(() => store.page.value, (page) => {
		retireMore();
		extra.value = [];
		cursor.value = page?.cursor;
		moreError.value = void 0;
	}, { immediate: true });
	watch([
		store.query,
		store.filters,
		store.sort,
		() => store.prefs.value.community
	], () => {
		retireMore();
		cursor.value = void 0;
		moreError.value = void 0;
	}, {
		deep: true,
		flush: "sync"
	});
	/** Retire cursor ownership before a new first page or component lifetime starts. */
	function retireMore() {
		activeMore?.abort();
		activeMore = void 0;
		loadingMore.value = false;
	}
	/** Reset search and facets together so empty-state recovery always widens results. */
	function clearFilters() {
		store.setQuery("");
		store.setFilters({});
	}
	/** Append a server cursor page; page/filter changes retire this request. */
	async function loadMore() {
		if (!cursor.value || loadingMore.value || store.loading.value || store.error.value) return;
		loadingMore.value = true;
		moreError.value = void 0;
		const controller = activeMore = new AbortController();
		try {
			const page = await store.client.catalog({
				view: "all",
				query: store.query.value,
				filters: store.filters.value,
				sort: store.sort.value,
				prefs: store.prefs.value,
				cursor: cursor.value
			}, { signal: controller.signal });
			if (activeMore !== controller || controller.signal.aborted) return;
			const seen = new Set(entries.value.map((entry) => entry.id));
			extra.value = [...extra.value, ...page.entries.filter((entry) => !seen.has(entry.id))];
			cursor.value = page.cursor;
		} catch (cause) {
			if (activeMore === controller && !controller.signal.aborted) moreError.value = cause instanceof Error ? cause.message : "Could not load plugins";
		} finally {
			if (activeMore === controller) loadingMore.value = false;
		}
	}
	const offClose = store.onClose(retireMore);
	onBeforeUnmount(() => {
		offClose();
		retireMore();
	});
	return {
		store,
		entries,
		selectedCollection,
		collections,
		cursor,
		loadingMore,
		moreError,
		selectCollection,
		clearFilters,
		loadMore
	};
}
var _hoisted_1$19 = { class: "htw:flex htw:min-h-0 htw:flex-1 htw:flex-col" };
var _hoisted_2$19 = ["aria-busy"];
var _hoisted_3$18 = { class: "htw:flex htw:min-w-0 htw:flex-1 htw:flex-col htw:gap-[20px] htw:overflow-auto htw:px-[32px] htw:py-[24px]" };
var _hoisted_4$16 = {
	key: 0,
	class: "htw:flex htw:items-center htw:justify-between htw:gap-[12px]"
};
var _hoisted_5$14 = { class: "htw:m-0 htw:text-[15px] htw:font-extrabold" };
var _hoisted_6$12 = {
	key: 1,
	class: "htw:shrink-0 htw:overflow-hidden htw:rounded-[14px] htw:border htw:border-solid htw:border-border htw:bg-surface"
};
var MarketplaceAll_default = /* @__PURE__ */ defineComponent({
	__name: "MarketplaceAll",
	setup(__props) {
		const { store, entries, selectedCollection, collections, cursor, loadingMore, moreError, selectCollection, clearFilters, loadMore } = useCatalogQuery();
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$19, [createVNode(CatalogState_default, { view: "all" }, {
				default: withCtx(() => [unref(store).page.value ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: "htw:flex htw:min-h-0 htw:flex-1",
					"aria-busy": unref(store).loading.value
				}, [createVNode(FacetPanel_default, { page: unref(store).page.value }, null, 8, ["page"]), createBaseVNode("main", _hoisted_3$18, [
					unref(selectedCollection) ? (openBlock(), createElementBlock("div", _hoisted_4$16, [createBaseVNode("h2", _hoisted_5$14, toDisplayString(unref(selectedCollection).title), 1), createVNode(unref(HstButton), {
						color: "flat",
						onClick: unref(clearFilters)
					}, {
						default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode(" All plugins ", -1)])]),
						_: 1
					}, 8, ["onClick"])])) : createCommentVNode("", true),
					createVNode(ResultsBar_default, {
						total: unref(store).page.value.total,
						frameworks: unref(store).page.value.project.frameworks,
						"collection-title": unref(selectedCollection)?.title
					}, null, 8, [
						"total",
						"frameworks",
						"collection-title"
					]),
					unref(entries).length ? (openBlock(), createElementBlock("div", _hoisted_6$12, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(entries), (entry) => {
						return openBlock(), createBlock(PluginCard_default, {
							key: entry.id,
							plugin: entry
						}, null, 8, ["plugin"]);
					}), 128))])) : (openBlock(), createBlock(NoResults_default, {
						key: 2,
						collections: unref(collections),
						onClear: unref(clearFilters),
						onCollection: unref(selectCollection)
					}, null, 8, [
						"collections",
						"onClear",
						"onCollection"
					])),
					unref(moreError) ? (openBlock(), createBlock(WorkbenchErrorState_default, {
						key: 3,
						title: "Couldn't load plugins"
					}, {
						actions: withCtx(() => [createVNode(unref(HstButton), {
							color: "flat",
							onClick: unref(loadMore)
						}, {
							default: withCtx(() => [..._cache[1] || (_cache[1] = [createTextVNode(" Retry ", -1)])]),
							_: 1
						}, 8, ["onClick"])]),
						default: withCtx(() => [createTextVNode(toDisplayString(unref(moreError)), 1)]),
						_: 1
					})) : createCommentVNode("", true),
					unref(cursor) ? (openBlock(), createBlock(unref(HstButton), {
						key: 4,
						color: "flat",
						disabled: unref(loadingMore) || unref(store).loading.value || !!unref(store).error.value,
						"aria-label": "Load more plugins",
						class: "htw:self-center",
						onClick: unref(loadMore)
					}, {
						default: withCtx(() => [unref(loadingMore) ? (openBlock(), createBlock(unref(HstPulsatingDisc), {
							key: 0,
							size: 12
						})) : createCommentVNode("", true), _cache[2] || (_cache[2] = createTextVNode("Load more ", -1))]),
						_: 1
					}, 8, ["disabled", "onClick"])) : createCommentVNode("", true)
				])], 8, _hoisted_2$19)) : createCommentVNode("", true)]),
				_: 1
			})]);
		};
	}
});
var _hoisted_1$18 = ["aria-label"];
var _hoisted_2$18 = { class: "htw:flex htw:items-baseline htw:justify-between htw:gap-[12px]" };
var _hoisted_3$17 = { class: "htw:m-0 htw:text-[15px] htw:font-extrabold" };
var _hoisted_4$15 = { class: "htw:grid htw:grid-cols-1 htw:gap-[12px] htw:md:grid-cols-2 htw:xl:grid-cols-4" };
var _hoisted_5$13 = ["aria-label", "onClick"];
var _hoisted_6$11 = { class: "htw:min-w-0" };
var _hoisted_7$9 = { class: "htw:block htw:text-[13px] htw:font-extrabold" };
var _hoisted_8$8 = { class: "htw:block htw:truncate htw:text-[12px] htw:text-muted" };
var CollectionRow_default = /* @__PURE__ */ defineComponent({
	__name: "CollectionRow",
	props: { collection: {} },
	emits: ["select"],
	setup(__props) {
		const store = useMarketplaceStore();
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("section", {
				"aria-label": __props.collection.title,
				class: "htw:flex htw:flex-col htw:gap-[12px]"
			}, [createBaseVNode("div", _hoisted_2$18, [createBaseVNode("h2", _hoisted_3$17, toDisplayString(__props.collection.title), 1), createVNode(unref(HstButton), {
				color: "flat",
				tone: "accent",
				"aria-label": `See all ${__props.collection.title}`,
				class: "htw:h-auto htw:p-0 htw:font-bold htw:text-accent-link",
				onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("select"))
			}, {
				default: withCtx(() => [..._cache[1] || (_cache[1] = [createTextVNode(" See all ", -1)])]),
				_: 1
			}, 8, ["aria-label"])]), createBaseVNode("div", _hoisted_4$15, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.collection.entries.slice(0, 4), (entry) => {
				return openBlock(), createElementBlock("button", {
					key: entry.id,
					type: "button",
					"aria-label": `Details for ${entry.displayName}`,
					class: "htw:m-0 htw:flex htw:min-w-0 htw:cursor-pointer htw:items-center htw:gap-[10px] htw:rounded-[14px] htw:border-0 htw:bg-surface htw:p-[14px] htw:text-left htw:text-inherit htw:inset-ring htw:inset-ring-border htw:[font:inherit] htw:hover:bg-chip htw:focus-visible:outline-2 htw:focus-visible:outline-accent",
					onClick: ($event) => unref(store).showPlugin(entry.id)
				}, [createVNode(PluginTile_default, {
					plugin: entry,
					size: 34,
					class: "htw:text-[12px]"
				}, null, 8, ["plugin"]), createBaseVNode("span", _hoisted_6$11, [createBaseVNode("span", _hoisted_7$9, toDisplayString(entry.displayName), 1), createBaseVNode("span", _hoisted_8$8, toDisplayString(entry.official ? "Official" : entry.publisher) + toDisplayString(entry.installed ? " · installed" : ""), 1)])], 8, _hoisted_5$13);
			}), 128))])], 8, _hoisted_1$18);
		};
	}
});
var _hoisted_1$17 = ["aria-label"];
var _hoisted_2$17 = { class: "htw:flex htw:items-center htw:gap-[12px]" };
var _hoisted_3$16 = { class: "htw:min-w-0" };
var _hoisted_4$14 = { class: "htw:m-0 htw:text-[18px] htw:font-extrabold" };
var _hoisted_5$12 = { class: "htw:text-[13px] htw:text-muted" };
var _hoisted_6$10 = { class: "htw:m-0 htw:text-[14px] htw:text-body" };
var _hoisted_7$8 = { class: "htw:mt-auto htw:flex htw:items-center htw:gap-[8px]" };
var DiscoverHero_default = /* @__PURE__ */ defineComponent({
	__name: "DiscoverHero",
	props: { plugin: {} },
	setup(__props) {
		const store = useMarketplaceStore();
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("section", {
				"aria-label": `Recommended: ${__props.plugin.displayName}`,
				class: "htw:flex htw:min-w-0 htw:flex-col htw:gap-[12px] htw:rounded-[14px] htw:border htw:border-solid htw:border-border htw:bg-surface htw:p-[22px]"
			}, [
				createBaseVNode("div", _hoisted_2$17, [createVNode(PluginTile_default, {
					plugin: __props.plugin,
					size: 48,
					class: "htw:text-[15px]"
				}, null, 8, ["plugin"]), createBaseVNode("div", _hoisted_3$16, [createBaseVNode("h3", _hoisted_4$14, toDisplayString(__props.plugin.displayName), 1), createBaseVNode("div", _hoisted_5$12, [__props.plugin.official ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createTextVNode(" Official · ")], 64)) : createCommentVNode("", true), createTextVNode(toDisplayString(__props.plugin.publisher), 1)])])]),
				createBaseVNode("p", _hoisted_6$10, toDisplayString(__props.plugin.summary), 1),
				createVNode(BaseChip_default, {
					tone: "accent",
					class: "htw:self-start"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(__props.plugin.reason), 1)]),
					_: 1
				}),
				createBaseVNode("div", _hoisted_7$8, [createVNode(PluginInstallAction_default, {
					plugin: __props.plugin,
					primary: ""
				}, null, 8, ["plugin"]), createVNode(unref(HstButton), {
					color: "flat",
					"aria-label": `Details for ${__props.plugin.displayName}`,
					onClick: _cache[0] || (_cache[0] = ($event) => unref(store).showPlugin(__props.plugin.id))
				}, {
					default: withCtx(() => [..._cache[1] || (_cache[1] = [createTextVNode(" Details ", -1)])]),
					_: 1
				}, 8, ["aria-label"])])
			], 8, _hoisted_1$17);
		};
	}
});
var _hoisted_1$16 = { class: "htw:min-h-0 htw:flex-1 htw:overflow-auto htw:px-[32px] htw:py-[24px]" };
var _hoisted_2$16 = { class: "htw:mx-auto htw:flex htw:max-w-[1100px] htw:flex-col htw:gap-[26px]" };
var _hoisted_3$15 = {
	"aria-label": "For this project",
	class: "htw:flex htw:flex-col htw:gap-[12px]"
};
var _hoisted_4$13 = { class: "htw:flex htw:flex-wrap htw:items-center htw:gap-[8px]" };
var _hoisted_5$11 = {
	key: 1,
	class: "htw:flex htw:flex-col htw:gap-[14px]"
};
var _hoisted_6$9 = {
	key: 1,
	"aria-label": "Official plugins",
	class: "htw:overflow-hidden htw:rounded-[14px] htw:border htw:border-solid htw:border-border htw:bg-surface"
};
var MarketplaceDiscover_default = /* @__PURE__ */ defineComponent({
	__name: "MarketplaceDiscover",
	setup(__props) {
		const store = useMarketplaceStore();
		const { selectCollection } = useCatalogCollections(store);
		/** Recommendations can be empty even when every catalog plugin is installed. */
		const hasDiscovery = computed(() => {
			const discovery = store.page.value?.discover;
			return !!(discovery?.hero || discovery?.picks.length || discovery?.collections.length);
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$16, [createBaseVNode("div", _hoisted_2$16, [createVNode(CatalogState_default, { view: "discover" }, {
				default: withCtx(() => [unref(store).page.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
					createBaseVNode("section", _hoisted_3$15, [createBaseVNode("div", _hoisted_4$13, [_cache[0] || (_cache[0] = createBaseVNode("h2", { class: "htw:m-0 htw:mr-[6px] htw:text-[15px] htw:font-extrabold" }, " For this project ", -1)), (openBlock(true), createElementBlock(Fragment, null, renderList([.../* @__PURE__ */ new Set([...unref(store).page.value.project.frameworks, ...unref(store).page.value.project.signals])], (signal) => {
						return openBlock(), createBlock(BaseChip_default, {
							key: signal,
							tone: "outline"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(frameworkLabel)(signal)), 1)]),
							_: 2
						}, 1024);
					}), 128))]), unref(store).page.value.discover?.hero || unref(store).page.value.discover?.picks.length ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(["htw:grid htw:grid-cols-1 htw:gap-[14px]", unref(store).page.value.discover?.hero && unref(store).page.value.discover?.picks.length ? "htw:xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]" : ""])
					}, [unref(store).page.value.discover?.hero ? (openBlock(), createBlock(DiscoverHero_default, {
						key: 0,
						plugin: unref(store).page.value.discover.hero
					}, null, 8, ["plugin"])) : createCommentVNode("", true), unref(store).page.value.discover?.picks.length ? (openBlock(), createElementBlock("div", _hoisted_5$11, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(store).page.value.discover.picks, (entry) => {
						return openBlock(), createBlock(PluginCard_default, {
							key: entry.id,
							plugin: entry,
							layout: "pick"
						}, null, 8, ["plugin"]);
					}), 128))])) : createCommentVNode("", true)], 2)) : createCommentVNode("", true)]),
					(openBlock(true), createElementBlock(Fragment, null, renderList(unref(store).page.value.discover?.collections ?? [], (collection) => {
						return openBlock(), createBlock(CollectionRow_default, {
							key: collection.id,
							collection,
							onSelect: ($event) => unref(selectCollection)(collection)
						}, null, 8, ["collection", "onSelect"]);
					}), 128)),
					!hasDiscovery.value && (unref(store).page.value.discover || !unref(store).page.value.entries.length) ? (openBlock(), createBlock(WorkbenchEmptyState_default, {
						key: 0,
						icon: "puzzle",
						title: "No recommendations",
						tone: "neutral"
					})) : createCommentVNode("", true),
					!unref(store).page.value.discover && unref(store).page.value.entries.length ? (openBlock(), createElementBlock("section", _hoisted_6$9, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(store).page.value.entries, (entry) => {
						return openBlock(), createBlock(PluginCard_default, {
							key: entry.id,
							plugin: entry
						}, null, 8, ["plugin"]);
					}), 128))])) : createCommentVNode("", true)
				], 64)) : createCommentVNode("", true)]),
				_: 1
			})])]);
		};
	}
});
var _hoisted_1$15 = { class: "htw:space-y-[18px] htw:rounded-[14px] htw:border htw:border-solid htw:border-border htw:bg-surface htw:p-[18px] htw:text-body" };
var _hoisted_2$15 = {
	key: 0,
	class: "htw:m-0 htw:font-mono htw:text-[14px] htw:font-extrabold htw:text-text"
};
var _hoisted_3$14 = ["href"];
var ChangelogTab_default = /* @__PURE__ */ defineComponent({
	__name: "ChangelogTab",
	props: { plugin: {} },
	setup(__props) {
		const props = __props;
		/** Resolve supported repository release pages from package-specific URLs. */
		const releases = computed(() => {
			const repo = props.plugin.repoUrl;
			if (!repo) return void 0;
			const url = new URL(repo);
			const path = url.pathname.replace(/\/$/, "").replace(/\.git$/, "");
			if (url.hostname === "github.com") return `${url.origin}/${path.split("/").filter(Boolean).slice(0, 2).join("/")}/releases`;
			if (url.hostname === "gitlab.com") return `${url.origin}${path.split("/-/")[0]}/-/releases`;
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$15, [
				__props.plugin.releaseNotes?.length ? (openBlock(), createElementBlock("h2", _hoisted_2$15, toDisplayString(__props.plugin.latest), 1)) : createCommentVNode("", true),
				createVNode(ReleaseNotes_default, { notes: __props.plugin.releaseNotes ?? [] }, null, 8, ["notes"]),
				releases.value ? (openBlock(), createElementBlock("a", {
					key: 1,
					href: releases.value,
					target: "_blank",
					rel: "noopener noreferrer",
					"aria-label": "Repository releases",
					class: "htw:inline-block htw:font-bold htw:text-accent-link htw:no-underline htw:hover:text-accent-text htw:focus-visible:outline-2 htw:focus-visible:outline-accent"
				}, "Repository releases", 8, _hoisted_3$14)) : createCommentVNode("", true)
			]);
		};
	}
});
var _hoisted_1$14 = {
	"aria-label": "Plugin breadcrumb",
	class: "htw:mb-[18px] htw:flex htw:items-center htw:gap-[6px] htw:font-semibold htw:text-muted"
};
var _hoisted_2$14 = { class: "htw:flex htw:flex-wrap htw:items-center htw:gap-[18px]" };
var _hoisted_3$13 = { class: "htw:min-w-[260px] htw:flex-1" };
var _hoisted_4$12 = { class: "htw:flex htw:flex-wrap htw:items-center htw:gap-[10px]" };
var _hoisted_5$10 = { class: "htw:m-0 htw:text-[28px] htw:font-extrabold htw:tracking-[-0.02em] htw:text-text" };
var _hoisted_6$8 = { class: "htw:m-0 htw:mt-[2px] htw:text-muted" };
var _hoisted_7$7 = { class: "htw:font-mono" };
var _hoisted_8$7 = {
	key: 0,
	class: "htw:m-0 htw:mt-2 htw:text-muted"
};
var _hoisted_9$4 = ["href"];
var _hoisted_10$2 = {
	key: 0,
	role: "status",
	class: "htw:m-0 htw:mt-[18px] htw:rounded-lg htw:bg-warn/10 htw:p-3 htw:text-warn"
};
var DetailHeader_default = /* @__PURE__ */ defineComponent({
	__name: "DetailHeader",
	props: { plugin: {} },
	setup(__props) {
		const props = __props;
		const store = useMarketplaceStore();
		/** Prefer the compatible installed update over the latest catalog release. */
		const target = computed(() => props.plugin.installed?.update ?? props.plugin.installVersion ?? props.plugin.latest);
		/** Main action reflects installation state and its exact target version. */
		const label = computed(() => props.plugin.installed ? props.plugin.installed.update ? `Update to ${target.value}` : `Installed ${props.plugin.installed.version}` : "Install");
		/** Installed packages without a suggested update retain their existing management actions. */
		const installedWithoutUpdate = computed(() => Boolean(props.plugin.installed && !props.plugin.installed.update));
		const disabled = computed(() => installedWithoutUpdate.value || Boolean(versionReason(target.value)));
		const menuDisabled = computed(() => installedWithoutUpdate.value || disabled.value && props.plugin.versions.every((version) => reason(version)));
		/** Show the server's version-specific incompatibility in disabled menu items. */
		function reason(version) {
			return version.compatible ? void 0 : incompatibleReason(version.reason);
		}
		/** Resolve a suggested target independently of the listing's compatibility verdict. */
		function versionReason(version) {
			if (version === props.plugin.latest && !props.plugin.compatible.ok) return incompatibleReason(props.plugin.compatible.reason);
			const row = props.plugin.versions.find((item) => item.version === version);
			return row ? reason(row) : void 0;
		}
		/** Start a wizard only; project changes still require the later review action. */
		function install(version = target.value) {
			if (installedWithoutUpdate.value || versionReason(version)) return;
			store.startInstall({
				id: props.plugin.id,
				kind: props.plugin.installed ? "update" : "install",
				version,
				prefs: {
					...store.prefs.value,
					skippedVersions: { ...store.prefs.value.skippedVersions }
				}
			});
		}
		/** Return to this category without losing the user's query or other facets. */
		function browseCategory() {
			store.setFilters({
				...store.filters.value,
				category: props.plugin.category
			});
			store.setView("all");
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("header", null, [
				createBaseVNode("nav", _hoisted_1$14, [
					createBaseVNode("button", {
						type: "button",
						class: "htw:m-0 htw:cursor-pointer htw:border-0 htw:bg-transparent htw:p-0 htw:text-inherit htw:[font:inherit] htw:hover:text-accent-text htw:focus-visible:outline-2 htw:focus-visible:outline-accent",
						onClick: _cache[0] || (_cache[0] = ($event) => unref(store).setView("all"))
					}, " All plugins "),
					_cache[2] || (_cache[2] = createBaseVNode("span", { "aria-hidden": "true" }, " / ", -1)),
					createBaseVNode("button", {
						type: "button",
						class: "htw:m-0 htw:cursor-pointer htw:border-0 htw:bg-transparent htw:p-0 htw:text-inherit htw:[font:inherit] htw:hover:text-accent-text htw:focus-visible:outline-2 htw:focus-visible:outline-accent",
						onClick: browseCategory
					}, toDisplayString(unref(categories)[__props.plugin.category]), 1)
				]),
				createBaseVNode("div", _hoisted_2$14, [
					createVNode(PluginTile_default, {
						plugin: __props.plugin,
						size: 64,
						class: "htw:text-[20px]"
					}, null, 8, ["plugin"]),
					createBaseVNode("div", _hoisted_3$13, [
						createBaseVNode("div", _hoisted_4$12, [createBaseVNode("h1", _hoisted_5$10, toDisplayString(__props.plugin.displayName), 1), __props.plugin.official ? (openBlock(), createBlock(BaseChip_default, {
							key: 0,
							tone: "accent"
						}, {
							default: withCtx(() => [..._cache[3] || (_cache[3] = [createTextVNode(" Official ", -1)])]),
							_: 1
						})) : createCommentVNode("", true)]),
						createBaseVNode("p", _hoisted_6$8, [createBaseVNode("code", _hoisted_7$7, toDisplayString(__props.plugin.id), 1), createTextVNode(" · by " + toDisplayString(__props.plugin.publisher), 1)]),
						__props.plugin.installed?.update ? (openBlock(), createElementBlock("p", _hoisted_8$7, " Installed " + toDisplayString(__props.plugin.installed.version), 1)) : createCommentVNode("", true)
					]),
					createVNode(WorkbenchPanelAction_default, {
						icon: "add-alt",
						label: label.value,
						disabled: disabled.value,
						"menu-disabled": menuDisabled.value,
						"menu-label": "Choose version",
						"menu-width": 280,
						onClick: _cache[1] || (_cache[1] = ($event) => install())
					}, createSlots({ _: 2 }, [__props.plugin.versions.length ? {
						name: "menu",
						fn: withCtx(({ close }) => [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.plugin.versions, (version) => {
							return openBlock(), createBlock(MenuItem_default, {
								key: version.version,
								label: version.version,
								disabled: reason(version),
								onClick: ($event) => {
									install(version.version);
									close();
								}
							}, null, 8, [
								"label",
								"disabled",
								"onClick"
							]);
						}), 128))]),
						key: "0"
					} : void 0]), 1032, [
						"label",
						"disabled",
						"menu-disabled"
					]),
					__props.plugin.docsUrl ? (openBlock(), createElementBlock("a", {
						key: 0,
						href: __props.plugin.docsUrl,
						"aria-label": "Documentation",
						target: "_blank",
						rel: "noopener noreferrer",
						class: "htw:box-border htw:inline-flex htw:size-[32px] htw:shrink-0 htw:items-center htw:justify-center htw:rounded-[8px] htw:border htw:border-solid htw:border-border htw:bg-surface htw:text-text htw:no-underline htw:hover:text-accent-text htw:focus-visible:outline-2 htw:focus-visible:outline-accent"
					}, [createVNode(unref(BuiltinIcon), {
						icon: "launch",
						size: 16
					})], 8, _hoisted_9$4)) : createCommentVNode("", true)
				]),
				!__props.plugin.compatible.ok ? (openBlock(), createElementBlock("p", _hoisted_10$2, toDisplayString(unref(incompatibleReason)(__props.plugin.compatible.reason)), 1)) : createCommentVNode("", true)
			]);
		};
	}
});
var _hoisted_1$13 = {
	"aria-label": "Plugin metadata",
	class: "htw:box-border htw:flex htw:min-w-0 htw:flex-[1_1_260px] htw:flex-col htw:gap-[18px] htw:rounded-[14px] htw:border htw:border-solid htw:border-border htw:bg-surface htw:p-[18px]"
};
var _hoisted_2$13 = { class: "htw:m-0 htw:grid htw:grid-cols-[110px_minmax(0,1fr)] htw:gap-x-[12px] htw:gap-y-[10px]" };
var _hoisted_3$12 = { class: "htw:m-0 htw:overflow-x-auto htw:font-mono htw:text-[12px] htw:font-semibold htw:whitespace-nowrap" };
var _hoisted_4$11 = { class: "htw:m-0 htw:font-semibold" };
var _hoisted_5$9 = ["datetime"];
var _hoisted_6$7 = { class: "htw:m-0 htw:font-semibold" };
var _hoisted_7$6 = { class: "htw:m-0 htw:space-y-1 htw:font-mono htw:text-[12px] htw:font-semibold htw:wrap-anywhere" };
var _hoisted_8$6 = { key: 0 };
var _hoisted_9$3 = { class: "htw:m-0 htw:flex htw:flex-wrap htw:gap-[4px] htw:font-semibold" };
var _hoisted_10$1 = { key: 0 };
var _hoisted_11$1 = {
	"aria-label": "Declared access",
	class: "htw:border-0 htw:border-t htw:border-solid htw:border-border htw:pt-[16px]"
};
var _hoisted_12 = {
	key: 0,
	class: "htw:m-0 htw:flex htw:list-none htw:flex-col htw:gap-[6px] htw:p-0 htw:text-body"
};
var _hoisted_13 = {
	key: 1,
	class: "htw:text-body"
};
var _hoisted_14 = ["href"];
var _hoisted_15 = {
	key: 1,
	class: "htw:m-0 htw:rounded-lg htw:bg-chip htw:p-3 htw:text-[12px] htw:text-body"
};
var MetaList_default = /* @__PURE__ */ defineComponent({
	__name: "MetaList",
	props: { plugin: {} },
	setup(__props) {
		const store = useMarketplaceStore();
		/** Human-readable labels for every locked access capability. */
		const accessLabels = {
			"story-frames": "Story frames",
			"story-dom": "Story DOM",
			"network": "Network",
			"filesystem": "Filesystem",
			"child-process": "Child processes"
		};
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("aside", _hoisted_1$13, [
				createBaseVNode("dl", _hoisted_2$13, [
					_cache[1] || (_cache[1] = createBaseVNode("dt", { class: "htw:text-muted" }, " Version ", -1)),
					createBaseVNode("dd", _hoisted_3$12, toDisplayString(__props.plugin.latest), 1),
					__props.plugin.updatedAt ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [_cache[0] || (_cache[0] = createBaseVNode("dt", { class: "htw:text-muted" }, " Updated ", -1)), createBaseVNode("dd", _hoisted_4$11, [createBaseVNode("time", { datetime: __props.plugin.updatedAt }, toDisplayString(__props.plugin.updatedAt.slice(0, 10)), 9, _hoisted_5$9)])], 64)) : createCommentVNode("", true),
					_cache[2] || (_cache[2] = createBaseVNode("dt", { class: "htw:text-muted" }, " License ", -1)),
					createBaseVNode("dd", _hoisted_6$7, toDisplayString(__props.plugin.license ?? "—"), 1),
					_cache[3] || (_cache[3] = createBaseVNode("dt", { class: "htw:text-muted" }, " Requires ", -1)),
					createBaseVNode("dd", _hoisted_7$6, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.plugin.requires, (range, name) => {
						return openBlock(), createElementBlock("div", { key: name }, toDisplayString(name) + " " + toDisplayString(range), 1);
					}), 128)), !Object.keys(__props.plugin.requires).length ? (openBlock(), createElementBlock("span", _hoisted_8$6, "—")) : createCommentVNode("", true)]),
					_cache[4] || (_cache[4] = createBaseVNode("dt", { class: "htw:text-muted" }, " Frameworks ", -1)),
					createBaseVNode("dd", _hoisted_9$3, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.plugin.frameworks, (framework) => {
						return openBlock(), createBlock(BaseChip_default, {
							key: framework,
							tone: unref(store).page.value?.project.frameworks.includes(framework) ? "accent" : "neutral"
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(frameworkLabel)(framework)), 1)]),
							_: 2
						}, 1032, ["tone"]);
					}), 128)), !__props.plugin.frameworks.length ? (openBlock(), createElementBlock("span", _hoisted_10$1, "Any")) : createCommentVNode("", true)])
				]),
				createBaseVNode("section", _hoisted_11$1, [
					_cache[5] || (_cache[5] = createBaseVNode("h3", { class: "htw:m-0 htw:mb-[8px] htw:text-[12px] htw:font-extrabold htw:text-text" }, " Access ", -1)),
					_cache[6] || (_cache[6] = createBaseVNode("p", { class: "htw:m-0 htw:mb-[8px] htw:text-[12px] htw:text-muted" }, " Declared by publisher ", -1)),
					__props.plugin.access.length ? (openBlock(), createElementBlock("ul", _hoisted_12, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.plugin.access, (access) => {
						return openBlock(), createElementBlock("li", { key: access }, toDisplayString(accessLabels[access]), 1);
					}), 128))])) : (openBlock(), createElementBlock("span", _hoisted_13, "None declared"))
				]),
				__props.plugin.repoUrl ? (openBlock(), createElementBlock("a", {
					key: 0,
					href: __props.plugin.repoUrl,
					target: "_blank",
					rel: "noopener noreferrer",
					class: "htw:font-bold htw:text-accent-link htw:no-underline htw:hover:text-accent-text htw:focus-visible:outline-2 htw:focus-visible:outline-accent"
				}, "Repository", 8, _hoisted_14)) : createCommentVNode("", true),
				__props.plugin.provenance ? (openBlock(), createElementBlock("p", _hoisted_15, " Published with npm provenance ")) : createCommentVNode("", true)
			]);
		};
	}
});
var _hoisted_1$12 = {
	key: 0,
	class: "htw:overflow-x-auto htw:rounded-[14px] htw:border htw:border-solid htw:border-border htw:bg-surface htw:p-[18px]"
};
var _hoisted_2$12 = { class: "htw:w-full htw:border-collapse htw:text-left htw:text-[13px] htw:text-body" };
var _hoisted_3$11 = {
	scope: "row",
	class: "htw:p-[10px] htw:align-top htw:font-bold htw:text-text"
};
var _hoisted_4$10 = { class: "htw:mt-[4px] htw:block htw:font-mono htw:text-[12px] htw:font-normal htw:text-muted" };
var _hoisted_5$8 = { class: "htw:p-[10px] htw:align-top" };
var _hoisted_6$6 = { class: "htw:font-mono htw:text-[12px]" };
var _hoisted_7$5 = { class: "htw:p-[10px] htw:align-top" };
var _hoisted_8$5 = { class: "htw:font-mono htw:text-[12px]" };
var _hoisted_9$2 = { class: "htw:p-[10px] htw:align-top htw:text-muted" };
var OptionsTab_default = /* @__PURE__ */ defineComponent({
	__name: "OptionsTab",
	props: { options: {} },
	setup(__props) {
		return (_ctx, _cache) => {
			return __props.options.length ? (openBlock(), createElementBlock("div", _hoisted_1$12, [createBaseVNode("table", _hoisted_2$12, [
				_cache[0] || (_cache[0] = createBaseVNode("caption", { class: "htw:sr-only" }, " Plugin options ", -1)),
				_cache[1] || (_cache[1] = createBaseVNode("thead", null, [createBaseVNode("tr", { class: "htw:border-0 htw:border-b htw:border-solid htw:border-border htw:text-text" }, [
					createBaseVNode("th", {
						scope: "col",
						class: "htw:px-[10px] htw:pb-[10px] htw:font-extrabold"
					}, " Option "),
					createBaseVNode("th", {
						scope: "col",
						class: "htw:px-[10px] htw:pb-[10px] htw:font-extrabold"
					}, " Type "),
					createBaseVNode("th", {
						scope: "col",
						class: "htw:px-[10px] htw:pb-[10px] htw:font-extrabold"
					}, " Default "),
					createBaseVNode("th", {
						scope: "col",
						class: "htw:px-[10px] htw:pb-[10px] htw:font-extrabold"
					}, " Description ")
				])], -1)),
				createBaseVNode("tbody", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.options, (option) => {
					return openBlock(), createElementBlock("tr", { key: option.key }, [
						createBaseVNode("th", _hoisted_3$11, [createTextVNode(toDisplayString(option.label), 1), createBaseVNode("code", _hoisted_4$10, toDisplayString(option.key), 1)]),
						createBaseVNode("td", _hoisted_5$8, [createBaseVNode("code", _hoisted_6$6, toDisplayString(option.type), 1)]),
						createBaseVNode("td", _hoisted_7$5, [createBaseVNode("code", _hoisted_8$5, toDisplayString(option.default === void 0 ? "—" : JSON.stringify(option.default)), 1)]),
						createBaseVNode("td", _hoisted_9$2, toDisplayString(option.description ?? "—"), 1)
					]);
				}), 128))])
			])])) : (openBlock(), createBlock(WorkbenchEmptyState_default, {
				key: 1,
				icon: "settings",
				title: "No options",
				tone: "neutral"
			}));
		};
	}
});
var _hoisted_1$11 = { class: "htw:flex htw:flex-col htw:gap-[20px]" };
var _hoisted_2$11 = { class: "htw:m-0 htw:max-w-[640px] htw:text-[14px] htw:text-body" };
var _hoisted_3$10 = { "aria-label": "Adds to your workbench" };
var _hoisted_4$9 = {
	key: 0,
	class: "htw:m-0 htw:grid htw:list-none htw:grid-cols-1 htw:gap-[10px] htw:p-0 htw:sm:grid-cols-3"
};
var _hoisted_5$7 = { class: "htw:m-0 htw:text-[13px] htw:font-extrabold htw:text-text" };
var _hoisted_6$5 = { class: "htw:text-muted" };
var OverviewTab_default = /* @__PURE__ */ defineComponent({
	__name: "OverviewTab",
	props: { plugin: {} },
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$11, [createBaseVNode("p", _hoisted_2$11, toDisplayString(__props.plugin.summary), 1), createBaseVNode("section", _hoisted_3$10, [_cache[0] || (_cache[0] = createBaseVNode("h2", { class: "htw:m-0 htw:mb-[10px] htw:text-[14px] htw:font-extrabold htw:text-text" }, " Adds to your workbench ", -1)), __props.plugin.adds.length ? (openBlock(), createElementBlock("ul", _hoisted_4$9, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.plugin.adds, (add, index) => {
				return openBlock(), createElementBlock("li", {
					key: index,
					class: "htw:flex htw:flex-col htw:gap-[4px] htw:rounded-[14px] htw:border htw:border-solid htw:border-border htw:bg-surface htw:p-[14px]"
				}, [createBaseVNode("h3", _hoisted_5$7, toDisplayString(unref(additions)[add.kind]), 1), createBaseVNode("span", _hoisted_6$5, toDisplayString(add.text), 1)]);
			}), 128))])) : (openBlock(), createBlock(WorkbenchEmptyState_default, {
				key: 1,
				icon: "plug",
				title: "No declared contributions",
				tone: "neutral"
			}))])]);
		};
	}
});
/** Own detail reads for one visible package visit; obsolete replies cannot publish. */
function usePluginDetail() {
	const store = useMarketplaceStore();
	const detail = shallowRef();
	const loading = ref(false);
	const error = ref();
	const notFound = ref(false);
	let controller;
	/** Replace the previous read and clear metadata before another package can act. */
	async function load() {
		controller?.abort();
		controller = void 0;
		detail.value = void 0;
		error.value = void 0;
		notFound.value = false;
		loading.value = false;
		const id = store.selectedId.value;
		if (!id) return;
		const current = controller = new AbortController();
		loading.value = true;
		try {
			const result = await store.client.detail(id, store.prefs.value, { signal: current.signal });
			if (!current.signal.aborted) detail.value = result;
		} catch (cause) {
			if (current.signal.aborted) return;
			const message = cause instanceof Error ? cause.message : "Could not load plugin";
			if (cause && typeof cause === "object" && "code" in cause && cause.code === "not-found") notFound.value = true;
			else error.value = message;
		} finally {
			if (controller === current) loading.value = false;
		}
	}
	const stop = watch([store.selectedId, () => store.prefs.value.community], load, {
		deep: true,
		immediate: true,
		flush: "sync"
	});
	const offClose = store.onClose(() => controller?.abort());
	onScopeDispose(() => {
		offClose();
		stop();
		controller?.abort();
	});
	return {
		detail,
		loading,
		error,
		notFound,
		load
	};
}
var _hoisted_1$10 = {
	key: 0,
	"aria-label": "Published versions",
	class: "htw:m-0 htw:list-none htw:space-y-[14px] htw:rounded-[14px] htw:border htw:border-solid htw:border-border htw:bg-surface htw:p-[18px]"
};
var _hoisted_2$10 = { class: "htw:font-mono htw:text-[12px] htw:font-semibold htw:whitespace-nowrap htw:text-text" };
var _hoisted_3$9 = ["datetime"];
var _hoisted_4$8 = { class: "htw:ml-auto htw:text-muted htw:text-[12px]" };
var VersionsTab_default = /* @__PURE__ */ defineComponent({
	__name: "VersionsTab",
	props: { plugin: {} },
	setup(__props) {
		return (_ctx, _cache) => {
			return __props.plugin.versions.length ? (openBlock(), createElementBlock("ul", _hoisted_1$10, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.plugin.versions, (version) => {
				return openBlock(), createElementBlock("li", {
					key: version.version,
					class: "htw:flex htw:flex-wrap htw:items-center htw:gap-[12px]"
				}, [
					createBaseVNode("code", _hoisted_2$10, toDisplayString(version.version), 1),
					version.date ? (openBlock(), createElementBlock("time", {
						key: 0,
						datetime: version.date,
						class: "htw:text-muted htw:text-[12px]"
					}, toDisplayString(version.date.slice(0, 10)), 9, _hoisted_3$9)) : createCommentVNode("", true),
					version.deprecated ? (openBlock(), createBlock(BaseChip_default, {
						key: 1,
						tone: "warn"
					}, {
						default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode(" Deprecated ", -1)])]),
						_: 1
					})) : createCommentVNode("", true),
					createBaseVNode("span", _hoisted_4$8, toDisplayString(version.compatible ? "Compatible" : unref(incompatibleReason)(version.reason)), 1)
				]);
			}), 128))])) : (openBlock(), createBlock(WorkbenchEmptyState_default, {
				key: 1,
				icon: "catalog",
				title: "No versions",
				tone: "neutral"
			}));
		};
	}
});
var _hoisted_1$9 = {
	key: 0,
	"aria-label": "Plugin details",
	class: "htw:flex htw:min-h-0 htw:flex-1 htw:flex-col htw:overflow-auto"
};
var _hoisted_2$9 = {
	key: 3,
	class: "htw:box-border htw:mx-auto htw:w-full htw:max-w-[1144px] htw:px-[32px] htw:py-[24px] htw:text-[13px] htw:leading-[1.45]"
};
var _hoisted_3$8 = [
	"id",
	"aria-selected",
	"aria-controls",
	"tabindex",
	"onClick"
];
var _hoisted_4$7 = { class: "htw:text-[13px] htw:font-bold" };
var _hoisted_5$6 = {
	key: 0,
	"aria-hidden": "true",
	class: "htw:absolute htw:inset-x-0 htw:bottom-0 htw:h-[2px] htw:bg-accent"
};
var _hoisted_6$4 = { class: "htw:flex htw:flex-wrap htw:items-start htw:gap-[28px]" };
var _hoisted_7$4 = { class: "htw:min-w-0 htw:flex-[999_1_520px]" };
var _hoisted_8$4 = [
	"id",
	"hidden",
	"aria-labelledby"
];
var MarketplaceDetail_default = /* @__PURE__ */ defineComponent({
	__name: "MarketplaceDetail",
	setup(__props) {
		const store = useMarketplaceStore();
		const { detail, loading, error, notFound, load } = usePluginDetail();
		/** Fixed order defines automatic tab activation and wraparound navigation. */
		const tabs = [
			"Overview",
			"Options",
			"Changelog",
			"Versions"
		];
		const active = computed({
			/** Resolve intent before metadata arrives, so loading cannot reset selected tab. */
			get: () => tabs.find((tab) => tab.toLowerCase() === store.detailTab.value),
			/** Tab clicks and keyboard navigation share the same history-aware intent. */
			set: (tab) => {
				store.detailTab.value = tab.toLowerCase();
			}
		});
		const prefix = `marketplace-detail-${useId()}`;
		const tablist = ref();
		/** Arrow/Home/End select and focus one tab, leaving a single tab stop. */
		async function navigate(event) {
			const current = tabs.indexOf(active.value);
			const next = event.key === "ArrowRight" ? (current + 1) % tabs.length : event.key === "ArrowLeft" ? (current + tabs.length - 1) % tabs.length : event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : -1;
			if (next < 0) return;
			event.preventDefault();
			active.value = tabs[next];
			await nextTick();
			tablist.value?.querySelectorAll("[role=\"tab\"]")[next]?.focus();
		}
		return (_ctx, _cache) => {
			return unref(store).open.value && unref(store).view.value === "detail" ? (openBlock(), createElementBlock("section", _hoisted_1$9, [unref(loading) ? (openBlock(), createBlock(WorkbenchLoadingState_default, {
				key: 0,
				title: "Loading plugin",
				immediate: ""
			})) : unref(error) ? (openBlock(), createBlock(WorkbenchErrorState_default, {
				key: 1,
				title: "Couldn't load plugin"
			}, {
				actions: withCtx(() => [createVNode(unref(HstButton), {
					color: "flat",
					"aria-label": "Retry",
					onClick: unref(load)
				}, {
					default: withCtx(() => [..._cache[1] || (_cache[1] = [createTextVNode(" Retry ", -1)])]),
					_: 1
				}, 8, ["onClick"])]),
				default: withCtx(() => [createTextVNode(toDisplayString(unref(error)) + " ", 1)]),
				_: 1
			})) : unref(notFound) ? (openBlock(), createBlock(WorkbenchEmptyState_default, {
				key: 2,
				icon: "search",
				title: "Plugin not found"
			})) : unref(detail) ? (openBlock(), createElementBlock("div", _hoisted_2$9, [
				createVNode(DetailHeader_default, { plugin: unref(detail) }, null, 8, ["plugin"]),
				createBaseVNode("div", {
					ref_key: "tablist",
					ref: tablist,
					role: "tablist",
					"aria-label": "Plugin details",
					class: "htw:my-[22px] htw:flex htw:flex-wrap htw:gap-[22px] htw:border-0 htw:border-b htw:border-solid htw:border-border",
					onKeydown: navigate
				}, [(openBlock(), createElementBlock(Fragment, null, renderList(tabs, (tab) => {
					return createBaseVNode("button", {
						id: `${prefix}-tab-${tab}`,
						key: tab,
						type: "button",
						role: "tab",
						"aria-selected": active.value === tab,
						"aria-controls": `${prefix}-panel-${tab}`,
						tabindex: active.value === tab ? 0 : -1,
						class: normalizeClass(["htw:relative htw:m-0 htw:h-[40px] htw:cursor-pointer htw:border-0 htw:bg-transparent htw:px-[2px] htw:py-0 htw:[font:inherit] htw:focus-visible:outline-2 htw:focus-visible:outline-accent", active.value === tab ? "htw:text-text" : "htw:text-muted"]),
						onClick: ($event) => active.value = tab
					}, [createBaseVNode("span", _hoisted_4$7, toDisplayString(tab), 1), active.value === tab ? (openBlock(), createElementBlock("span", _hoisted_5$6)) : createCommentVNode("", true)], 10, _hoisted_3$8);
				}), 64))], 544),
				createBaseVNode("div", _hoisted_6$4, [createBaseVNode("div", _hoisted_7$4, [(openBlock(), createElementBlock(Fragment, null, renderList(tabs, (tab) => {
					return createBaseVNode("div", {
						id: `${prefix}-panel-${tab}`,
						key: tab,
						role: "tabpanel",
						hidden: active.value !== tab,
						"aria-labelledby": `${prefix}-tab-${tab}`,
						tabindex: "0"
					}, [active.value === tab ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [tab === "Overview" ? (openBlock(), createBlock(OverviewTab_default, {
						key: 0,
						plugin: unref(detail)
					}, null, 8, ["plugin"])) : tab === "Options" ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [createVNode(OptionsTab_default, { options: unref(detail).manifest.config.options ?? [] }, null, 8, ["options"]), unref(store).installRequest.value?.kind === "options" && unref(store).installRequest.value.id === unref(detail).id ? (openBlock(), createBlock(unref(HstButton), {
						key: 0,
						color: "primary",
						class: "htw:mt-[18px]",
						onClick: _cache[0] || (_cache[0] = ($event) => unref(store).startInstall(unref(store).installRequest.value))
					}, {
						default: withCtx(() => [..._cache[2] || (_cache[2] = [createTextVNode(" Edit options ", -1)])]),
						_: 1
					})) : createCommentVNode("", true)], 64)) : tab === "Changelog" ? (openBlock(), createBlock(ChangelogTab_default, {
						key: 2,
						plugin: unref(detail)
					}, null, 8, ["plugin"])) : (openBlock(), createBlock(VersionsTab_default, {
						key: 3,
						plugin: unref(detail)
					}, null, 8, ["plugin"]))], 64)) : createCommentVNode("", true)], 8, _hoisted_8$4);
				}), 64))]), createVNode(MetaList_default, { plugin: unref(detail) }, null, 8, ["plugin"])])
			])) : (openBlock(), createBlock(WorkbenchEmptyState_default, {
				key: 4,
				icon: "plug",
				title: "Select a plugin",
				tone: "neutral"
			}))])) : createCommentVNode("", true);
		};
	}
});
var _hoisted_1$8 = { class: "htw:flex htw:flex-wrap htw:items-center htw:justify-end htw:gap-2 htw:border-0 htw:border-t htw:border-solid htw:border-border htw:px-[22px] htw:py-3.5" };
var _hoisted_2$8 = {
	key: 0,
	class: "htw:mr-auto"
};
var InstallFooter_default = /* @__PURE__ */ defineComponent({
	__name: "InstallFooter",
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("footer", _hoisted_1$8, [_ctx.$slots.leading ? (openBlock(), createElementBlock("div", _hoisted_2$8, [renderSlot(_ctx.$slots, "leading")])) : createCommentVNode("", true), renderSlot(_ctx.$slots, "default")]);
		};
	}
});
var OutputLog_default = /* @__PURE__ */ defineComponent({
	__name: "OutputLog",
	props: { output: {} },
	setup(__props) {
		const props = __props;
		const log = ref();
		let follow = true;
		/** Keep user's scroll position when reading earlier output. */
		function scroll() {
			const element = log.value;
			if (element) follow = element.scrollHeight - element.scrollTop - element.clientHeight < 24;
		}
		watch(() => props.output, async () => {
			await nextTick();
			if (follow && log.value) log.value.scrollTop = log.value.scrollHeight;
		}, {
			immediate: true,
			deep: true
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("pre", {
				ref_key: "log",
				ref: log,
				tabindex: "0",
				"aria-label": "Install output",
				class: "htw:m-0 htw:font-mono htw:leading-[1.7] htw:text-body htw:max-h-64 htw:overflow-auto htw:rounded-xl htw:bg-canvas htw:p-4 htw:text-xs",
				onScroll: scroll
			}, [createBaseVNode("code", null, toDisplayString(__props.output.join("\n")), 1)], 544);
		};
	}
});
/** Copy reviewed text, preserving selectable output when clipboard access fails. */
function useCopy() {
	const status = ref("");
	/** Report clipboard denial without discarding source text. */
	async function copy(text) {
		try {
			await navigator.clipboard.writeText(text);
			status.value = "Copied";
		} catch {
			status.value = "Could not copy. Select and copy the text.";
		}
	}
	return {
		status,
		copy
	};
}
var _hoisted_1$7 = { class: "htw:grid htw:gap-3 htw:px-[22px] htw:pt-8 htw:pb-[18px]" };
var _hoisted_2$7 = { key: 0 };
var _hoisted_3$7 = {
	key: 0,
	class: "htw:flex htw:flex-wrap htw:items-center htw:gap-3 htw:rounded-xl htw:border htw:border-solid htw:border-border htw:px-3.5 htw:py-3"
};
var _hoisted_4$6 = { class: "htw:min-w-0 htw:flex-1" };
var _hoisted_5$5 = { class: "htw:m-0 htw:font-extrabold" };
var _hoisted_6$3 = { class: "htw:m-0 htw:mt-0.5 htw:text-xs htw:text-muted" };
var _hoisted_7$3 = {
	key: 1,
	"aria-label": "Remaining changes",
	class: "htw:m-0 htw:pl-5 htw:text-xs htw:text-muted"
};
var _hoisted_8$3 = {
	key: 2,
	role: "status",
	class: "htw:text-xs htw:text-muted"
};
var FailureStep_default = /* @__PURE__ */ defineComponent({
	__name: "FailureStep",
	props: { job: {} },
	emits: [
		"retry",
		"version",
		"manual"
	],
	setup(__props) {
		const { status, copy } = useCopy();
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock(Fragment, null, [createBaseVNode("div", _hoisted_1$7, [
				createVNode(WorkbenchErrorState_default, {
					title: "Install failed",
					flush: ""
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(__props.job.failure?.message) + " ", 1), __props.job.failure?.restored ? (openBlock(), createElementBlock("span", _hoisted_2$7, "No project files were changed.")) : createCommentVNode("", true)]),
					_: 1
				}),
				createVNode(OutputLog_default, { output: __props.job.output }, null, 8, ["output"]),
				__props.job.failure?.suggestion ? (openBlock(), createElementBlock("div", _hoisted_3$7, [createBaseVNode("div", _hoisted_4$6, [createBaseVNode("p", _hoisted_5$5, " Install " + toDisplayString(__props.job.failure.suggestion.version) + " instead ", 1), createBaseVNode("p", _hoisted_6$3, toDisplayString(__props.job.failure.suggestion.reason), 1)]), createVNode(unref(HstButton), {
					"aria-label": `Install ${__props.job.failure.suggestion.version} instead`,
					onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("version", __props.job.failure.suggestion.version))
				}, {
					default: withCtx(() => [createTextVNode(" Use " + toDisplayString(__props.job.failure.suggestion.version), 1)]),
					_: 1
				}, 8, ["aria-label"])])) : createCommentVNode("", true),
				__props.job.failure?.leftovers.length ? (openBlock(), createElementBlock("ul", _hoisted_7$3, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.job.failure.leftovers, (item) => {
					return openBlock(), createElementBlock("li", { key: item }, toDisplayString(item), 1);
				}), 128))])) : createCommentVNode("", true),
				unref(status) ? (openBlock(), createElementBlock("span", _hoisted_8$3, toDisplayString(unref(status)), 1)) : createCommentVNode("", true)
			]), createVNode(InstallFooter_default, null, {
				leading: withCtx(() => [createVNode(unref(HstButton), {
					color: "flat",
					onClick: _cache[1] || (_cache[1] = ($event) => unref(copy)(__props.job.output.join("\n")))
				}, {
					default: withCtx(() => [..._cache[4] || (_cache[4] = [createTextVNode(" Copy log ", -1)])]),
					_: 1
				})]),
				default: withCtx(() => [createVNode(unref(HstButton), { onClick: _cache[2] || (_cache[2] = ($event) => _ctx.$emit("manual")) }, {
					default: withCtx(() => [..._cache[5] || (_cache[5] = [createTextVNode(" Install manually ", -1)])]),
					_: 1
				}), createVNode(unref(HstButton), {
					color: "primary",
					onClick: _cache[3] || (_cache[3] = ($event) => _ctx.$emit("retry"))
				}, {
					default: withCtx(() => [..._cache[6] || (_cache[6] = [createTextVNode(" Retry ", -1)])]),
					_: 1
				})]),
				_: 1
			})], 64);
		};
	}
});
var _hoisted_1$6 = { class: "htw:grid htw:gap-5 htw:px-[22px] htw:py-5" };
var _hoisted_2$6 = {
	key: 0,
	class: "htw:flex htw:items-center htw:gap-3 htw:rounded-xl htw:bg-chip htw:px-3.5 htw:py-3"
};
var _hoisted_3$6 = { class: "htw:grid htw:gap-0.5" };
var _hoisted_4$5 = { class: "htw:m-0 htw:text-xs htw:text-muted" };
var _hoisted_5$4 = { class: "htw:m-0 htw:grid htw:list-none htw:gap-[18px] htw:p-0" };
var _hoisted_6$2 = {
	"aria-hidden": "true",
	class: "htw:grid htw:size-6 htw:shrink-0 htw:place-items-center htw:rounded-full htw:bg-chip htw:text-xs htw:font-bold htw:text-body"
};
var _hoisted_7$2 = { class: "htw:grid htw:min-w-0 htw:flex-1 htw:gap-2" };
var _hoisted_8$2 = { class: "htw:flex htw:flex-wrap htw:items-center htw:justify-between htw:gap-2" };
var _hoisted_9$1 = { class: "htw:m-0 htw:text-[13px] htw:font-extrabold" };
var _hoisted_10 = [
	"id",
	"role",
	"aria-labelledby"
];
var _hoisted_11 = {
	key: 0,
	role: "status",
	class: "htw:mr-auto htw:text-xs htw:text-muted"
};
var ManualStep_default = /* @__PURE__ */ defineComponent({
	__name: "ManualStep",
	props: {
		plan: {},
		forced: { type: Boolean }
	},
	emits: ["done"],
	setup(__props) {
		const props = __props;
		const selected = ref(props.plan.packageManager.name);
		const prefix = `marketplace-manager-${useId()}`;
		const { status, copy } = useCopy();
		const managers = computed(() => [props.plan.packageManager.name, ...[
			"pnpm",
			"npm",
			"yarn",
			"bun"
		].filter((name) => name !== props.plan.packageManager.name)]);
		const reason = computed(() => ({
			"static": "Static build. Run these steps in your project.",
			"config-not-literal": "Config requires a manual edit.",
			"no-package-manager": "No package manager found.",
			"migration-manual": "Config migration requires a manual edit.",
			"workspace-unsupported": "Workspace requires a manual install."
		})[props.plan.manual?.reason ?? "config-not-literal"]);
		/** Choose only this manager's command, preserving server-provided config text verbatim. */
		const steps = computed(() => {
			return (props.plan.manual?.steps ?? []).filter((step) => !/^Run with (?:pnpm|npm|yarn|bun)$/.test(step.title) || step.title === `Run with ${selected.value}`);
		});
		/** Static instructions end with rebuild, replacing the development restart instruction. */
		function title(step) {
			if (/^Run with (?:pnpm|npm|yarn|bun)$/.test(step.title)) return "Install the package";
			return props.plan.manual?.reason === "static" && step.title === "Restart Histoire" ? "Rebuild with histoire build" : step.title;
		}
		/** Roving manager tabs support arrows, Home and End. */
		function navigate(event) {
			const names = managers.value;
			const index = names.indexOf(selected.value);
			const next = event.key === "ArrowRight" ? (index + 1) % names.length : event.key === "ArrowLeft" ? (index + names.length - 1) % names.length : event.key === "Home" ? 0 : event.key === "End" ? names.length - 1 : -1;
			if (next < 0) return;
			event.preventDefault();
			selected.value = names[next];
			event.currentTarget.querySelectorAll("[role=\"tab\"]")[next]?.focus();
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock(Fragment, null, [createBaseVNode("div", _hoisted_1$6, [!__props.forced ? (openBlock(), createElementBlock("div", _hoisted_2$6, [createVNode(unref(BuiltinIcon), {
				icon: "information",
				size: 18,
				class: "htw:shrink-0 htw:text-muted"
			}), createBaseVNode("div", _hoisted_3$6, [_cache[2] || (_cache[2] = createBaseVNode("p", { class: "htw:m-0 htw:font-extrabold" }, " This workbench can't edit project files ", -1)), createBaseVNode("p", _hoisted_4$5, toDisplayString(reason.value), 1)])])) : createCommentVNode("", true), createBaseVNode("ol", _hoisted_5$4, [(openBlock(true), createElementBlock(Fragment, null, renderList(steps.value, (step, index) => {
				return openBlock(), createElementBlock("li", {
					key: index,
					class: "htw:flex htw:gap-3"
				}, [createBaseVNode("span", _hoisted_6$2, toDisplayString(index + 1), 1), createBaseVNode("div", _hoisted_7$2, [createBaseVNode("div", _hoisted_8$2, [createBaseVNode("h2", _hoisted_9$1, toDisplayString(title(step)), 1), index === 0 ? (openBlock(), createElementBlock("div", {
					key: 0,
					role: "tablist",
					"aria-label": "Package manager",
					class: "htw:flex htw:flex-wrap htw:gap-0.5 htw:rounded-[9px] htw:bg-chip htw:p-[3px]",
					onKeydown: navigate
				}, [(openBlock(true), createElementBlock(Fragment, null, renderList(managers.value, (name) => {
					return openBlock(), createBlock(unref(HstButton), {
						id: `${prefix}-${name}`,
						key: name,
						role: "tab",
						color: "flat",
						"aria-selected": selected.value === name,
						"aria-controls": `${prefix}-panel`,
						tabindex: selected.value === name ? 0 : -1,
						class: normalizeClass(["htw:h-[26px] htw:rounded-[7px] htw:px-2.5 htw:text-xs", selected.value === name ? "htw:bg-surface htw:text-text htw:shadow-sm" : "htw:text-muted"]),
						onClick: ($event) => selected.value = name
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(name), 1)]),
						_: 2
					}, 1032, [
						"id",
						"aria-selected",
						"aria-controls",
						"tabindex",
						"class",
						"onClick"
					]);
				}), 128))], 32)) : createCommentVNode("", true)]), createBaseVNode("div", {
					id: index === 0 ? `${prefix}-panel` : void 0,
					role: index === 0 ? "tabpanel" : void 0,
					"aria-labelledby": index === 0 ? `${prefix}-${selected.value}` : void 0
				}, [step.code ? (openBlock(), createBlock(CommandBlock_default, {
					key: 0,
					code: step.code,
					label: index === 0 ? "Copy command" : "Copy snippet"
				}, null, 8, ["code", "label"])) : createCommentVNode("", true)], 8, _hoisted_10)])]);
			}), 128))])]), createVNode(InstallFooter_default, null, {
				default: withCtx(() => [
					unref(status) ? (openBlock(), createElementBlock("span", _hoisted_11, toDisplayString(unref(status)), 1)) : createCommentVNode("", true),
					createVNode(unref(HstButton), { onClick: _cache[0] || (_cache[0] = ($event) => unref(copy)(steps.value.map((step) => step.code ?? title(step)).join("\n\n"))) }, {
						default: withCtx(() => [..._cache[3] || (_cache[3] = [createTextVNode(" Copy all ", -1)])]),
						_: 1
					}),
					createVNode(unref(HstButton), {
						color: "primary",
						onClick: _cache[1] || (_cache[1] = ($event) => _ctx.$emit("done"))
					}, {
						default: withCtx(() => [..._cache[4] || (_cache[4] = [createTextVNode(" Done ", -1)])]),
						_: 1
					})
				]),
				_: 1
			})], 64);
		};
	}
});
var _hoisted_1$5 = { class: "htw:grid htw:gap-1.5" };
var _hoisted_2$5 = {
	key: 0,
	class: "htw:flex htw:items-center htw:justify-between htw:gap-3"
};
var _hoisted_3$5 = { class: "htw:grid htw:gap-1" };
var _hoisted_4$4 = ["id"];
var _hoisted_5$3 = ["id"];
var OptionField_default = /* @__PURE__ */ defineComponent({
	__name: "OptionField",
	props: {
		option: {},
		modelValue: { type: [
			null,
			Boolean,
			Number,
			String,
			Array,
			Object
		] }
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const id = `marketplace-option-${useId()}`;
		const descriptionId = computed(() => props.option.description ? `${id}-description` : void 0);
		/** One selector per line; empty rows never become config entries. */
		function updateList(value) {
			emit("update:modelValue", value.split("\n").map((line) => line.trim()).filter(Boolean));
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$5, [__props.option.type === "boolean" ? (openBlock(), createElementBlock("div", _hoisted_2$5, [createBaseVNode("div", _hoisted_3$5, [createBaseVNode("label", {
				for: id,
				class: "htw:font-bold"
			}, toDisplayString(__props.option.label), 1), __props.option.description ? (openBlock(), createElementBlock("p", {
				key: 0,
				id: descriptionId.value,
				class: "htw:m-0 htw:text-xs htw:text-muted"
			}, toDisplayString(__props.option.description), 9, _hoisted_4$4)) : createCommentVNode("", true)]), createVNode(unref(HstSwitch), {
				id,
				title: __props.option.label,
				layout: "inline",
				"aria-label": __props.option.label,
				"aria-describedby": descriptionId.value,
				"model-value": __props.modelValue === true,
				"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => emit("update:modelValue", $event))
			}, null, 8, [
				"title",
				"aria-label",
				"aria-describedby",
				"model-value"
			])])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
				(openBlock(), createBlock(resolveDynamicComponent(__props.option.type === "enum" && __props.option.display === "segmented" ? "span" : "label"), {
					for: __props.option.type === "enum" && __props.option.display === "segmented" ? void 0 : id,
					class: "htw:font-bold"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(__props.option.label), 1)]),
					_: 1
				}, 8, ["for"])),
				__props.option.type === "enum" && __props.option.display === "segmented" ? (openBlock(), createBlock(unref(HstButtonGroup), {
					key: 0,
					id,
					title: __props.option.label,
					layout: "inline",
					"aria-label": __props.option.label,
					options: __props.option.choices ?? [],
					"model-value": __props.modelValue,
					"aria-describedby": descriptionId.value,
					"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => emit("update:modelValue", $event))
				}, null, 8, [
					"title",
					"aria-label",
					"options",
					"model-value",
					"aria-describedby"
				])) : __props.option.type === "enum" ? (openBlock(), createBlock(unref(HstSelect), {
					key: 1,
					id,
					title: __props.option.label,
					layout: "inline",
					"aria-label": __props.option.label,
					options: __props.option.choices ?? [],
					"model-value": __props.modelValue,
					"aria-describedby": descriptionId.value,
					"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => emit("update:modelValue", $event))
				}, null, 8, [
					"title",
					"aria-label",
					"options",
					"model-value",
					"aria-describedby"
				])) : __props.option.type === "string-list" ? (openBlock(), createBlock(unref(HstTextarea), {
					key: 2,
					id,
					class: "htw:w-full",
					title: __props.option.label,
					layout: "inline",
					"aria-label": __props.option.label,
					"model-value": Array.isArray(__props.modelValue) ? __props.modelValue.join("\n") : "",
					rows: 3,
					"aria-describedby": descriptionId.value,
					"input-class": "htw:font-mono htw:text-xs",
					"onUpdate:modelValue": updateList
				}, null, 8, [
					"title",
					"aria-label",
					"model-value",
					"aria-describedby"
				])) : (openBlock(), createBlock(unref(HstText), {
					key: 3,
					id,
					class: "htw:w-full",
					title: __props.option.label,
					layout: "inline",
					"aria-label": __props.option.label,
					"model-value": typeof __props.modelValue === "string" ? __props.modelValue : "",
					"aria-describedby": descriptionId.value,
					"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => emit("update:modelValue", $event))
				}, null, 8, [
					"title",
					"aria-label",
					"model-value",
					"aria-describedby"
				])),
				__props.option.description ? (openBlock(), createElementBlock("p", {
					key: 4,
					id: descriptionId.value,
					class: "htw:m-0 htw:text-xs htw:text-muted"
				}, toDisplayString(__props.option.description), 9, _hoisted_5$3)) : createCommentVNode("", true)
			], 64))]);
		};
	}
});
var _hoisted_1$4 = { class: "htw:flex htw:flex-wrap" };
var _hoisted_2$4 = { class: "htw:flex htw:min-w-0 htw:flex-[1_1_300px] htw:flex-col htw:gap-5 htw:p-[22px]" };
var _hoisted_3$4 = { class: "htw:min-w-0 htw:flex-[1.4_1_440px] htw:bg-canvas htw:p-[22px]" };
var OptionsStep_default = /* @__PURE__ */ defineComponent({
	__name: "OptionsStep",
	props: {
		fields: {},
		values: {},
		plan: {},
		loading: { type: Boolean }
	},
	emits: [
		"change",
		"cancel",
		"continue"
	],
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock(Fragment, null, [createBaseVNode("div", _hoisted_1$4, [createBaseVNode("div", _hoisted_2$4, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.fields, (field) => {
				return openBlock(), createBlock(OptionField_default, {
					key: field.key,
					option: field,
					"model-value": __props.values[field.key],
					"onUpdate:modelValue": ($event) => _ctx.$emit("change", field.key, $event)
				}, null, 8, [
					"option",
					"model-value",
					"onUpdate:modelValue"
				]);
			}), 128)), !__props.fields.length ? (openBlock(), createBlock(WorkbenchEmptyState_default, {
				key: 0,
				icon: "settings",
				title: "No options",
				tone: "neutral"
			})) : createCommentVNode("", true)]), createBaseVNode("div", _hoisted_3$4, [__props.loading ? (openBlock(), createBlock(WorkbenchLoadingState_default, {
				key: 0,
				title: "Planning changes",
				immediate: ""
			})) : __props.plan ? (openBlock(), createBlock(ConfigDiff_default, {
				key: 1,
				files: __props.plan.files.filter((file) => !file.path.endsWith("package.json"))
			}, null, 8, ["files"])) : createCommentVNode("", true)])]), createVNode(InstallFooter_default, null, {
				default: withCtx(() => [createVNode(unref(HstButton), {
					color: "flat",
					onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("cancel"))
				}, {
					default: withCtx(() => [..._cache[2] || (_cache[2] = [createTextVNode(" Cancel ", -1)])]),
					_: 1
				}), createVNode(unref(HstButton), {
					color: "primary",
					disabled: __props.loading || !__props.plan,
					onClick: _cache[1] || (_cache[1] = ($event) => _ctx.$emit("continue"))
				}, {
					default: withCtx(() => [..._cache[3] || (_cache[3] = [createTextVNode(" Continue ", -1)])]),
					_: 1
				}, 8, ["disabled"])]),
				_: 1
			})], 64);
		};
	}
});
var _hoisted_1$3 = { class: "htw:grid htw:gap-4 htw:px-[22px] htw:py-5" };
var _hoisted_2$3 = {
	"aria-live": "polite",
	"aria-atomic": "true",
	"aria-label": "Install progress",
	class: "htw:m-0 htw:grid htw:list-none htw:gap-0.5 htw:p-0"
};
var _hoisted_3$3 = { class: "htw:grid htw:size-[18px] htw:shrink-0 htw:place-items-center htw:text-accent" };
var _hoisted_4$3 = {
	key: 3,
	"aria-hidden": "true",
	class: "htw:size-3.5 htw:rounded-full htw:border htw:border-solid htw:border-border"
};
var _hoisted_5$2 = { class: "htw:min-w-0 htw:flex-1 htw:break-words htw:font-semibold" };
var _hoisted_6$1 = { class: "htw:sr-only" };
var _hoisted_7$1 = {
	key: 0,
	class: "htw:font-mono htw:text-[11px] htw:text-muted"
};
var _hoisted_8$1 = { open: "" };
var _hoisted_9 = {
	key: 0,
	role: "status",
	class: "htw:m-0 htw:text-muted"
};
var ProgressStep_default = /* @__PURE__ */ defineComponent({
	__name: "ProgressStep",
	props: {
		job: {},
		canOpenPane: { type: Boolean },
		restarting: { type: Boolean }
	},
	emits: [
		"background",
		"restart",
		"open",
		"done"
	],
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock(Fragment, null, [createBaseVNode("div", _hoisted_1$3, [
				createBaseVNode("ol", _hoisted_2$3, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.job.steps, (step) => {
					return openBlock(), createElementBlock("li", {
						key: step.id,
						class: normalizeClass(["htw:flex htw:items-center htw:gap-3 htw:py-[9px]", step.state === "pending" ? "htw:text-muted" : "htw:text-text"])
					}, [
						createBaseVNode("span", _hoisted_3$3, [step.state === "running" && !__props.job.awaiting ? (openBlock(), createBlock(unref(HstPulsatingDisc), {
							key: 0,
							size: 16
						})) : step.state === "done" ? (openBlock(), createBlock(unref(BuiltinIcon), {
							key: 1,
							icon: "checkmark-filled",
							size: 18
						})) : step.state === "failed" ? (openBlock(), createBlock(unref(BuiltinIcon), {
							key: 2,
							icon: "error-filled",
							size: 18,
							class: "htw:text-danger-text"
						})) : (openBlock(), createElementBlock("span", _hoisted_4$3))]),
						createBaseVNode("span", _hoisted_5$2, toDisplayString(unref(jobProgressLabel)(__props.job, step.id)), 1),
						createBaseVNode("span", _hoisted_6$1, toDisplayString(step.state), 1),
						step.ms !== void 0 ? (openBlock(), createElementBlock("span", _hoisted_7$1, toDisplayString(step.ms) + " ms", 1)) : createCommentVNode("", true)
					], 2);
				}), 128))]),
				createBaseVNode("details", _hoisted_8$1, [_cache[4] || (_cache[4] = createBaseVNode("summary", { class: "htw:mb-2 htw:cursor-pointer htw:font-bold htw:text-body" }, " Output ", -1)), createVNode(OutputLog_default, { output: __props.job.output }, null, 8, ["output"])]),
				__props.job.awaiting === "restart" ? (openBlock(), createElementBlock("p", _hoisted_9, " Restart the dev server to finish ")) : createCommentVNode("", true)
			]), createVNode(InstallFooter_default, null, {
				default: withCtx(() => [
					__props.job.awaiting === "continue" ? (openBlock(), createBlock(unref(HstButton), {
						key: 0,
						color: "primary",
						disabled: __props.restarting,
						onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("restart"))
					}, {
						default: withCtx(() => [..._cache[5] || (_cache[5] = [createTextVNode(" Restart now ", -1)])]),
						_: 1
					}, 8, ["disabled"])) : createCommentVNode("", true),
					__props.job.status === "running" ? (openBlock(), createBlock(unref(HstButton), {
						key: 1,
						color: "flat",
						onClick: _cache[1] || (_cache[1] = ($event) => _ctx.$emit("background"))
					}, {
						default: withCtx(() => [..._cache[6] || (_cache[6] = [createTextVNode(" Run in background ", -1)])]),
						_: 1
					})) : createCommentVNode("", true),
					createVNode(unref(HstButton), {
						color: "primary",
						disabled: !__props.canOpenPane,
						onClick: _cache[2] || (_cache[2] = ($event) => _ctx.$emit("open"))
					}, {
						default: withCtx(() => [..._cache[7] || (_cache[7] = [createTextVNode(" Open pane ", -1)])]),
						_: 1
					}, 8, ["disabled"]),
					__props.job.status !== "running" ? (openBlock(), createBlock(unref(HstButton), {
						key: 2,
						color: "flat",
						onClick: _cache[3] || (_cache[3] = ($event) => _ctx.$emit("done"))
					}, {
						default: withCtx(() => [..._cache[8] || (_cache[8] = [createTextVNode(" Done ", -1)])]),
						_: 1
					})) : createCommentVNode("", true)
				]),
				_: 1
			})], 64);
		};
	}
});
var _hoisted_1$2 = { class: "htw:grid htw:gap-[18px] htw:px-[22px] htw:py-5" };
var _hoisted_2$2 = { class: "htw:grid htw:gap-0.5" };
var _hoisted_3$2 = { class: "htw:font-extrabold" };
var _hoisted_4$2 = { class: "htw:text-xs" };
var _hoisted_5$1 = {
	key: 0,
	class: "htw:grid htw:gap-2",
	"aria-label": "Command"
};
var _hoisted_6 = {
	class: "htw:grid htw:gap-2",
	"aria-label": "Files"
};
var _hoisted_7 = { class: "htw:grid htw:gap-2.5" };
var _hoisted_8 = { class: "htw:font-sans htw:font-semibold" };
var ReviewStep_default = /* @__PURE__ */ defineComponent({
	__name: "ReviewStep",
	props: {
		plan: {},
		plugin: {},
		restart: { type: Boolean },
		pane: {},
		openPane: { type: Boolean },
		starting: { type: Boolean }
	},
	emits: [
		"restart",
		"open",
		"back",
		"cancel",
		"install",
		"manual"
	],
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock(Fragment, null, [createBaseVNode("div", _hoisted_1$2, [
				createBaseVNode("div", { class: normalizeClass(["htw:flex htw:items-center htw:gap-3 htw:rounded-xl htw:px-3.5 htw:py-3", __props.plugin.official ? "htw:bg-accent-soft htw:text-accent-text" : "htw:bg-chip htw:text-body"]) }, [createVNode(unref(BuiltinIcon), {
					icon: "checkmark-filled",
					size: 20,
					class: "htw:shrink-0"
				}), createBaseVNode("div", _hoisted_2$2, [createBaseVNode("span", _hoisted_3$2, toDisplayString(__props.plugin.official ? "Official plugin" : __props.plugin.displayName), 1), createBaseVNode("span", _hoisted_4$2, [createTextVNode("Published by " + toDisplayString(__props.plugin.publisher), 1), __props.plugin.provenance ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createTextVNode(" · Published with npm provenance")], 64)) : createCommentVNode("", true)])])], 2),
				__props.plan.command ? (openBlock(), createElementBlock("section", _hoisted_5$1, [_cache[6] || (_cache[6] = createBaseVNode("h2", { class: "htw:m-0 htw:text-[11px] htw:font-bold htw:tracking-wide htw:text-muted htw:uppercase" }, " Command ", -1)), createVNode(CommandBlock_default, {
					code: __props.plan.command.display,
					label: "Copy command"
				}, null, 8, ["code"])])) : createCommentVNode("", true),
				createBaseVNode("section", _hoisted_6, [_cache[7] || (_cache[7] = createBaseVNode("h2", { class: "htw:m-0 htw:text-[11px] htw:font-bold htw:tracking-wide htw:text-muted htw:uppercase" }, " Files ", -1)), createVNode(ConfigDiff_default, {
					files: __props.plan.files,
					collapsible: ""
				}, null, 8, ["files"])]),
				(openBlock(true), createElementBlock(Fragment, null, renderList(__props.plan.warnings, (warning) => {
					return openBlock(), createElementBlock("p", {
						key: warning,
						role: "note",
						class: "htw:m-0 htw:rounded-lg htw:bg-warn/10 htw:p-3 htw:text-body"
					}, toDisplayString(warning), 1);
				}), 128)),
				createBaseVNode("div", _hoisted_7, [createVNode(unref(HstCheckbox), {
					class: "htw:m-0 htw:flex-row-reverse htw:p-0",
					title: "Restart dev server when done",
					"model-value": __props.restart,
					disabled: __props.starting,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => _ctx.$emit("restart", $event === true))
				}, {
					default: withCtx(() => [..._cache[8] || (_cache[8] = [createBaseVNode("span", { class: "htw:font-sans htw:font-semibold" }, "Restart dev server when done", -1)])]),
					_: 1
				}, 8, ["model-value", "disabled"]), __props.pane ? (openBlock(), createBlock(unref(HstCheckbox), {
					key: 0,
					class: "htw:m-0 htw:flex-row-reverse htw:p-0",
					title: `Open ${__props.pane} after install`,
					"model-value": __props.openPane,
					disabled: __props.starting,
					"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => _ctx.$emit("open", $event === true))
				}, {
					default: withCtx(() => [createBaseVNode("span", _hoisted_8, "Open " + toDisplayString(__props.pane) + " after install", 1)]),
					_: 1
				}, 8, [
					"title",
					"model-value",
					"disabled"
				])) : createCommentVNode("", true)])
			]), createVNode(InstallFooter_default, null, {
				leading: withCtx(() => [createVNode(unref(HstButton), {
					color: "flat",
					disabled: __props.starting,
					onClick: _cache[2] || (_cache[2] = ($event) => _ctx.$emit("manual"))
				}, {
					default: withCtx(() => [..._cache[9] || (_cache[9] = [createTextVNode(" Copy commands instead ", -1)])]),
					_: 1
				}, 8, ["disabled"])]),
				default: withCtx(() => [
					createVNode(unref(HstButton), {
						color: "flat",
						disabled: __props.starting,
						onClick: _cache[3] || (_cache[3] = ($event) => _ctx.$emit("cancel"))
					}, {
						default: withCtx(() => [..._cache[10] || (_cache[10] = [createTextVNode(" Cancel ", -1)])]),
						_: 1
					}, 8, ["disabled"]),
					createVNode(unref(HstButton), {
						disabled: __props.starting,
						onClick: _cache[4] || (_cache[4] = ($event) => _ctx.$emit("back"))
					}, {
						default: withCtx(() => [..._cache[11] || (_cache[11] = [createTextVNode(" Back ", -1)])]),
						_: 1
					}, 8, ["disabled"]),
					createVNode(unref(HstButton), {
						color: "primary",
						disabled: __props.starting,
						onClick: _cache[5] || (_cache[5] = ($event) => _ctx.$emit("install"))
					}, {
						default: withCtx(() => [..._cache[12] || (_cache[12] = [createTextVNode(" Install ", -1)])]),
						_: 1
					}, 8, ["disabled"])
				]),
				_: 1
			})], 64);
		};
	}
});
/** Add copyable manager alternatives while retaining reviewed commands and config bytes. */
async function manualInstructions(request, detail, reviewed) {
	const commands = executablePackageManagers.flatMap((name) => {
		const command = packageCommand({
			name,
			workspaceRoot: false
		}, {
			...request,
			version: request.version ?? detail.latest
		});
		if (!command) return [];
		return [{
			title: `Run with ${name}`,
			code: name === reviewed.packageManager.name && reviewed.command ? reviewed.command.display : command.display
		}];
	});
	const codes = new Set(commands.map((command) => command.code));
	const original = reviewed.manual?.steps;
	if (original && commands.length && commands.every((command) => original.some((step) => step.code === command.code))) return reviewed;
	const steps = (original ?? manualConfigSteps(request, detail)).filter((step) => !codes.has(step.code ?? "") && !["Install package", "Remove package"].includes(step.title));
	return {
		...reviewed,
		manual: {
			reason: reviewed.manual?.reason ?? "config-not-literal",
			steps: [...commands, ...steps]
		}
	};
}
/** One visible wizard visit owns reads; project jobs remain owned by the server. */
function useInstallWizard() {
	const store = useMarketplaceStore();
	const detail = shallowRef();
	const values = ref({});
	const intent = shallowRef();
	const step = ref(0);
	const error = ref();
	const notice = ref();
	const starting = ref(false);
	const restarting = store.restarting;
	const openAfter = ref(false);
	const manual = shallowRef();
	const forcedManual = ref(false);
	const activeJob = shallowRef();
	const fields = computed(() => (detail.value?.manifest.config.options ?? []).filter((field) => Object.entries(field.when ?? {}).every(([key, value]) => JSON.stringify(values.value[key]) === JSON.stringify(value))));
	const request = computed(() => {
		if (!intent.value || !detail.value) return void 0;
		const options = Object.fromEntries(fields.value.filter((field) => values.value[field.key] !== void 0).map((field) => [field.key, values.value[field.key]]));
		return {
			...intent.value,
			options: JSON.parse(JSON.stringify(options))
		};
	});
	const { plan, loading, error: planError, replan } = useInstallPlan(request);
	let disposed = false;
	let detailController;
	let jobController;
	let manualRevision = 0;
	let ignoredJob;
	const offClose = store.onClose(() => {
		manualRevision++;
		detailController?.abort();
		jobController?.abort();
	});
	/** Load declarative fields for the current install request, retaining defaults as literals. */
	async function load() {
		detailController?.abort();
		const change = store.installRequest.value;
		if (!change) return;
		const current = detailController = new AbortController();
		detail.value = void 0;
		error.value = void 0;
		try {
			const options = {
				signal: current.signal,
				version: change.version
			};
			let result = await store.client.detail(change.id, change.prefs, options);
			if (!change.version && change.kind === "install" && result.installVersion) result = await store.client.detail(change.id, change.prefs, {
				...options,
				version: result.installVersion
			});
			if (current.signal.aborted) return;
			values.value = Object.fromEntries((result.manifest.config.options ?? []).filter((field) => field.default !== void 0).map((field) => [field.key, structuredClone(field.default)]));
			Object.assign(values.value, change.options);
			const version = change.version ?? (change.kind === "install" ? result.latest : void 0);
			intent.value = {
				...change,
				...version ? { version } : {},
				prefs: { ...change.prefs }
			};
			detail.value = result;
		} catch (cause) {
			if (!current.signal.aborted) error.value = cause instanceof Error ? cause.message : "Could not load options";
		}
	}
	watch(store.installRequest, load, { immediate: true });
	/** Build manual commands through existing static planner, preserving reviewed manager command. */
	async function showManual(source = plan.value) {
		if (!source || !request.value || !detail.value) return;
		const revision = ++manualRevision;
		try {
			const result = await manualInstructions(request.value, detail.value, source);
			if (!disposed && revision === manualRevision) manual.value = result;
		} catch (cause) {
			if (!disposed) error.value = cause instanceof Error ? cause.message : "Could not load manual steps";
		}
	}
	watch(request, () => {
		manualRevision++;
		if (!store.manualPlan.value) manual.value = void 0;
	}, { flush: "sync" });
	watch(plan, (value) => {
		if (value?.manual) showManual(value);
	});
	watch(store.manualPlan, (value) => {
		if (value) manual.value = value;
	}, { immediate: true });
	/** Explicit restart follows amended protocol; no browser code writes project files. */
	async function restart() {
		await store.restartJob(activeJob.value);
	}
	watch(store.job, (job) => {
		if (!job || job.jobId === ignoredJob) return;
		const change = store.installRequest.value;
		if (job.id === change?.id && job.kind === change.kind && (!change.version || job.version === change.version) || job.status === "running" && job.id === change?.id || job.jobId === activeJob.value?.jobId) activeJob.value = job;
	}, { immediate: true });
	/** Admit only a settled, reviewed plan; recover stale hashes and another owner's busy job. */
	async function install() {
		if (!plan.value || loading.value || starting.value || plan.value.manual) return;
		const reviewed = plan.value;
		const current = jobController = new AbortController();
		starting.value = true;
		error.value = void 0;
		try {
			const job = await store.startJob(reviewed.planId, reviewed.hash, request.value, openAfter.value ? detail.value?.adds.find((add) => add.kind === "rail-pane")?.contribution : void 0);
			if (!current.signal.aborted) activeJob.value = job;
		} catch (cause) {
			if (current.signal.aborted) return;
			const code = cause && typeof cause === "object" && "code" in cause ? cause.code : void 0;
			if (code === "stale") {
				step.value = 1;
				notice.value = "Review updated changes";
				await replan();
			} else if (code === "busy") {
				const job = await store.client.currentJob({ signal: current.signal }).catch((failure) => {
					if (!current.signal.aborted) error.value = failure instanceof Error ? failure.message : "Could not load running job";
					return null;
				});
				if (!current.signal.aborted && job) activeJob.value = job;
			} else error.value = cause instanceof Error ? cause.message : "Could not start install";
		} finally {
			if (!disposed) starting.value = false;
		}
	}
	/** Failures always get a fresh plan and review; alternatives never start automatically. */
	async function retry(version) {
		ignoredJob = activeJob.value?.jobId;
		activeJob.value = void 0;
		manual.value = void 0;
		forcedManual.value = false;
		step.value = 1;
		error.value = void 0;
		if (version && intent.value) intent.value = {
			...intent.value,
			version
		};
		await replan();
	}
	/** Keep the policy in the request so a checkbox edit cannot reuse its old hash. */
	function setRestart(value) {
		if (intent.value) intent.value = {
			...intent.value,
			prefs: {
				...intent.value.prefs,
				afterInstall: value ? "restart" : "ask"
			}
		};
	}
	/** Manual fallback does not admit a job. */
	function copyCommands() {
		forcedManual.value = true;
		showManual();
	}
	onScopeDispose(() => {
		offClose();
		disposed = true;
		manualRevision++;
		detailController?.abort();
		jobController?.abort();
	});
	return {
		store,
		detail,
		values,
		fields,
		intent,
		plan,
		loading,
		step,
		error: computed(() => error.value ?? store.restartError.value),
		planError,
		notice,
		starting,
		restarting,
		openAfter,
		manual,
		forcedManual,
		activeJob,
		load,
		replan,
		install,
		retry,
		restart,
		setRestart,
		copyCommands
	};
}
var _hoisted_1$1 = { "aria-label": "Install steps" };
var _hoisted_2$1 = { class: "htw:m-0 htw:flex htw:list-none htw:flex-wrap htw:gap-3.5 htw:p-0" };
var _hoisted_3$1 = ["aria-current"];
var _hoisted_4$1 = { key: 1 };
var WizardSteps_default = /* @__PURE__ */ defineComponent({
	__name: "WizardSteps",
	props: {
		active: {},
		locked: { type: Boolean }
	},
	emits: ["select"],
	setup(__props) {
		/** Fixed workflow order. */
		const labels = [
			"Options",
			"Review",
			"Install"
		];
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("nav", _hoisted_1$1, [createBaseVNode("ol", _hoisted_2$1, [(openBlock(), createElementBlock(Fragment, null, renderList(labels, (label, index) => {
				return createBaseVNode("li", {
					key: label,
					"aria-current": __props.active === index ? "step" : void 0,
					class: normalizeClass(["htw:flex htw:items-center htw:gap-1.5 htw:text-xs htw:font-semibold", index === __props.active ? "htw:text-text" : "htw:text-muted"])
				}, [createBaseVNode("span", {
					"aria-hidden": "true",
					class: normalizeClass(["htw:grid htw:size-5 htw:shrink-0 htw:place-items-center htw:rounded-full htw:text-[11px]", index === __props.active ? "htw:bg-accent htw:text-surface" : index < __props.active ? "htw:bg-accent-soft htw:text-accent-text" : "htw:bg-chip"])
				}, toDisplayString(index < __props.active ? "✓" : index + 1), 3), index < __props.active && !__props.locked ? (openBlock(), createBlock(unref(HstButton), {
					key: 0,
					color: "flat",
					class: "htw:h-auto htw:p-0 htw:text-xs",
					onClick: ($event) => _ctx.$emit("select", index)
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(label), 1)]),
					_: 2
				}, 1032, ["onClick"])) : (openBlock(), createElementBlock("span", _hoisted_4$1, toDisplayString(label), 1))], 10, _hoisted_3$1);
			}), 64))])]);
		};
	}
});
var _hoisted_1 = {
	"aria-label": "Install plugin",
	class: "htw:min-h-0 htw:min-w-0 htw:flex-1 htw:overflow-auto htw:bg-canvas htw:px-6 htw:py-6 htw:md:px-8"
};
var _hoisted_2 = {
	"aria-label": "Install breadcrumb",
	class: "htw:flex htw:flex-wrap htw:items-center htw:gap-1.5 htw:text-[13px] htw:font-semibold htw:text-muted"
};
var _hoisted_3 = ["aria-labelledby", "aria-label"];
var _hoisted_4 = {
	key: 0,
	class: "htw:flex htw:flex-wrap htw:items-center htw:gap-3.5 htw:border-0 htw:border-b htw:border-solid htw:border-border htw:px-[22px] htw:py-[18px]"
};
var _hoisted_5 = {
	key: 1,
	role: "status",
	class: "htw:mx-[22px] htw:my-3 htw:rounded-lg htw:bg-accent-soft htw:p-3 htw:text-accent-text"
};
var MarketplaceInstall_default = /* @__PURE__ */ defineComponent({
	__name: "MarketplaceInstall",
	setup(__props) {
		const { store, detail, values, fields, intent, plan, loading, step, error, planError, notice, starting, restarting, openAfter, manual, forcedManual, activeJob, load, replan, install, retry, restart, setRestart, copyCommands } = useInstallWizard();
		const titleId = `marketplace-install-${useId()}`;
		/** A busy job can belong to a different package than requested detail. */
		const pluginName = computed(() => activeJob.value && activeJob.value.id !== detail.value?.id ? activeJob.value.id : detail.value?.displayName ?? store.selectedId.value ?? "plugin");
		/** Manual recovery uses normal card even when retained job failed. */
		const failed = computed(() => !manual.value && activeJob.value?.status === "failed");
		const title = computed(() => {
			if (manual.value) return `Install ${pluginName.value} manually`;
			if (activeJob.value) {
				const status = activeJob.value.status;
				return `${status === "succeeded" ? "Installed" : status === "cancelled" ? "Install cancelled" : "Installing"} ${pluginName.value}`;
			}
			return step.value === 1 ? "Review project changes" : `Install ${pluginName.value}`;
		});
		/** Return to selected plugin without starting or cancelling server work. */
		function cancel() {
			const id = store.selectedId.value;
			store.back();
			if (id && (store.view.value !== "detail" || store.selectedId.value !== id)) store.showPlugin(id);
		}
		const panes = useContributionLookup("shell.pane");
		const paneLabel = computed(() => detail.value?.adds.find((add) => add.kind === "rail-pane")?.text);
		const pluginId = ref();
		/** Keep reviewed manifest destination when one plugin registers several panes. */
		const pane = computed(() => {
			const destination = store.postInstall.value?.jobId === activeJob.value?.jobId ? store.postInstall.value?.openPane : void 0;
			return panes.list().find((item) => item.pluginId === pluginId.value && (!destination || item.id === `${pluginId.value}:${destination}`));
		});
		const loaded = computed(() => activeJob.value?.status === "succeeded" && activeJob.value.steps.some((item) => item.id === "load" && item.state === "done"));
		let disposed = false;
		watch([loaded, () => activeJob.value?.id], async ([ready, id]) => {
			pluginId.value = void 0;
			if (!ready || !id) return;
			try {
				const resolved = await workbenchPluginId(id);
				if (!disposed && activeJob.value?.id === id && loaded.value) pluginId.value = resolved;
			} catch {}
		}, { immediate: true });
		onScopeDispose(() => {
			disposed = true;
		});
		const canOpenPane = computed(() => loaded.value && !!pane.value);
		/** Open only a registered contribution after the server load check succeeds. */
		function openPane() {
			if (!canOpenPane.value || !pane.value || !panes.workbench) return;
			panes.workbench.context.navigation.openPane(pane.value.id);
			if (activeJob.value) store.acknowledgePostInstall(activeJob.value.jobId);
			store.close();
		}
		watch(canOpenPane, (available) => {
			if (available && store.postInstall.value?.jobId === activeJob.value?.jobId && store.postInstall.value?.openPane) openPane();
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("section", _hoisted_1, [createBaseVNode("div", { class: normalizeClass(["htw:mx-auto htw:flex htw:w-full htw:flex-col htw:gap-3.5", failed.value ? "htw:max-w-[600px]" : "htw:max-w-[920px]"]) }, [createBaseVNode("nav", _hoisted_2, [
				createVNode(unref(HstButton), {
					color: "flat",
					class: "htw:h-auto htw:p-0",
					onClick: _cache[0] || (_cache[0] = ($event) => unref(store).setView("all"))
				}, {
					default: withCtx(() => [..._cache[9] || (_cache[9] = [createTextVNode(" All plugins ", -1)])]),
					_: 1
				}),
				_cache[10] || (_cache[10] = createBaseVNode("span", { "aria-hidden": "true" }, "/", -1)),
				createVNode(unref(HstButton), {
					color: "flat",
					class: "htw:h-auto htw:p-0",
					onClick: cancel
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(pluginName.value), 1)]),
					_: 1
				}),
				_cache[11] || (_cache[11] = createBaseVNode("span", { "aria-hidden": "true" }, "/", -1)),
				_cache[12] || (_cache[12] = createBaseVNode("span", {
					"aria-current": "page",
					class: "htw:text-text"
				}, "Install", -1))
			]), createBaseVNode("section", {
				"aria-labelledby": failed.value ? void 0 : titleId,
				"aria-label": failed.value ? `Install ${pluginName.value}` : void 0,
				class: "htw:flex htw:flex-col htw:overflow-hidden htw:rounded-2xl htw:border htw:border-solid htw:border-border htw:bg-surface htw:text-[13px] htw:text-text"
			}, [
				!failed.value ? (openBlock(), createElementBlock("header", _hoisted_4, [createBaseVNode("h1", {
					id: titleId,
					class: "htw:m-0 htw:flex-1 htw:text-[17px] htw:font-extrabold"
				}, toDisplayString(title.value), 1), !unref(manual) ? (openBlock(), createBlock(WizardSteps_default, {
					key: 0,
					active: unref(activeJob) ? 2 : unref(step),
					locked: !!unref(activeJob) || unref(starting),
					onSelect: _cache[1] || (_cache[1] = ($event) => step.value = $event)
				}, null, 8, ["active", "locked"])) : createCommentVNode("", true)])) : createCommentVNode("", true),
				unref(notice) ? (openBlock(), createElementBlock("p", _hoisted_5, toDisplayString(unref(notice)), 1)) : createCommentVNode("", true),
				unref(error) || unref(planError) ? (openBlock(), createBlock(WorkbenchErrorState_default, {
					key: 2,
					title: "Couldn't prepare install",
					class: "htw:p-[22px]",
					flush: ""
				}, {
					actions: withCtx(() => [createVNode(unref(HstButton), {
						color: "flat",
						onClick: _cache[2] || (_cache[2] = ($event) => unref(detail) ? unref(replan)() : unref(load)())
					}, {
						default: withCtx(() => [..._cache[13] || (_cache[13] = [createTextVNode(" Retry ", -1)])]),
						_: 1
					})]),
					default: withCtx(() => [createTextVNode(toDisplayString(unref(error) ?? unref(planError)) + " ", 1)]),
					_: 1
				})) : createCommentVNode("", true),
				unref(manual) ? (openBlock(), createBlock(ManualStep_default, {
					key: 3,
					plan: unref(manual),
					forced: unref(forcedManual),
					onDone: unref(store).close
				}, null, 8, [
					"plan",
					"forced",
					"onDone"
				])) : unref(activeJob)?.status === "failed" ? (openBlock(), createBlock(FailureStep_default, {
					key: 4,
					job: unref(activeJob),
					onRetry: _cache[3] || (_cache[3] = ($event) => unref(retry)()),
					onVersion: unref(retry),
					onManual: unref(copyCommands)
				}, null, 8, [
					"job",
					"onVersion",
					"onManual"
				])) : unref(activeJob) ? (openBlock(), createBlock(ProgressStep_default, {
					key: 5,
					job: unref(activeJob),
					"can-open-pane": canOpenPane.value,
					restarting: unref(restarting),
					onBackground: _cache[4] || (_cache[4] = ($event) => unref(store).setView("all")),
					onRestart: unref(restart),
					onOpen: openPane,
					onDone: unref(store).close
				}, null, 8, [
					"job",
					"can-open-pane",
					"restarting",
					"onRestart",
					"onDone"
				])) : !unref(store).installRequest.value ? (openBlock(), createBlock(WorkbenchEmptyState_default, {
					key: 6,
					icon: "plug",
					title: "Select a plugin",
					tone: "neutral"
				})) : !unref(detail) ? (openBlock(), createElementBlock(Fragment, { key: 7 }, [!unref(error) ? (openBlock(), createBlock(WorkbenchLoadingState_default, {
					key: 0,
					title: "Loading options",
					immediate: ""
				})) : createCommentVNode("", true)], 64)) : unref(step) === 1 && unref(plan) && !unref(loading) ? (openBlock(), createBlock(ReviewStep_default, {
					key: 8,
					plan: unref(plan),
					plugin: unref(detail),
					restart: unref(intent)?.prefs.afterInstall === "restart",
					pane: paneLabel.value,
					"open-pane": unref(openAfter),
					starting: unref(starting),
					onRestart: unref(setRestart),
					onOpen: _cache[5] || (_cache[5] = ($event) => openAfter.value = $event),
					onInstall: unref(install),
					onManual: unref(copyCommands),
					onBack: _cache[6] || (_cache[6] = ($event) => step.value = 0),
					onCancel: cancel
				}, null, 8, [
					"plan",
					"plugin",
					"restart",
					"pane",
					"open-pane",
					"starting",
					"onRestart",
					"onInstall",
					"onManual"
				])) : unref(step) === 1 ? (openBlock(), createBlock(WorkbenchLoadingState_default, {
					key: 9,
					title: "Planning changes",
					immediate: ""
				})) : unref(intent) ? (openBlock(), createBlock(OptionsStep_default, {
					key: 10,
					fields: unref(fields),
					values: unref(values),
					plan: unref(plan),
					loading: unref(loading),
					onChange: _cache[7] || (_cache[7] = (key, value) => unref(values)[key] = value),
					onContinue: _cache[8] || (_cache[8] = ($event) => step.value = 1),
					onCancel: cancel
				}, null, 8, [
					"fields",
					"values",
					"plan",
					"loading"
				])) : (openBlock(), createBlock(WorkbenchEmptyState_default, {
					key: 11,
					icon: "plug",
					title: "Select a plugin",
					tone: "neutral"
				}))
			], 8, _hoisted_3)], 2)]);
		};
	}
});
var MarketplaceView_default = /* @__PURE__ */ defineComponent({
	__name: "MarketplaceView",
	setup(__props) {
		const store = useMarketplaceStore();
		return (_ctx, _cache) => {
			return unref(store).view.value === "discover" ? (openBlock(), createBlock(MarketplaceDiscover_default, { key: 0 })) : unref(store).view.value === "all" ? (openBlock(), createBlock(MarketplaceAll_default, { key: 1 })) : unref(store).view.value === "detail" ? (openBlock(), createBlock(MarketplaceDetail_default, { key: 2 })) : (openBlock(), createBlock(MarketplaceInstall_default, { key: 3 }));
		};
	}
});
//#endregion
export { MarketplaceView_default as default };
