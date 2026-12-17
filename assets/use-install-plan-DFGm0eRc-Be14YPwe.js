import { a as HstCopyIcon, t as BuiltinIcon } from "./controls-DpdwHd4q-B-vQPCyU.js";
import { withCtx, createTextVNode, onScopeDispose, defineComponent, watch, Fragment, resolveDynamicComponent, openBlock, ref, renderList, createElementBlock, normalizeClass, createCommentVNode, unref, createBlock, shallowRef, toDisplayString, createElementVNode as createBaseVNode, createVNode } from "./b-vue--8DWN1iH.js";
import { r as WorkbenchEmptyState_default } from "./sandbox-shared-BFBQn1_a-DmP_8bLs.js";
import { a as useMarketplaceStore } from "./marketplace-BG93qZqL-BX9NKJil.js";
import { t as BaseChip_default } from "./PluginTile-CfplGy7m-C9652tvQ.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/use-install-plan-DFGm0eRc.js
var _hoisted_1$2 = {
	key: 0,
	"aria-label": "Release notes",
	class: "htw:m-0 htw:list-none htw:p-0"
};
var _hoisted_2$2 = { class: "htw:min-w-0 htw:break-words" };
var _hoisted_3$1 = { class: "htw:m-0" };
var ReleaseNotes_default = /* @__PURE__ */ defineComponent({
	__name: "ReleaseNotes",
	props: { notes: {} },
	setup(__props) {
		/** Manifest kind labels match the approved update dialog. */
		const labels = {
			breaking: "Breaking",
			feature: "New",
			fix: "Fix"
		};
		return (_ctx, _cache) => {
			return __props.notes.length ? (openBlock(), createElementBlock("ul", _hoisted_1$2, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.notes, (note, index) => {
				return openBlock(), createElementBlock("li", {
					key: index,
					class: "htw:flex htw:items-baseline htw:gap-2.5 htw:py-1.5"
				}, [createVNode(BaseChip_default, { tone: note.kind === "breaking" ? "warn" : note.kind === "feature" ? "accent" : "neutral" }, {
					default: withCtx(() => [createTextVNode(toDisplayString(labels[note.kind]), 1)]),
					_: 2
				}, 1032, ["tone"]), createBaseVNode("div", _hoisted_2$2, [createBaseVNode("p", _hoisted_3$1, toDisplayString(note.text), 1), (openBlock(true), createElementBlock(Fragment, null, renderList(note.code, (code) => {
					return openBlock(), createElementBlock("code", {
						key: code,
						class: "htw:mr-2 htw:font-mono htw:text-[12px]"
					}, toDisplayString(code), 1);
				}), 128))])]);
			}), 128))])) : (openBlock(), createBlock(WorkbenchEmptyState_default, {
				key: 1,
				icon: "document",
				title: "No release notes",
				tone: "neutral"
			}));
		};
	}
});
var _hoisted_1$1 = { class: "htw:flex htw:min-w-0 htw:items-start htw:gap-3 htw:rounded-xl htw:border htw:border-solid htw:border-border htw:bg-input htw:px-3 htw:py-2.5" };
var _hoisted_2$1 = { class: "htw:m-0 htw:min-w-0 htw:flex-1 htw:overflow-auto htw:font-mono htw:text-xs htw:leading-7" };
var CommandBlock_default = /* @__PURE__ */ defineComponent({
	__name: "CommandBlock",
	props: {
		code: {},
		label: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$1, [createBaseVNode("pre", _hoisted_2$1, [createBaseVNode("code", null, toDisplayString(__props.code), 1)]), createVNode(unref(HstCopyIcon), {
				content: __props.code,
				label: __props.label
			}, null, 8, ["content", "label"])]);
		};
	}
});
var _hoisted_1 = { class: "htw:min-w-0 htw:flex-1 htw:break-all" };
var _hoisted_2 = { class: "htw:font-sans htw:font-normal htw:text-muted" };
var _hoisted_3 = {
	key: 1,
	class: "htw:font-sans htw:font-normal htw:text-danger-text"
};
var _hoisted_4 = { class: "htw:m-0 htw:overflow-auto htw:bg-input htw:py-3 htw:font-mono htw:text-xs htw:leading-7" };
var ConfigDiff_default = /* @__PURE__ */ defineComponent({
	__name: "ConfigDiff",
	props: {
		files: {},
		collapsible: { type: Boolean }
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				"aria-label": "File changes",
				class: normalizeClass(__props.collapsible ? "htw:overflow-hidden htw:rounded-xl htw:border htw:border-solid htw:border-border" : "htw:grid htw:gap-3")
			}, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.files, (file, fileIndex) => {
				return openBlock(), createBlock(resolveDynamicComponent(__props.collapsible ? "details" : "section"), {
					key: file.path,
					"aria-label": file.path,
					open: __props.collapsible && fileIndex === 0 ? true : void 0,
					class: normalizeClass(["htw:group htw:min-w-0 htw:overflow-hidden htw:border-solid htw:border-border", __props.collapsible ? "htw:border-0 htw:border-t htw:first:border-t-0" : "htw:rounded-xl htw:border"])
				}, {
					default: withCtx(() => [(openBlock(), createBlock(resolveDynamicComponent(__props.collapsible ? "summary" : "h3"), { class: normalizeClass(["htw:m-0 htw:flex htw:list-none htw:flex-wrap htw:items-center htw:gap-3 htw:px-3 htw:py-2.5 htw:font-mono htw:text-xs htw:font-semibold", __props.collapsible ? "htw:cursor-pointer htw:bg-surface htw:focus-visible:outline-2 htw:focus-visible:outline-accent htw:focus-visible:-outline-offset-2" : "htw:bg-canvas"]) }, {
						default: withCtx(() => [
							__props.collapsible ? (openBlock(), createBlock(unref(BuiltinIcon), {
								key: 0,
								icon: "chevron-right",
								size: 14,
								class: "htw:shrink-0 htw:group-open:rotate-90"
							})) : createCommentVNode("", true),
							createBaseVNode("span", _hoisted_1, toDisplayString(file.path), 1),
							createBaseVNode("span", _hoisted_2, "+" + toDisplayString(file.added) + " lines", 1),
							file.removed ? (openBlock(), createElementBlock("span", _hoisted_3, "−" + toDisplayString(file.removed) + " lines", 1)) : createCommentVNode("", true)
						]),
						_: 2
					}, 1032, ["class"])), createBaseVNode("pre", _hoisted_4, [createBaseVNode("code", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(file.lines, (line, index) => {
						return openBlock(), createElementBlock("span", {
							key: index,
							class: normalizeClass(["htw:flex htw:min-w-max htw:pr-3.5", line.kind === "add" ? "htw:bg-accent-soft" : line.kind === "del" ? "htw:bg-danger-soft" : ""])
						}, [createBaseVNode("span", {
							"aria-hidden": "true",
							class: normalizeClass(["htw:w-7 htw:shrink-0 htw:text-center", line.kind === "add" ? "htw:text-accent-text" : line.kind === "del" ? "htw:text-danger-text" : "htw:text-muted"])
						}, toDisplayString(line.kind === "add" ? "+" : line.kind === "del" ? "−" : " "), 3), createTextVNode(toDisplayString(line.text), 1)], 2);
					}), 128))])])]),
					_: 2
				}, 1032, [
					"aria-label",
					"open",
					"class"
				]);
			}), 128))], 2);
		};
	}
});
/** Debounced plan ownership: edited inputs immediately retire the reviewed capability. */
function useInstallPlan(request) {
	const store = useMarketplaceStore();
	const plan = shallowRef();
	const loading = ref(false);
	const error = ref();
	let controller;
	let timer;
	let initialized = false;
	/** Abort obsolete reads before their debounce replacement is even sent. */
	function retire() {
		clearTimeout(timer);
		controller?.abort();
	}
	/** Fetch the exact current intent; only its controller may publish a capability. */
	async function replan() {
		retire();
		if (!request.value) return;
		const current = controller = new AbortController();
		loading.value = true;
		error.value = void 0;
		try {
			const value = await store.client.plan(request.value, { signal: current.signal });
			if (!current.signal.aborted) plan.value = value;
		} catch (cause) {
			if (!current.signal.aborted) error.value = cause instanceof Error ? cause.message : "Could not plan changes";
		} finally {
			if (controller === current) loading.value = false;
		}
	}
	watch(request, (value) => {
		retire();
		plan.value = void 0;
		error.value = void 0;
		loading.value = !!value;
		if (!value) return;
		if (!initialized) {
			initialized = true;
			replan();
		} else timer = setTimeout(replan, 200);
	}, {
		deep: true,
		immediate: true,
		flush: "sync"
	});
	const offClose = store.onClose(retire);
	onScopeDispose(() => {
		offClose();
		retire();
	});
	return {
		plan,
		loading,
		error,
		replan
	};
}
//#endregion
export { useInstallPlan as i, ConfigDiff_default as n, ReleaseNotes_default as r, CommandBlock_default as t };
