const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/client-Bi78-a3Y.js","assets/vendor-Dus3wX5f.js","assets/rolldown-runtime-D7D4PA-g.js","assets/_virtual__histoire-generated-global-setup-ZVXoCboq.js","assets/virtual__histoire-noop-CuqvkUW4.js","assets/client-CXNpPNwW.js","assets/preload-helper-C-oUlkXR.js"])))=>i.map(i=>d[i]);
import { t as BuiltinIcon } from "./controls-DpdwHd4q-B-vQPCyU.js";
import { Lr as useToggle, Mr as useDark, Sl as getHistoireTargetKey, Xl as validateHostChannelPayload, Yl as validateHostChannelNames, eu as validateWireValue, fl as createHostChannelRateLimiter, qc as HistoireSdkError, ul as applySerializedState, wl as intersectRuntimeRects } from "./vendor-Dus3wX5f.js";import { withCtx, defineComponent, watch, renderSlot, watchEffect, resolveDynamicComponent, openBlock, ref, isRef, computed, mergeProps, createElementBlock, normalizeClass, createCommentVNode, unref, markRaw, toRaw, createBlock, toDisplayString, createElementVNode as createBaseVNode, createVNode, createSlots, reactive } from "./b-vue--8DWN1iH.js";import { unindent, setHistoireGlobals, registerHistoireDarkSource } from "./dist-AS4Ta3cT.js";
import { logos, config } from "./_virtual__histoire-config-BYVAjX0D.js";
import { t as __vitePreload } from "./preload-helper-C-oUlkXR.js";
//#region \0virtual:$histoire-support-plugins-client
var supportLoaders = {
	"vanilla": () => globalThis["__vitest_browser_runner__"].wrapDynamicImport(() => __vitePreload(() => import("./client-Bi78-a3Y.js"), __vite__mapDeps([0,1,2,3,4]))),
	"vue3": () => globalThis["__vitest_browser_runner__"].wrapDynamicImport(() => __vitePreload(() => import("./client-CXNpPNwW.js"), __vite__mapDeps([5,1,2,6])))
};
var supportModules = Object.create(null);
var clientSupportPlugins = Object.fromEntries(Object.entries(supportLoaders).map(([id, load]) => [id, () => supportModules[id] ??= load()]));
//#endregion
//#region node_modules/@histoire/app/dist/bundled/chunks/sandbox-shared-BFBQn1_a.js
var histoireConfig = config;
var customLogos = logos;
/** Embedded documents receive appearance only from their owning bridge. */
var isEmbeddedRuntime = typeof window !== "undefined" && new URLSearchParams(window.location.search).get("embed") === "true";
var scheme = ref(histoireConfig.theme.defaultColorScheme);
var prefersDark = ref(typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches);
var embeddedDark = computed({
	get: () => scheme.value === "dark" || scheme.value === "auto" && prefersDark.value,
	set: (value) => {
		scheme.value = value ? "dark" : "light";
	}
});
/** Keep standalone document writes behind one owner; embedded appearance never writes host HTML. */
function applyStandaloneDocumentAppearance(apply) {
	if (!isEmbeddedRuntime) apply();
}
/** Standalone retains existing preference keys; embed never touches storage. */
var isDark$1 = isEmbeddedRuntime ? embeddedDark : useDark({
	valueDark: "htw-dark",
	initialValue: histoireConfig.theme.defaultColorScheme,
	storageKey: "histoire-color-scheme",
	storage: histoireConfig.theme.storeColorScheme ? localStorage : sessionStorage,
	/** Retain VueUse transition handling inside the standalone document owner. */
	onChanged(_value, defaultHandler, mode) {
		applyStandaloneDocumentAppearance(() => defaultHandler(mode));
	}
});
useToggle(isDark$1);
registerHistoireDarkSource((listener) => watch(isDark$1, (value) => listener(value), { immediate: true }));
/** Apply bridge-owned appearance without persisting embedded preferences. */
function applyRuntimeColorScheme(value) {
	scheme.value = value;
	if (!isEmbeddedRuntime) isDark$1.value = value === "dark" || value === "auto" && prefersDark.value;
}
/** Existing controls peer receives appearance through its document hook. */
function applyDarkToControls() {
	window.__hst_controls_dark?.forEach((value) => {
		value.value = isDark$1.value;
	});
}
watch(isDark$1, applyDarkToControls, { immediate: true });
window.__hst_controls_dark_ready = applyDarkToControls;
var media = window.matchMedia("(prefers-color-scheme: dark)");
function onMedia(event) {
	prefersDark.value = event.matches;
}
media.addEventListener("change", onMedia);
window.addEventListener("pagehide", () => media.removeEventListener("change", onMedia), { once: true });
var _hoisted_1 = ["role", "aria-atomic"];
var _hoisted_2 = { class: "htw:text-text htw:text-[14px] htw:font-semibold" };
var _hoisted_3 = {
	key: 0,
	class: "htw:max-w-full htw:m-0 htw:[overflow-wrap:anywhere]"
};
var _hoisted_4 = {
	key: 1,
	class: "htw:flex htw:flex-wrap htw:justify-center htw:gap-2 htw:mt-2"
};
var WorkbenchStateLayout_default = /* @__PURE__ */ defineComponent({
	__name: "WorkbenchStateLayout",
	props: {
		title: {},
		fill: { type: Boolean },
		flush: { type: Boolean },
		role: {},
		atomic: { type: Boolean }
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(["workbench-state htw:flex htw:flex-col htw:items-center htw:gap-1.5 htw:text-center htw:text-muted htw:text-[12px]", {
					"htw:flex-1 htw:min-w-0 htw:overflow-auto": __props.fill,
					"htw:my-12 htw:mx-pane-gutter": !__props.flush
				}]),
				role: __props.role,
				"aria-atomic": __props.atomic || void 0
			}, [
				renderSlot(_ctx.$slots, "visual"),
				createBaseVNode("strong", _hoisted_2, toDisplayString(__props.title), 1),
				_ctx.$slots.default ? (openBlock(), createElementBlock("p", _hoisted_3, [renderSlot(_ctx.$slots, "default")])) : createCommentVNode("", true),
				_ctx.$slots.actions ? (openBlock(), createElementBlock("div", _hoisted_4, [renderSlot(_ctx.$slots, "actions")])) : createCommentVNode("", true)
			], 10, _hoisted_1);
		};
	}
});
var WorkbenchEmptyState_default = /* @__PURE__ */ defineComponent({
	__name: "WorkbenchEmptyState",
	props: {
		icon: {},
		tone: {},
		title: {},
		fill: { type: Boolean },
		flush: { type: Boolean }
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createBlock(WorkbenchStateLayout_default, {
				title: __props.title,
				fill: __props.fill,
				flush: __props.flush,
				role: "status"
			}, createSlots({
				visual: withCtx(() => [createBaseVNode("span", { class: normalizeClass(["htw:grid htw:place-items-center htw:flex-none htw:size-12 htw:mb-2 htw:rounded-full", __props.tone === "neutral" ? "htw:text-muted htw:bg-chip" : "htw:text-accent htw:bg-accent-soft"]) }, [createVNode(unref(BuiltinIcon), {
					icon: __props.icon,
					size: 22
				}, null, 8, ["icon"])], 2)]),
				_: 2
			}, [_ctx.$slots.default ? {
				name: "default",
				fn: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				key: "0"
			} : void 0, _ctx.$slots.actions ? {
				name: "actions",
				fn: withCtx(() => [renderSlot(_ctx.$slots, "actions")]),
				key: "1"
			} : void 0]), 1032, [
				"title",
				"fill",
				"flush"
			]);
		};
	}
});
/** Global document key avoids competing actor registries across support bundles. */
var key$1 = "__HST_RUNTIME_EVENT_SCOPE__";
/** Read registry lazily; module import remains SSR-safe. */
function globals() {
	return globalThis;
}
/** Find emitting runtime content cell, not selected grid variant. */
function targetAt(node, scope) {
	if (typeof Element === "undefined" || !(node instanceof Element)) return;
	const variantId = node.closest("[data-histoire-runtime-content]")?.getAttribute("data-histoire-variant-id");
	const storyId = scope.storyId();
	if (storyId && variantId) return {
		storyId,
		variantId
	};
}
/** Capture actor before framework handlers; no Promise/timer monkey patches or async ambient ownership. */
function installRuntimeEventScope(storyId, publishFocus, publishEvent) {
	const scope = {
		storyId,
		publishEvent
	};
	globals()[key$1] = scope;
	const types = [
		"click",
		"dblclick",
		"input",
		"change",
		"submit",
		"keydown",
		"keyup",
		"pointerdown",
		"pointerup",
		"focusin",
		"focusout"
	];
	/**
	* Native browsers may flush microtasks between capture/target listeners.
	* Retain at most one event and consult its dispatch phase rather than clearing
	* too early or keeping an actor alive across a Promise/timer continuation.
	*/
	function capture(event) {
		const actor = targetAt(event.composedPath()[0], scope);
		scope.actor = actor;
		scope.event = event;
	}
	/** Finite host intents yield to story handlers before leaving the owned iframe. */
	function keydown(event) {
		if (!publishFocus || event.defaultPrevented || event.altKey) return;
		if (event.key === "Escape" && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.repeat) {
			publishFocus(true, "show-ui");
			return;
		}
		if (!(event.ctrlKey || event.metaKey)) return;
		const key = event.key.toLowerCase();
		const action = event.shiftKey && key === "h" ? "toggle-ui" : key === "k" ? "search" : void 0;
		if (!action) return;
		event.preventDefault();
		event.stopPropagation();
		publishFocus(true, action);
	}
	const focus = () => publishFocus?.(true);
	const blur = () => publishFocus?.(false);
	window.addEventListener("keydown", keydown);
	window.addEventListener("focus", focus);
	window.addEventListener("blur", blur);
	for (const type of types) document.addEventListener(type, capture, true);
	return () => {
		for (const type of types) document.removeEventListener(type, capture, true);
		window.removeEventListener("keydown", keydown);
		window.removeEventListener("focus", focus);
		window.removeEventListener("blur", blur);
		scope.actor = void 0;
		scope.event = void 0;
		if (globals()[key$1] === scope) delete globals()[key$1];
	};
}
var key = "__HST_HOST_CHANNEL_SCOPE__";
/** Lazy registry access keeps histoire/client import SSR-safe. */
function registry() {
	return globalThis;
}
/** Install document-local relay before any story module is loaded; no second message listener. */
function installRuntimeHostChannels(options) {
	const scope = {
		...options,
		enabled: options.enabled ?? true,
		names: validateHostChannelNames(options.names),
		incoming: createHostChannelRateLimiter(),
		outgoing: createHostChannelRateLimiter(),
		actors: /* @__PURE__ */ new Map(),
		listeners: /* @__PURE__ */ new Set(),
		active: true
	};
	registry()[key] = scope;
	/** Removed cells release callback closures, including lazy grid retirement. */
	function prune(records = []) {
		for (const [node, actor] of scope.actors) {
			const removed = records.some((record) => Array.from(record.removedNodes).some((ancestor) => ancestor === node || ancestor.contains?.(node)));
			if (!node.isConnected || removed) {
				actor.active = false;
				scope.actors.delete(node);
			}
		}
		for (const entry of scope.listeners) if (!entry.actor.active) scope.listeners.delete(entry);
	}
	const observer = scope.enabled ? new MutationObserver(prune) : void 0;
	observer?.observe(document, {
		childList: true,
		subtree: true
	});
	return {
		/** Host delivery enters only after source/frame/document/selected-target guard. */
		receive(payload, target) {
			let value;
			try {
				value = validateHostChannelPayload(payload);
			} catch (error) {
				scope.incoming.drop();
				throw error;
			}
			if (!scope.active || !scope.enabled || !scope.names.includes(value.name)) throw new HistoireSdkError("CAPABILITY_UNAVAILABLE", "Host channel is not enabled.");
			if (!scope.ready(target)) throw new HistoireSdkError("PREVIEW_NOT_READY", "Host channel actor is unavailable.");
			if (!scope.incoming.accept()) throw new HistoireSdkError("RATE_LIMITED", "Host channel rate limit exceeded.");
			prune();
			const message = {
				...structuredClone(value),
				runtimeId: scope.documentId,
				target: { ...target }
			};
			for (const entry of scope.listeners) {
				if (entry.name !== value.name || entry.type !== value.type || getHistoireTargetKey(entry.target) !== getHistoireTargetKey(target)) continue;
				/** Rejected consumer promises are observed without publishing after actor retirement. */
				const failed = () => {
					if (scope.active && registry()[key] === scope && entry.actor.active) scope.incoming.drop();
				};
				try {
					Promise.resolve(entry.listener(structuredClone(message.data), structuredClone(message))).catch(failed);
				} catch {
					failed();
				}
			}
		},
		/** Retire closures before framework app or frame teardown. */
		close() {
			if (!scope.active) return;
			scope.active = false;
			scope.listeners.clear();
			scope.actors.clear();
			observer?.disconnect();
			if (registry()[key] === scope) delete registry()[key];
		}
	};
}
/**
* Builds a per-browser-client id used to prefix request ids.
*
* A plain counter restarts at 1 in every tab, so two tabs would generate the
* same ids and a plugin broadcasting its reply could settle the wrong tab's
* request. `crypto.randomUUID` needs a secure context (absent on plain-http LAN
* dev), hence the random+time fallback.
*/
function createClientId() {
	try {
		return createClientUuid();
	} catch {}
	return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}
/** UUID correlation stays available on HTTP/LAN through Web Crypto random bytes. */
function createClientUuid() {
	if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID();
	if (typeof crypto === "undefined" || typeof crypto.getRandomValues !== "function") throw new Error("Secure random values unavailable");
	const bytes = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16));
	bytes[6] = bytes[6] & 15 | 64;
	bytes[8] = bytes[8] & 63 | 128;
	const hex = [...bytes].map((value) => value.toString(16).padStart(2, "0")).join("");
	return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}
/**
* Installs `window.__HST_PLUGIN_API__`, the bridge Histoire plugins use from
* the browser to reach their node-side handlers.
*
* Dev-server only: it is pure `import.meta.hot` wiring, which does not exist in
* a built app. The request/reply correlation itself lives in
* {@link createDevEventApi} so it can be exercised without a live Vite WS
* server.
*/
function setupPluginApi(router) {}
var isObject = (val) => val !== null && typeof val === "object";
function toRawDeep(val, clean = false, seen = /* @__PURE__ */ new WeakMap()) {
	const unwrappedValue = isRef(val) ? unref(val) : val;
	if (typeof unwrappedValue === "symbol") return unwrappedValue.toString();
	if (!isObject(unwrappedValue)) return unwrappedValue;
	if (seen.has(unwrappedValue)) return seen.get(unwrappedValue);
	if (Array.isArray(unwrappedValue)) {
		const result = [];
		seen.set(unwrappedValue, result);
		let list = unwrappedValue.map((value) => toRawDeep(value, clean, seen));
		if (clean) list = list.filter((value) => typeof value !== "function");
		result.push(...list);
		return result;
	} else {
		const result = {};
		seen.set(unwrappedValue, result);
		toRawObject(unwrappedValue, result, clean, seen);
		return result;
	}
}
function toRawObject(obj, target, clean = false, seen = /* @__PURE__ */ new WeakMap()) {
	Object.keys(obj).forEach((key) => {
		if (clean && typeof obj[key] === "function") return;
		target[key] = toRawDeep(obj[key], clean, seen);
	});
}
function ensureDynamicImportWrapper(owner, create) {
	const resolvedOwner = owner ?? create();
	if (typeof resolvedOwner.wrapDynamicImport !== "function") resolvedOwner.wrapDynamicImport = (loader) => loader();
	return resolvedOwner;
}
ensureDynamicImportWrapper(globalThis.__vitest_mocker__, () => {
	const mocker = {};
	globalThis.__vitest_mocker__ = mocker;
	return mocker;
});
ensureDynamicImportWrapper(globalThis.__vitest_browser_runner__, () => {
	const runner = {};
	globalThis.__vitest_browser_runner__ = runner;
	return runner;
});
/** Rectangles copied from DOM, so no DOM-bearing values cross wire. */
function rectangle(value) {
	return {
		x: value.x,
		y: value.y,
		width: value.width,
		height: value.height
	};
}
/** Measure content against every relevant scroll clip inside story document. */
function visibleRectangle(element, content) {
	let visible = intersectRuntimeRects(content, {
		x: 0,
		y: 0,
		width: window.innerWidth,
		height: window.innerHeight
	});
	for (let parent = element.parentElement; parent && visible; parent = parent.parentElement) {
		const style = getComputedStyle(parent);
		const x = /auto|scroll|hidden|clip/.test(style.overflowX);
		const y = /auto|scroll|hidden|clip/.test(style.overflowY);
		if (x || y) {
			const rect = rectangle(parent.getBoundingClientRect());
			visible = intersectRuntimeRects(visible, {
				x: x ? rect.x : visible.x,
				y: y ? rect.y : visible.y,
				width: x ? rect.width : visible.width,
				height: y ? rect.height : visible.height
			});
		}
	}
	return visible;
}
/** Actual ready content roots, shared by single/grid engine; owned by one document. */
function observeRuntimeLayout(options) {
	let closed = false;
	let scheduled = 0;
	let previous = "";
	const observed = /* @__PURE__ */ new Set();
	/** Coalesce scroll/mutation/resize without observer feedback loops. */
	function refresh() {
		if (!closed && !scheduled) scheduled = requestAnimationFrame(measure);
	}
	const resize = new ResizeObserver(refresh);
	/** Each root appears once, with exact variant attribute instead of parsed IDs. */
	function measure() {
		scheduled = 0;
		if (closed) return;
		const elements = new Set(document.querySelectorAll("[data-histoire-runtime-content]"));
		for (const old of observed) if (!elements.has(old)) {
			resize.unobserve(old);
			observed.delete(old);
		}
		const viewports = [];
		const storyId = options.getStoryId();
		for (const element of elements) {
			if (!observed.has(element)) {
				observed.add(element);
				resize.observe(element);
			}
			const variantId = element.getAttribute("data-histoire-variant-id");
			if (!storyId || !variantId || !options.isReady(variantId)) continue;
			const rect = rectangle(element.getBoundingClientRect());
			const visibleRect = visibleRectangle(element, rect);
			if (visibleRect) viewports.push({
				...rect,
				target: {
					storyId,
					variantId
				},
				scale: element.offsetWidth ? rect.width / element.offsetWidth : 1,
				visibleRect
			});
		}
		const serialized = JSON.stringify(viewports);
		if (previous !== serialized) {
			previous = serialized;
			options.publish(viewports);
		}
	}
	const mutation = new MutationObserver(refresh);
	mutation.observe(document.documentElement, {
		childList: true,
		subtree: true,
		attributes: true,
		attributeFilter: ["style", "class"]
	});
	resize.observe(document.documentElement);
	document.addEventListener("scroll", refresh, true);
	window.addEventListener("resize", refresh);
	refresh();
	return {
		refresh,
		/** Remove every observer/listener before document owner is released. */
		close() {
			if (closed) return;
			closed = true;
			cancelAnimationFrame(scheduled);
			mutation.disconnect();
			resize.disconnect();
			observed.clear();
			document.removeEventListener("scroll", refresh, true);
			window.removeEventListener("resize", refresh);
		}
	};
}
/** Capture plain graph while retaining runtime-owned callbacks and class/DOM identities. */
function captureLocal(value, seen = /* @__PURE__ */ new WeakMap()) {
	if (!value || typeof value !== "object") return value;
	if (seen.has(value)) return seen.get(value);
	const prototype = Object.getPrototypeOf(value);
	if (!Array.isArray(value) && prototype !== Object.prototype && prototype !== null) return value;
	const copy = Array.isArray(value) ? [] : {};
	seen.set(value, copy);
	for (const key of Object.keys(value)) if (key !== "_hPropDefs") copy[key] = captureLocal(value[key], seen);
	return copy;
}
/** Restore captured opaque owners before reconciling saved serializable fields. */
function restoreOwners(target, saved, seen = /* @__PURE__ */ new WeakMap()) {
	if (!saved || typeof saved !== "object" || seen.has(saved)) return;
	seen.set(saved, target);
	for (const key of Object.keys(saved)) {
		const value = saved[key];
		if (typeof value === "function" || value && typeof value === "object" && !Array.isArray(value) && ![Object.prototype, null].includes(Object.getPrototypeOf(value))) target[key] = value;
		else if (value && typeof value === "object") {
			if (seen.has(value)) target[key] = seen.get(value);
			else {
				if (!target[key] || typeof target[key] !== "object") target[key] = Array.isArray(value) ? [] : {};
				restoreOwners(target[key], value, seen);
			}
		}
	}
}
/** Presets live in selected runtime document; only opaque IDs and labels leave it. */
function createRuntimeStatePresets(getState, serialize, persistence, resetSelected) {
	const presets = /* @__PURE__ */ new Map();
	let counter = 0;
	let selectedId;
	let restored = false;
	const stored = persistence?.load();
	for (const item of stored?.items ?? []) presets.set(item.id, {
		label: item.label,
		local: captureLocal(getState()),
		value: item.value
	});
	selectedId = stored?.selectedId;
	/** Serialized values never leave runtime through preset bridge responses. */
	function persist() {
		persistence?.save({
			items: [...presets].map(([id, preset]) => ({
				id,
				label: preset.label,
				value: preset.value
			})),
			...selectedId ? { selectedId } : {}
		});
	}
	return {
		/** Called after initial reset snapshot capture, once before readiness publication. */
		restoreSelected() {
			if (restored) return;
			restored = true;
			const preset = selectedId ? presets.get(selectedId) : void 0;
			if (!preset) return;
			restoreOwners(getState(), preset.local);
			applySerializedState(getState(), preset.value, true);
		},
		/** Reset updates preference without deleting compatible saved presets. */
		clearSelection() {
			selectedId = void 0;
			persist();
		},
		/** Finite UI actions never transfer values/callbacks or execute arbitrary code. */
		execute(input) {
			if (input.action === "save") {
				if (presets.size >= 1e3) throw new HistoireSdkError("INVALID_ARGUMENT", "Runtime preset limit reached");
				do
					selectedId = `preset-${++counter}`;
				while (presets.has(selectedId));
				presets.set(selectedId, {
					label: input.label,
					local: captureLocal(getState()),
					value: serialize(getState())
				});
			} else if (input.action !== "list") {
				const preset = presets.get(input.id);
				if (!preset) throw new HistoireSdkError("INVALID_ARGUMENT", "Unknown runtime preset");
				if (input.action === "delete") {
					presets.delete(input.id);
					if (selectedId === input.id) {
						resetSelected?.();
						selectedId = void 0;
					}
				} else if (input.action === "rename") preset.label = input.label;
				else {
					restoreOwners(getState(), preset.local);
					applySerializedState(getState(), preset.value, true);
					selectedId = input.id;
				}
			}
			if (input.action !== "list") persist();
			return {
				items: [...presets].map(([id, preset]) => ({
					id,
					label: preset.label
				})),
				...selectedId ? { selectedId } : {}
			};
		}
	};
}
/** Runtime state retains local prototypes/callbacks; host receives only cleaned projection. */
function createRuntimeState(getState, serialize) {
	let baseline;
	return {
		/** First actual rendered snapshot is reset baseline; repeated ready cannot replace it. */
		capture() {
			baseline ??= serialize(getState());
		},
		/** Runtime control definitions are derived locally, never editable by host. */
		patch(input) {
			const patch = Object.fromEntries(Object.entries(input).filter(([key]) => key !== "_hPropDefs"));
			applySerializedState(getState(), patch);
			return serialize(getState());
		},
		/** Reconcile initial projection without replacing state root or omitted live fields. */
		reset() {
			if (!baseline) throw new Error("Runtime baseline unavailable");
			applySerializedState(getState(), baseline, true);
			return serialize(getState());
		},
		/** Snapshot never exposes callbacks/instances as transferable owners. */
		get() {
			return serialize(getState());
		}
	};
}
/**
* Resolves the component of a story file.
*
* `virtual:$histoire-stories` exposes `component.__asyncLoader` so the story
* module goes through the Vitest dynamic-import
* wrapper. The support plugins mounting the story — and the docs panel reading
* the compiled `<docs>` block — need the resolved component instead: rendering
* the loader directly makes Vue treat it as a functional component and paint
* `[object Promise]`.
*
* The result is written back onto the file so the module is imported once.
* `mapFile` never overwrites `component` when remapping, so it survives HMR.
* Both the read and the write go through the raw file: doing them through the
* reactive proxy would make a calling watcher depend on its own write and
* re-run forever.
*
* @param file The story file whose component to resolve.
* @returns The resolved component, or null when it could not be loaded.
*/
async function resolveStoryFileComponent(file) {
	const rawFile = toRaw(file);
	let component = rawFile?.component;
	if (!component) return null;
	if (component.__asyncResolved) component = component.__asyncResolved;
	else if (component.__asyncLoader) component = await component.__asyncLoader();
	if (component?.default) component = component.default;
	component = markRaw(component);
	rawFile.component = component;
	return component;
}
var GenericMountStory_default = /* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "GenericMountStory",
	props: {
		story: {},
		optional: { type: Boolean }
	},
	setup(__props) {
		const props = __props;
		const mountComponent = ref(null);
		watchEffect(async () => {
			const clientPlugin = clientSupportPlugins[props.story.file?.supportPluginId];
			if (!clientPlugin) return;
			await resolveStoryFileComponent(props.story.file);
			const pluginModule = await clientPlugin();
			if (props.optional && pluginModule.renderConfiguresStory) return;
			mountComponent.value = markRaw(pluginModule.MountStory);
		});
		return (_ctx, _cache) => {
			return mountComponent.value ? (openBlock(), createBlock(resolveDynamicComponent(mountComponent.value), mergeProps({
				key: 0,
				class: "histoire-generic-mount-story",
				story: __props.story
			}, _ctx.$attrs), null, 16, ["story"])) : createCommentVNode("", true);
		};
	}
});
var GenericRenderStory_default = /* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "GenericRenderStory",
	props: {
		story: {},
		configureStory: { type: Boolean },
		enableInspection: { type: Boolean }
	},
	setup(__props) {
		const props = __props;
		const mountComponent = ref(null);
		const supportsConfigure = ref(false);
		const supportsInspection = ref(false);
		/** Only passed to plugins declaring support, other `RenderStory` would get a stray attribute. */
		const configureProps = computed(() => props.configureStory && supportsConfigure.value ? { configureStory: true } : {});
		const inspectionProps = computed(() => props.enableInspection && supportsInspection.value ? { enableInspection: true } : {});
		watchEffect(async () => {
			const clientPlugin = clientSupportPlugins[props.story.file?.supportPluginId];
			if (clientPlugin) try {
				const pluginModule = await clientPlugin();
				supportsConfigure.value = !!pluginModule.renderConfiguresStory;
				supportsInspection.value = !!pluginModule.renderSupportsComponentInspection;
				if (props.configureStory && supportsConfigure.value) await resolveStoryFileComponent(props.story.file);
				mountComponent.value = markRaw(pluginModule.RenderStory);
			} catch (e) {
				console.error(e);
				throw e;
			}
		});
		return (_ctx, _cache) => {
			return mountComponent.value ? (openBlock(), createBlock(resolveDynamicComponent(mountComponent.value), mergeProps({
				key: 0,
				class: "histoire-generic-render-story __histoire-render-story",
				story: __props.story
			}, {
				..._ctx.$attrs,
				...configureProps.value,
				...inspectionProps.value
			}), null, 16, ["story"])) : createCommentVNode("", true);
		};
	}
});
/** Reads legacy keys from a known structured target; concatenated IDs are never parsed. */
function createStandalonePresetStorage(getStorage, target) {
	const prefix = `_histoire-presets/${target.storyId}:${target.variantId}`;
	return {
		load() {
			try {
				const storage = getStorage();
				const raw = storage?.getItem(`${prefix}/states`);
				if (!raw || raw.length > 8388608) return { items: [] };
				const entries = JSON.parse(raw);
				if (!Array.isArray(entries)) return { items: [] };
				const items = [];
				const ids = /* @__PURE__ */ new Set();
				for (const entry of entries.slice(0, 1e3)) {
					if (!Array.isArray(entry) || entry.length !== 2) continue;
					const [id, preset] = entry;
					if (typeof id !== "string" || !id || id.length > 256 || ids.has(id) || !preset || typeof preset !== "object") continue;
					if (typeof preset.label !== "string" || !preset.label.trim() || preset.label.trim().length > 120 || !preset.state || typeof preset.state !== "object" || Array.isArray(preset.state)) continue;
					try {
						validateWireValue(preset.state, {
							kind: "request",
							name: "state.patch"
						});
					} catch {
						continue;
					}
					ids.add(id);
					items.push({
						id,
						label: preset.label.trim(),
						value: preset.state
					});
				}
				const selectedId = storage?.getItem(`${prefix}/selected`);
				return {
					items,
					...selectedId && ids.has(selectedId) ? { selectedId } : {}
				};
			} catch {
				return { items: [] };
			}
		},
		save(snapshot) {
			try {
				const storage = getStorage();
				const entries = snapshot.items.flatMap((item) => {
					try {
						const state = Object.fromEntries(Object.entries(item.value).filter(([key]) => key !== "_hPropDefs"));
						JSON.stringify(state);
						return [[item.id, {
							label: item.label,
							state
						}]];
					} catch {
						return [];
					}
				});
				storage?.setItem(`${prefix}/states`, JSON.stringify(entries));
				const selected = entries.some((entry) => entry[0] === snapshot.selectedId) ? snapshot.selectedId : "default";
				storage?.setItem(`${prefix}/selected`, selected);
			} catch {}
		}
	};
}
/** Installs panel appearance before custom controls are mounted. */
function setupControlsDocument(host, onDark, documentId) {
	document.documentElement.dataset.histoireControls = "";
	/** Accepts explicit theme updates only from the embedding Histoire host. */
	function onMessage(event) {
		if (event.source !== host || event.origin !== window.location.origin || !event.data?.__histoire || event.data.type !== "__histoire:controls-appearance") return;
		if (documentId && event.data.documentId !== void 0 && event.data.documentId !== documentId) return;
		const appearance = event.data.appearance;
		for (const [name, value] of Object.entries(appearance.properties)) document.documentElement.style.setProperty(name, value, "important");
		document.documentElement.style.colorScheme = appearance.dark ? "dark" : "light";
		onDark(appearance.dark);
	}
	window.addEventListener("message", onMessage);
	return () => window.removeEventListener("message", onMessage);
}
/** Shared precedence for standalone panel and owning preview; raw file is separate mode. */
async function getDynamicSourceCode$1(variant, generate) {
	if (typeof variant.source === "string") return {
		body: variant.source,
		origin: "explicit"
	};
	const slot = variant.slots?.().source;
	const source = slot?.()[0]?.children;
	if (typeof source === "string") return {
		body: unindent(source),
		origin: "slot"
	};
	const generated = await generate?.(variant);
	return typeof generated === "string" ? {
		body: generated,
		origin: "generated"
	} : null;
}
/** Resolve support plugin only inside existing story runtime/standalone adapter. */
async function getDynamicSourceCode(story, variant) {
	let language;
	const result = await getDynamicSourceCode$1(variant, async (target) => {
		const clientPlugin = clientSupportPlugins[story.file?.supportPluginId];
		const pluginModule = clientPlugin ? await clientPlugin() : null;
		language = pluginModule?.getSourceLanguage?.(story.file?.component);
		return pluginModule?.generateSourceCode(target, language);
	});
	return result?.origin === "generated" && language ? {
		...result,
		language
	} : result;
}
var receivedSettings = reactive({});
function applyPreviewSettings(settings) {
	Object.assign(receivedSettings, settings);
	if ("globals" in settings) setHistoireGlobals(settings.globals);
	if ("colorScheme" in settings) applyRuntimeColorScheme(settings.colorScheme);
	document.documentElement.setAttribute("dir", settings.textDirection);
	const contrastColor = getContrastColor(settings);
	document.documentElement.style.setProperty("--histoire-contrast-color", contrastColor);
	if (histoireConfig.autoApplyContrastColor) document.documentElement.style.color = contrastColor;
}
function getContrastColor(setting) {
	return histoireConfig.backgroundPresets.find((preset) => preset.color === setting.backgroundColor)?.contrastColor ?? "unset";
}
//#endregion
export { observeRuntimeLayout as _, applyPreviewSettings as a, toRawDeep as b, createRuntimeState as c, customLogos as d, getDynamicSourceCode as f, isDark$1 as g, installRuntimeHostChannels as h, WorkbenchStateLayout_default as i, createRuntimeStatePresets as l, installRuntimeEventScope as m, GenericRenderStory_default as n, createClientId as o, histoireConfig as p, WorkbenchEmptyState_default as r, createClientUuid as s, GenericMountStory_default as t, createStandalonePresetStorage as u, setupControlsDocument as v, setupPluginApi as y };
