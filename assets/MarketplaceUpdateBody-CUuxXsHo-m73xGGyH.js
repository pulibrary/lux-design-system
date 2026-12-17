import { c as HstPulsatingDisc, i as HstCheckbox, n as HstButton, t as BuiltinIcon } from "./controls-DpdwHd4q-B-vQPCyU.js";
import { withCtx, createTextVNode, onScopeDispose, defineComponent, watch, Fragment, openBlock, ref, renderList, computed, createElementBlock, normalizeClass, createCommentVNode, unref, createBlock, shallowRef, toDisplayString, createElementVNode as createBaseVNode, createVNode } from "./b-vue--8DWN1iH.js";
import { t as WorkbenchErrorState_default } from "./WorkbenchErrorState-CItnmi-S-C8RUDL9y.js";
import { t as WorkbenchLoadingState_default } from "./WorkbenchLoadingState-CWP4B4oj-C_v5DSPq.js";
import { a as useMarketplaceStore, n as jobProgressLabel } from "./marketplace-BG93qZqL-BX4SngDv.js";
import { n as PluginTile_default } from "./PluginTile-CfplGy7m-C9652tvQ.js";
import { i as useInstallPlan, n as ConfigDiff_default, r as ReleaseNotes_default, t as CommandBlock_default } from "./use-install-plan-DFGm0eRc-BOubfgSh.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/MarketplaceUpdateBody-CUuxXsHo.js
/** Dialog reads belong to its visit; admitted jobs and restart policy belong to the store. */
function useUpdateDialog() {
	const store = useMarketplaceStore();
	const detail = shallowRef();
	const apply = ref(true);
	const loading = ref(false);
	const error = ref();
	const starting = ref(false);
	const active = shallowRef();
	let controller;
	let admitted;
	let disposed = false;
	let revision = 0;
	const hasMigrations = computed(() => Boolean(detail.value?.manifest.migrations?.length));
	const request = computed(() => detail.value && store.updateTarget.value && !active.value ? {
		kind: "update",
		id: detail.value.id,
		version: detail.value.installed?.update ?? detail.value.latest,
		migrate: hasMigrations.value && apply.value,
		prefs: JSON.parse(JSON.stringify(store.prefs.value))
	} : void 0);
	const review = useInstallPlan(request);
	const busy = computed(() => starting.value || active.value?.status === "running");
	const progress = computed(() => jobProgressLabel(active.value));
	/** Retire metadata and review authority synchronously before another visit can start. */
	async function load() {
		const currentRevision = ++revision;
		controller?.abort();
		detail.value = void 0;
		active.value = void 0;
		admitted = void 0;
		error.value = void 0;
		starting.value = false;
		const id = store.updateTarget.value;
		loading.value = Boolean(id);
		if (!id) return;
		const current = controller = new AbortController();
		try {
			const value = await store.client.updateDetail(id, store.prefs.value, { signal: current.signal });
			if (current.signal.aborted || revision !== currentRevision) return;
			apply.value = true;
			detail.value = value;
		} catch (cause) {
			if (!current.signal.aborted) error.value = cause instanceof Error ? cause.message : "Could not load update";
		} finally {
			if (revision === currentRevision) loading.value = false;
		}
	}
	watch([store.updateTarget, () => store.prefs.value.community], () => {
		load();
	}, {
		immediate: true,
		flush: "sync"
	});
	/** Close only this dialog; never cancel an admitted server job. */
	function dismiss() {
		store.updateTarget.value = void 0;
	}
	/** Terminal failure reuses the install wizard's retained receipt and recovery surface. */
	function observe(job) {
		active.value = job;
		if (job.status === "failed" && admitted) {
			const request = admitted;
			dismiss();
			store.startInstall(request);
		} else if (job.status === "succeeded" && job.steps.some((step) => step.id === "load" && step.state === "done")) dismiss();
	}
	watch(store.job, (job) => {
		if (job && job.jobId === active.value?.jobId) observe(job);
	});
	/** Persist target dismissal through existing settings storage and shared update cache. */
	function skip() {
		if (!request.value || busy.value) return;
		store.prefs.value.skippedVersions[request.value.id] = request.value.version;
		dismiss();
	}
	/** Admit only the current reviewed capability; late admission cannot close a newer visit. */
	async function update() {
		const plan = review.plan.value;
		const change = request.value;
		if (!plan || !change || busy.value || store.job.value?.status === "running") return;
		if (plan.manual) {
			dismiss();
			store.startInstall(change, plan);
			return;
		}
		const current = revision;
		admitted = JSON.parse(JSON.stringify(change));
		starting.value = true;
		error.value = void 0;
		try {
			const job = await store.startJob(plan.planId, plan.hash, admitted);
			if (!disposed && revision === current) observe(job);
		} catch (cause) {
			if (disposed || revision !== current) return;
			error.value = cause instanceof Error ? cause.message : "Could not start update";
			await review.replan();
		} finally {
			if (revision === current) starting.value = false;
		}
	}
	onScopeDispose(() => {
		disposed = true;
		revision++;
		controller?.abort();
	});
	return {
		store,
		detail,
		apply,
		hasMigrations,
		loading,
		error,
		starting,
		active,
		busy,
		progress,
		review,
		load,
		dismiss,
		skip,
		update
	};
}
var _hoisted_1 = { class: "htw:flex htw:items-center htw:gap-3 htw:border-0 htw:border-b htw:border-solid htw:border-border htw:px-[22px] htw:py-[18px]" };
var _hoisted_2 = { class: "htw:min-w-0 htw:flex-1" };
var _hoisted_3 = ["id"];
var _hoisted_4 = {
	key: 0,
	class: "htw:m-0 htw:font-mono htw:text-[12px] htw:text-muted"
};
var _hoisted_5 = { class: "htw:flex htw:flex-col htw:gap-[18px] htw:px-[22px] htw:py-[18px]" };
var _hoisted_6 = {
	"aria-live": "polite",
	class: "htw:m-0 htw:flex htw:items-center htw:gap-2"
};
var _hoisted_7 = {
	key: 1,
	role: "status",
	class: "htw:m-0 htw:rounded-lg htw:bg-accent-soft htw:p-3 htw:text-text"
};
var _hoisted_8 = {
	key: 0,
	role: "alert",
	class: "htw:m-0 htw:text-danger-text"
};
var _hoisted_9 = { class: "htw:flex htw:flex-wrap htw:items-center htw:justify-end htw:gap-2 htw:border-0 htw:border-t htw:border-solid htw:border-border htw:px-[22px] htw:py-3.5" };
var MarketplaceUpdateBody_default = /* @__PURE__ */ defineComponent({
	__name: "MarketplaceUpdateBody",
	props: { title: {} },
	setup(__props) {
		const state = useUpdateDialog();
		const { store, detail, apply, hasMigrations, loading, error, starting, active, busy, progress, review } = state;
		const { plan, loading: planning, error: planError } = review;
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock(Fragment, null, [
				createBaseVNode("header", _hoisted_1, [
					unref(detail) ? (openBlock(), createBlock(PluginTile_default, {
						key: 0,
						plugin: unref(detail),
						size: 40
					}, null, 8, ["plugin"])) : createCommentVNode("", true),
					createBaseVNode("div", _hoisted_2, [createBaseVNode("h1", {
						id: __props.title,
						class: "htw:m-0 htw:text-[17px] htw:font-extrabold"
					}, " Update " + toDisplayString(unref(detail)?.displayName ?? "plugin"), 9, _hoisted_3), unref(detail) ? (openBlock(), createElementBlock("p", _hoisted_4, toDisplayString(unref(detail).installed?.version) + " → " + toDisplayString(unref(detail).installed?.update ?? unref(detail).latest), 1)) : createCommentVNode("", true)]),
					createVNode(unref(HstButton), {
						"icon-only": "",
						color: "flat",
						"aria-label": "Close",
						onClick: unref(state).dismiss
					}, {
						default: withCtx(() => [createVNode(unref(BuiltinIcon), {
							icon: "close",
							size: 16
						})]),
						_: 1
					}, 8, ["onClick"])
				]),
				createBaseVNode("div", _hoisted_5, [unref(loading) ? (openBlock(), createBlock(WorkbenchLoadingState_default, {
					key: 0,
					title: "Loading update"
				})) : unref(error) && !unref(detail) ? (openBlock(), createBlock(WorkbenchErrorState_default, {
					key: 1,
					title: "Couldn't load update"
				}, {
					actions: withCtx(() => [createVNode(unref(HstButton), { onClick: unref(state).load }, {
						default: withCtx(() => [..._cache[2] || (_cache[2] = [createTextVNode(" Retry ", -1)])]),
						_: 1
					}, 8, ["onClick"])]),
					default: withCtx(() => [createTextVNode(toDisplayString(unref(error)), 1)]),
					_: 1
				})) : unref(detail) ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [unref(active) ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
					createBaseVNode("p", _hoisted_6, [unref(active).status === "running" && !unref(active).awaiting ? (openBlock(), createBlock(unref(HstPulsatingDisc), {
						key: 0,
						size: 16
					})) : createCommentVNode("", true), createTextVNode(" " + toDisplayString(unref(progress)), 1)]),
					unref(store).restartError.value ? (openBlock(), createBlock(WorkbenchErrorState_default, {
						key: 0,
						title: "Couldn't restart dev server"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(store).restartError.value), 1)]),
						_: 1
					})) : createCommentVNode("", true),
					unref(active).awaiting === "continue" ? (openBlock(), createBlock(unref(HstButton), {
						key: 1,
						color: "primary",
						disabled: unref(store).restarting.value,
						onClick: _cache[0] || (_cache[0] = ($event) => unref(store).restartJob(unref(active)))
					}, {
						default: withCtx(() => [..._cache[3] || (_cache[3] = [createTextVNode(" Restart now ", -1)])]),
						_: 1
					}, 8, ["disabled"])) : createCommentVNode("", true)
				], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
					createVNode(ReleaseNotes_default, { notes: unref(detail).releaseNotes ?? [] }, null, 8, ["notes"]),
					createBaseVNode("div", { class: normalizeClass(["htw:flex htw:flex-col htw:gap-2.5", unref(hasMigrations) ? "htw:rounded-xl htw:border htw:border-solid htw:border-border htw:p-3.5" : ""]) }, [
						unref(hasMigrations) ? (openBlock(), createBlock(unref(HstCheckbox), {
							key: 0,
							title: "Apply config migration",
							class: "htw:m-0 htw:w-fit htw:flex-row-reverse htw:p-0",
							"model-value": unref(apply),
							disabled: unref(starting),
							"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => apply.value = $event === true)
						}, {
							default: withCtx(() => [..._cache[4] || (_cache[4] = [createBaseVNode("span", { class: "htw:font-sans htw:font-bold" }, "Apply config migration", -1)])]),
							_: 1
						}, 8, ["model-value", "disabled"])) : createCommentVNode("", true),
						unref(hasMigrations) && !unref(apply) ? (openBlock(), createElementBlock("p", _hoisted_7, " Config may need manual edits ")) : createCommentVNode("", true),
						unref(planning) ? (openBlock(), createBlock(WorkbenchLoadingState_default, {
							key: 2,
							title: "Planning update"
						})) : unref(planError) ? (openBlock(), createBlock(WorkbenchErrorState_default, {
							key: 3,
							title: "Couldn't plan update"
						}, {
							actions: withCtx(() => [createVNode(unref(HstButton), { onClick: unref(review).replan }, {
								default: withCtx(() => [..._cache[5] || (_cache[5] = [createTextVNode(" Retry ", -1)])]),
								_: 1
							}, 8, ["onClick"])]),
							default: withCtx(() => [createTextVNode(toDisplayString(unref(planError)), 1)]),
							_: 1
						})) : unref(plan) ? (openBlock(), createElementBlock(Fragment, { key: 4 }, [
							unref(plan).command ? (openBlock(), createBlock(CommandBlock_default, {
								key: 0,
								code: unref(plan).command.display
							}, null, 8, ["code"])) : createCommentVNode("", true),
							createVNode(ConfigDiff_default, { files: unref(plan).files }, null, 8, ["files"]),
							(openBlock(true), createElementBlock(Fragment, null, renderList(unref(plan).warnings, (warning) => {
								return openBlock(), createElementBlock("p", {
									key: warning,
									class: "htw:m-0 htw:text-[12px] htw:text-muted"
								}, toDisplayString(warning), 1);
							}), 128))
						], 64)) : createCommentVNode("", true)
					], 2),
					unref(error) ? (openBlock(), createElementBlock("p", _hoisted_8, toDisplayString(unref(error)), 1)) : createCommentVNode("", true)
				], 64))], 64)) : createCommentVNode("", true)]),
				createBaseVNode("footer", _hoisted_9, [
					unref(detail) && !unref(active) ? (openBlock(), createBlock(unref(HstButton), {
						key: 0,
						color: "flat",
						class: "htw:me-auto",
						disabled: unref(busy),
						onClick: unref(state).skip
					}, {
						default: withCtx(() => [..._cache[6] || (_cache[6] = [createTextVNode(" Skip this version ", -1)])]),
						_: 1
					}, 8, ["disabled", "onClick"])) : createCommentVNode("", true),
					createVNode(unref(HstButton), { onClick: unref(state).dismiss }, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(busy) ? "Run in background" : "Cancel"), 1)]),
						_: 1
					}, 8, ["onClick"]),
					unref(detail) && !unref(active) ? (openBlock(), createBlock(unref(HstButton), {
						key: 1,
						color: "primary",
						disabled: unref(busy) || unref(planning) || !unref(plan) || unref(store).job.value?.status === "running",
						onClick: unref(state).update
					}, {
						default: withCtx(() => [unref(starting) ? (openBlock(), createBlock(unref(HstPulsatingDisc), {
							key: 0,
							size: 12
						})) : createCommentVNode("", true), createTextVNode(toDisplayString(unref(plan)?.manual ? "Manual update" : "Update"), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])) : createCommentVNode("", true)
				])
			], 64);
		};
	}
});
//#endregion
export { MarketplaceUpdateBody_default as default };
