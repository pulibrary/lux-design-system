const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/dist-DjyOHM1d.js","assets/vendor-Dus3wX5f.js","assets/rolldown-runtime-D7D4PA-g.js","assets/preload-helper-C-oUlkXR.js"])))=>i.map(i=>d[i]);
import { C as restoreControlsFocus, S as reconcileControlsOptionFocus, T as useLoadingDelay, _ as getControlElement, b as moveControlsOptionFocus, c as HstPulsatingDisc, d as HstText, g as getControlComponent, h as focusControlsSelectedOption, l as HstSelect, m as createPropOverridePatch, n as HstButton, o as HstJson, p as LoadingDelayBoundary, r as HstButtonGroup, t as BuiltinIcon, u as HstSwitch, v as getControlStateKeys, w as useHistoireControls } from "./controls-DpdwHd4q-B-vQPCyU.js";
import { Bn as canOpenHistoireTargetInEditor, Gc as HISTOIRE_WIRE_LIMITS, Hn as getAcceptedHistoireSessionDescriptor, Jn as requestHistoireOpenInEditor, Kn as isHistoirePrimaryMountActive, Ol as isHistoireProjectFileOrigin, Pl as parseStoryRouteQuery, Rl as resolveStoryRouteSelection, Sl as getHistoireTargetKey, Un as getHistoireDocsPolicy, Wn as getHistoireSessionDescriptor, Xn as selectHistoireStoryLink, Yn as requestHistoireStatePreset, Zn as waitForHistoireSelection, er as configureHistoireMountControls, kl as isStoryRouteHash, nr as subscribeHistoireMountEvents, qc as HistoireSdkError, rr as createLoadingDelay, tr as postHistoireMountEvent } from "./vendor-Dus3wX5f.js";import { onUpdated, withCtx, onErrorCaptured, onScopeDispose, defineComponent, provide, watch, renderSlot, Fragment, withDirectives, watchEffect, resolveDynamicComponent, openBlock, effectScope, onDeactivated, render, guardReactiveProps, ref, renderList, h, Teleport, normalizeStyle, onBeforeUnmount, toHandlers, computed, inject, shallowReactive, mergeProps, toValue, normalizeProps, createElementBlock, normalizeClass, createCommentVNode, unref, onUnmounted, markRaw, toRaw, createBlock, triggerRef, shallowRef, nextTick, shallowReadonly, toRef, onActivated, onMounted, createVNode, createSlots, reactive, getCurrentInstance } from "./b-vue--8DWN1iH.js";import { getHistoireFiniteMatrixValues, measureWireValue } from "./dist-AS4Ta3cT.js";import { Dropdown as kt, Tooltip as Vt } from "./b-floating-vue-BwKpgYQs.js";
import { t as __vitePreload } from "./preload-helper-C-oUlkXR.js";
import { t as createContributionKeys } from "./keys-DWIOS_k-.js";
//#region node_modules/@histoire/app/node_modules/@histoire/plugin-kit/dist/builtins.js
/** Built-in inspector tabs in display order; plugin tabs follow them in every host. */
var BUILTIN_INSPECTOR_TABS = Object.freeze([
	{
		id: "builtin:props",
		value: "",
		label: "Props"
	},
	{
		id: "builtin:docs",
		value: "docs",
		label: "Docs"
	},
	{
		id: "builtin:events",
		value: "events",
		label: "Events"
	},
	{
		id: "builtin:tests",
		value: "tests",
		label: "Tests"
	}
]);
//#endregion
//#region node_modules/@histoire/app/node_modules/@histoire/plugin-kit/dist/host/generation.js
/**
* Generation tokens. Each scope (host, plugin, selection, frame, action) owns one
* `AbortController`. Operations capture the scope when they start and drop their result
* when `active` turned false meanwhile, so a stale generation can never register,
* update or publish into the current one.
*/
/**
* Creates a scope that retires when any parent signal aborts.
* Parent listeners are removed on retirement so long-lived parents do not accumulate them.
* @param parents Parent signals; `undefined` entries are ignored.
*/
function createScope(...parents) {
	const controller = new AbortController();
	const linked = parents.filter((signal) => signal !== void 0);
	/** Aborts once and detaches from parents. */
	function retire() {
		if (controller.signal.aborted) return;
		for (const parent of linked) parent.removeEventListener("abort", retire);
		controller.abort();
	}
	if (linked.some((parent) => parent.aborted)) controller.abort();
	else for (const parent of linked) parent.addEventListener("abort", retire, { once: true });
	return {
		signal: controller.signal,
		get active() {
			return !controller.signal.aborted;
		},
		retire,
		child: () => createScope(controller.signal)
	};
}
//#endregion
//#region node_modules/@histoire/app/node_modules/@histoire/plugin-kit/dist/host/frames.js
/**
* Key under which a host exposes its {@link PluginFrameService} on the root context it passes to
* `createExtensionHost`. `Symbol.for` lets separately bundled hosts share it without an import.
*/
var PLUGIN_FRAMES_SERVICE = Symbol.for("@histoire/plugin-kit/frames");
/** Coded failure without a runtime protocol dependency. */
function failure$1(code, message) {
	return Object.assign(/* @__PURE__ */ new Error(`[histoire plugin] ${message}`), { code });
}
/**
* Identity of a frame list: changes only when an actor of the plugin attaches or detaches.
* @param frames Frames listed for one plugin.
*/
function listKey(frames) {
	return JSON.stringify(frames.map((frame) => [frame.key, frame.actorId]));
}
/**
* `api.frames` of one plugin. Channels and failure subscriptions belong to the plugin and are
* released with it; hosts without frame messaging report the service unavailable.
* @param options Plugin identity, root context and ownership hooks.
* @param options.id Plugin id.
* @param options.context Root context, possibly carrying the frame service.
* @param options.signal Plugin scope signal.
* @param options.reportError Records a diagnostic attributed to the plugin.
* @param options.track Ties a resource to the plugin lifetime.
*/
function createPluginFrames(options) {
	const service = Reflect.get(options.context, PLUGIN_FRAMES_SERVICE);
	if (service && !options.signal.aborted) options.track(service.onError(options.id, options.reportError));
	const list = () => service && !options.signal.aborted ? service.list(options.id) : [];
	return {
		list,
		window(frame) {
			return options.signal.aborted ? void 0 : service?.window?.(options.id, frame);
		},
		subscribe(listener) {
			if (!service || options.signal.aborted) return () => {};
			let last = listKey(list());
			return options.track(service.subscribe(() => {
				const next = listKey(list());
				if (next === last) return;
				last = next;
				try {
					listener();
				} catch (error) {
					options.reportError(error);
				}
			}));
		},
		open(frame) {
			if (!service) throw failure$1("CAPABILITY_UNAVAILABLE", "frame channels are unavailable in this host");
			if (options.signal.aborted) throw failure$1("RUNTIME_CHANGED", `plugin "${options.id}" was disposed`);
			return service.open(options.id, frame, options.signal);
		}
	};
}
//#endregion
//#region node_modules/@histoire/app/node_modules/@histoire/plugin-kit/dist/render/workbench-components.js
/** Pending plain loading presentations, keyed by their owned container. */
var pendingStates = /* @__PURE__ */ new WeakMap();
/** Cancels a plain loading state without changing content. */
function cancelPlainLoadingState(container) {
	pendingStates.get(container)?.cancel();
	pendingStates.delete(container);
}
/**
* Provide/inject key under which a Vue host provides its {@link WorkbenchComponents}.
*
* Registered with `Symbol.for` so the workbench, native hosts and a plugin's own copy of
* plugin-kit agree on it without importing each other.
*/
var WORKBENCH_COMPONENTS_KEY = Symbol.for("histoire.plugin-kit.workbench-components");
/**
* Renders `state` into `container` as plain, unstyled markup (title and detail inside a
* `status` or `alert` region), replacing its children; `null` empties it. Used for DOM views
* whose host has no styled renderer.
* @param container Element owned by the view.
* @param state State to show, or `null` to clear.
*/
function renderPlainWorkbenchState(container, state) {
	const pending = pendingStates.get(container);
	if (state?.kind === "loading" && pending) {
		pending.update(state);
		return;
	}
	cancelPlainLoadingState(container);
	if (!state) {
		container.replaceChildren();
		return;
	}
	const document = container.ownerDocument;
	if (state.kind === "loading") {
		const marker = document.createComment("loading");
		container.replaceChildren(marker);
		let latest = state;
		let region;
		const delay = createLoadingDelay(() => {
			if (marker.parentNode === container && container.childNodes.length === 1) region = renderPlainState(container, latest);
			else pendingStates.delete(container);
		});
		pendingStates.set(container, {
			cancel: delay.dispose,
			update(value) {
				latest = value;
				if (region?.parentNode === container && container.childNodes.length === 1) region = renderPlainState(container, latest);
			}
		});
		delay.setPending(true);
		return;
	}
	renderPlainState(container, state);
}
/** Renders one settled state without scheduling. */
function renderPlainState(container, state) {
	const document = container.ownerDocument;
	const region = document.createElement("div");
	region.setAttribute("role", state.kind === "error" ? "alert" : "status");
	region.setAttribute("data-histoire-state", state.kind);
	const title = document.createElement("strong");
	title.textContent = state.title;
	region.append(title);
	if (state.detail) {
		const detail = document.createElement("p");
		detail.textContent = state.detail;
		region.append(detail);
	}
	container.replaceChildren(region);
	return region;
}
//#endregion
//#region node_modules/@histoire/app/node_modules/@histoire/plugin-kit/dist/render/view-binding.js
/**
* Provide/inject key of the {@link WorkbenchViewBinding} around each Vue view.
*
* Registered with `Symbol.for` so separate copies of plugin-kit (the workbench's and a
* plugin's own install) agree on it; the key itself carries no framework dependency.
*/
var WORKBENCH_VIEW_KEY = Symbol.for("histoire.plugin-kit.workbench-view");
//#endregion
//#region node_modules/@histoire/app/node_modules/@histoire/plugin-kit/dist/session/context.js
/**
* Navigation for hosts without workbench routes: stories are selected through the session;
* tabs, panes, settings and canvas views do not exist and are ignored with a warning, so a
* plugin never changes a host-owned URL.
* @param session Session selecting stories.
* @param warn Receives ignored destinations; `console.warn` by default.
*/
function createSessionNavigation(session, warn = (message) => console.warn(message)) {
	const ignore = (kind) => (id) => warn(`[histoire plugin] ${kind} "${id ?? ""}" is not available in this host`);
	return Object.freeze({
		selectStory: async (input) => {
			if (!session.selection) throw Object.assign(/* @__PURE__ */ new Error("[histoire plugin] story selection is not available in this host"), { code: "CAPABILITY_UNAVAILABLE" });
			await session.selection.select(input);
		},
		openInspectorTab: ignore("inspector tab"),
		openPane: ignore("pane"),
		openSettings: ignore("settings section"),
		openCanvasView: ignore("canvas view")
	});
}
/**
* Key of the source generation. Revisions (content publications) keep the generation:
* a story edit must not abort unrelated pending actions.
* @param session Session.
*/
function sourceKey(session) {
	const source = session.getSnapshot().source;
	return source ? JSON.stringify([
		source.url,
		source.sourceId,
		source.epoch
	]) : "";
}
/**
* Key of the selected target.
* @param session Session.
*/
function selectionKey(session) {
	const target = session.getSnapshot().selection;
	return target ? JSON.stringify([target.storyId, target.variantId]) : "";
}
/**
* Snapshot of the selection exposed on the context; same object until the target changes.
* @param session Session.
*/
function freezeSelection(session) {
	const target = session.getSnapshot().selection;
	return Object.freeze({ target: target ? Object.freeze({
		storyId: target.storyId,
		variantId: target.variantId
	}) : null });
}
/**
* Runs every listener, isolating failures: one throwing plugin listener must not skip the
* others. Failures are logged since the session context has no plugin attribution.
* @param listeners Listeners to run; copied so (un)subscribing during a run is safe.
* @param kind Listener kind, for the log.
*/
function notify(listeners, kind) {
	for (const listener of [...listeners]) try {
		listener();
	} catch (error) {
		console.error(`[histoire plugin] ${kind} listener failed`, error);
	}
}
/**
* Creates a root-scoped context from public session methods (standalone workbench, native Vue,
* React and plain DOM hosts share it). Selection and source changes rotate generation scopes;
* actions capture the current scope when they start, so a later change aborts them.
* @param options Session, mode and services.
*/
function createSessionContext(options) {
	const { session } = options;
	const lifetime = createScope();
	const listeners = /* @__PURE__ */ new Set();
	const catalogListeners = /* @__PURE__ */ new Set();
	let catalog = session.getSnapshot().catalog;
	let source = {
		key: sourceKey(session),
		scope: lifetime.child()
	};
	let selection = {
		key: selectionKey(session),
		scope: source.scope.child(),
		value: freezeSelection(session)
	};
	/**
	* Rotates scopes whose key changed. Called on every publication and before handing out a
	* signal, so a caller reading synchronously after a change never captures a stale scope.
	* @returns Whether a context value changed.
	*/
	function synchronize() {
		if (!lifetime.active) return false;
		const nextSource = sourceKey(session);
		const nextSelection = selectionKey(session);
		if (nextSource === source.key && nextSelection === selection.key) return false;
		if (nextSource !== source.key) {
			source.scope.retire();
			source = {
				key: nextSource,
				scope: lifetime.child()
			};
		} else selection.scope.retire();
		selection = {
			key: nextSelection,
			scope: source.scope.child(),
			value: freezeSelection(session)
		};
		return true;
	}
	const stop = session.subscribe(() => {
		const nextCatalog = session.getSnapshot().catalog;
		const catalogChanged = lifetime.active && nextCatalog !== catalog;
		catalog = nextCatalog;
		const changed = synchronize();
		if (catalogChanged) notify(catalogListeners, "catalog");
		if (changed) notify(listeners, "context");
	});
	const capabilities = /* @__PURE__ */ new Set([
		"catalog",
		"navigation",
		"preferences"
	]);
	if (options.devEvents) capabilities.add("devEvents");
	if (options.frames) capabilities.add("frames");
	if (options.tests) capabilities.add("tests");
	const context = {
		capabilities,
		source: Object.freeze({ mode: options.mode ?? "remote" }),
		catalog: Object.freeze({
			list: () => session.catalog.list(),
			getStory: (storyId) => session.catalog.getStory(storyId),
			search: (query) => session.catalog.search(query),
			subscribe: (listener) => {
				if (!lifetime.active) return () => {};
				const entry = () => listener();
				catalogListeners.add(entry);
				return () => void catalogListeners.delete(entry);
			}
		}),
		get selection() {
			synchronize();
			return selection.value;
		},
		navigation: options.navigation ?? createSessionNavigation(session),
		...options.devEvents ? { devEvents: options.devEvents } : {},
		...options.tests ? { tests: options.tests } : {},
		subscribe(listener) {
			if (!lifetime.active) return () => {};
			const entry = () => listener();
			listeners.add(entry);
			return () => void listeners.delete(entry);
		}
	};
	if (options.frames) Object.defineProperty(context, PLUGIN_FRAMES_SERVICE, { value: options.frames });
	return {
		context: Object.freeze(context),
		selectionSignal() {
			synchronize();
			return selection.scope.signal;
		},
		sourceSignal() {
			synchronize();
			return source.scope.signal;
		},
		close() {
			if (!lifetime.active) return;
			lifetime.retire();
			stop();
			listeners.clear();
			catalogListeners.clear();
		}
	};
}
//#endregion
//#region node_modules/@histoire/app/node_modules/@histoire/plugin-kit/dist/session/frames.js
/** Coded failure matching SDK error codes without a runtime SDK dependency. */
function failure(code, message) {
	return Object.assign(/* @__PURE__ */ new Error(`[histoire plugin] ${message}`), { code });
}
/**
* Wraps a session channel so the plugin's listeners are released when `signal` aborts, and
* later posts reject instead of reaching a frame the plugin no longer owns.
* @param channel Session channel bound to one actor.
* @param signal Plugin lifetime.
*/
function ownedChannel(channel, signal) {
	const listeners = /* @__PURE__ */ new Set();
	signal.addEventListener("abort", () => {
		for (const off of [...listeners]) off();
		listeners.clear();
	}, { once: true });
	return Object.freeze({
		post: (type, data) => signal.aborted ? Promise.reject(failure("RUNTIME_CHANGED", "plugin was disposed")) : channel.post(type, data),
		on(type, listener) {
			if (signal.aborted) return () => {};
			const off = channel.on(type, listener);
			const release = () => {
				if (listeners.delete(release)) off();
			};
			listeners.add(release);
			return release;
		},
		getDroppedCount: () => channel.getDroppedCount()
	});
}
/**
* Frame service of a native host backed by a remote session's `plugins` API, for
* `createSessionContext({ frames })`. Lists and opens only actors of frames the session itself
* mounted; a frame failure inside the book is not observable remotely, so `onError` never fires.
* @param plugins `session.plugins`.
* @param options Frame key mapping.
*/
function createSessionFrameService(plugins, options = {}) {
	const frameKey = options.frameKey ?? getHistoireTargetKey;
	/** Attached actors, empty while disconnected or when the book lacks the plugin. */
	function actors(pluginId) {
		try {
			return plugins.actors(pluginId);
		} catch {
			return [];
		}
	}
	return Object.freeze({
		list: (pluginId) => actors(pluginId).map((actor) => Object.freeze({
			key: frameKey(actor.target),
			target: actor.target,
			actorId: actor.actorId
		})),
		open(pluginId, frame, signal) {
			if (signal.aborted) throw failure("RUNTIME_CHANGED", `plugin "${pluginId}" was disposed`);
			const actorId = frame.actorId ?? actors(pluginId).filter((actor) => frameKey(actor.target) === frame.key).at(-1)?.actorId;
			if (!actorId) throw failure("PREVIEW_NOT_READY", "frame plugin is not attached to this frame");
			return ownedChannel(plugins.open(pluginId, { actorId }), signal);
		},
		onError: () => () => {},
		subscribe: (listener) => plugins.subscribe(listener)
	});
}
//#endregion
//#region node_modules/@histoire/app/node_modules/@histoire/plugin-kit/dist/shortcuts.js
/**
* Built-in bindings shared by the standalone workbench and native hosts (native hosts bind the
* global search only). Built-ins take precedence whether or not their surface is mounted.
*/
var BUILTIN_SHORTCUTS = Object.freeze([
	{
		id: "global.search",
		label: "Search",
		keys: ["mod+k"],
		scope: "global"
	},
	{
		id: "global.toggle-ui",
		label: "Toggle UI",
		keys: ["mod+shift+h"],
		scope: "global"
	},
	{
		id: "global.show-ui",
		label: "Show UI",
		keys: ["escape"],
		scope: "global"
	},
	{
		id: "global.theme",
		label: "Toggle dark mode",
		keys: ["mod+shift+d"],
		scope: "global"
	},
	{
		id: "canvas.select",
		label: "Select tool",
		keys: ["v"],
		scope: "canvas"
	},
	{
		id: "canvas.pan",
		label: "Pan tool",
		keys: ["h"],
		scope: "canvas"
	},
	{
		id: "canvas.measure",
		label: "Measure tool",
		keys: ["m"],
		scope: "canvas"
	},
	{
		id: "canvas.comment",
		label: "Comment tool",
		keys: ["c"],
		scope: "canvas",
		devOnly: true
	},
	{
		id: "canvas.pan-hold",
		label: "Hold to pan",
		keys: ["space"],
		scope: "canvas"
	},
	{
		id: "canvas.fit",
		label: "Fit to canvas",
		keys: ["shift+1"],
		scope: "canvas"
	},
	{
		id: "canvas.selection",
		label: "Zoom to selection",
		keys: ["shift+2"],
		scope: "canvas"
	},
	{
		id: "canvas.actual",
		label: "Actual size",
		keys: ["shift+0"],
		scope: "canvas"
	},
	{
		id: "canvas.remount",
		label: "Remount all",
		keys: ["shift+r"],
		scope: "canvas"
	},
	{
		id: "frame.isolated",
		label: "Open isolated",
		keys: ["mod+enter"],
		scope: "frame"
	},
	{
		id: "frame.remount",
		label: "Remount",
		keys: ["r"],
		scope: "frame"
	},
	{
		id: "frame.editor",
		label: "Open in editor",
		keys: ["alt+e"],
		scope: "frame",
		devOnly: true
	},
	{
		id: "frame.source",
		label: "Copy source",
		keys: ["mod+shift+c"],
		scope: "frame"
	},
	{
		id: "frame.tests",
		label: "Run tests",
		keys: ["t"],
		scope: "frame",
		devOnly: true
	},
	{
		id: "frame.screenshot",
		label: "Screenshot",
		keys: ["shift+s"],
		scope: "frame",
		devOnly: true
	},
	{
		id: "frame.comment",
		label: "Comment for AI",
		keys: ["shift+c"],
		scope: "frame",
		devOnly: true
	},
	{
		id: "comment.screenshot",
		label: "Capture screenshot for AI message",
		keys: ["mod+shift+s"],
		scope: "comment",
		devOnly: true
	},
	{
		id: "comment.attach",
		label: "Attach files to AI message",
		keys: ["mod+u"],
		scope: "comment",
		devOnly: true
	}
]);
/** Normalizes equivalent modifier spellings for duplicate detection. */
function normalize(binding) {
	const parts = binding.toLowerCase().split("+").map((value) => value.trim());
	const key = parts.pop();
	return [...parts.sort(), key].join("+");
}
/** Platform aliases overlap explicit Control/Command bindings on supported hosts. */
function concreteBindings(binding) {
	const value = normalize(binding);
	return value.split("+").includes("mod") ? ["ctrl", "meta"].map((modifier) => normalize(value.replace(/\bmod\b/, modifier))) : [value];
}
/**
* Whether two bindings share a scope and at least one concrete key combination.
* @param a First binding.
* @param b Second binding.
*/
function shortcutBindingsOverlap(a, b) {
	return a.scope === b.scope && a.keys.some((key) => b.keys.some((value) => concreteBindings(value).some((binding) => concreteBindings(key).includes(binding))));
}
/**
* Built-in shortcut overlapping `binding`, bound or not.
* @param binding Candidate keys and scope.
*/
function findBuiltinShortcutConflict(binding) {
	return BUILTIN_SHORTCUTS.find((item) => shortcutBindingsOverlap(item, binding));
}
/**
* Why a plugin shortcut cannot bind, checked once at registration in every host: its scope has
* no surface in the host, it overlaps a built-in (built-ins take precedence whether or not their
* surface is mounted), or it overlaps an already bound shortcut of the same scope. The returned
* error is recorded as a `report` diagnostic; the shortcut's command stays available.
* @param shortcut Candidate shortcut.
* @param options Bound shortcuts and host scopes.
* @returns The diagnostic error, or `undefined` when the shortcut can bind.
*/
function findPluginShortcutConflict(shortcut, options = {}) {
	const prefix = `[histoire] shortcut "${shortcut.id}" (${shortcut.keys.join(", ")})`;
	if (options.scopes && !options.scopes.includes(shortcut.scope)) return /* @__PURE__ */ new Error(`${prefix} uses scope "${shortcut.scope}", which this host does not have, and is disabled`);
	const builtin = findBuiltinShortcutConflict(shortcut);
	if (builtin) return /* @__PURE__ */ new Error(`${prefix} conflicts with built-in "${builtin.id}" and is disabled`);
	for (const existing of options.bound ?? []) if (shortcutBindingsOverlap(existing, shortcut)) return /* @__PURE__ */ new Error(`${prefix} conflicts with "${existing.id}" and is disabled`);
}
/** Shortcut contributions already rejected (and reported) per host. */
var rejectedByHost = /* @__PURE__ */ new WeakMap();
/**
* Tracks `shortcut` contributions of a host without a shortcut registry (native Vue, React or
* DOM hosts). Each contribution is checked once, when it is committed, with
* {@link findPluginShortcutConflict}; a rejected one gets one `report` diagnostic and never
* binds. A contribution leaving the registry frees its keys for later registrations.
* @param host Extension host whose registry is observed.
* @param scopes Focus scopes the host routes key events to; `global` only by default.
*/
function createPluginShortcutBindings(host, scopes = ["global"]) {
	const bound = /* @__PURE__ */ new Set();
	const rejected = rejectedByHost.get(host) ?? /* @__PURE__ */ new WeakSet();
	rejectedByHost.set(host, rejected);
	let last;
	/** Applies a registry snapshot; the same frozen snapshot means no shortcut changed. */
	function sync() {
		const snapshot = host.contributions("shortcut");
		if (snapshot === last) return;
		last = snapshot;
		const current = new Set(snapshot);
		for (const shortcut of bound) if (!current.has(shortcut)) bound.delete(shortcut);
		for (const shortcut of snapshot) {
			if (bound.has(shortcut) || rejected.has(shortcut)) continue;
			const conflict = findPluginShortcutConflict(shortcut, {
				bound,
				scopes
			});
			if (!conflict) {
				bound.add(shortcut);
				continue;
			}
			rejected.add(shortcut);
			host.reportViewError(shortcut.id, conflict, "report");
		}
	}
	sync();
	const stop = host.subscribe(sync);
	return {
		match(event, eventScopes, accept) {
			for (const scope of eventScopes) for (const shortcut of bound) if (shortcut.scope === scope && shortcut.keys.some((keys) => matchesShortcut(keys, event)) && accept?.(shortcut) !== false) return shortcut;
		},
		dispose() {
			stop();
			bound.clear();
		}
	};
}
/**
* Whether `event` matches one binding exactly (no extra modifiers; `mod` is command or control,
* digits match their physical key).
* @param binding Binding such as `mod+shift+k`.
* @param event Keyboard event.
*/
function matchesShortcut(binding, event) {
	const parts = normalize(binding).split("+");
	const key = parts.pop();
	const mod = parts.includes("mod");
	if (event.altKey !== parts.includes("alt") || event.shiftKey !== parts.includes("shift")) return false;
	if (mod ? !(event.metaKey || event.ctrlKey) : event.metaKey !== parts.includes("meta") || event.ctrlKey !== parts.includes("ctrl")) return false;
	return /^\d$/.test(key) && event.code === `Digit${key}` || (key === "space" ? event.code === "Space" || event.key === " " : event.key.toLowerCase() === key);
}
/**
* Whether a key event target edits text (inputs, selects, content-editable, textbox roles);
* shortcuts skip those unless they explicitly allow input. No global DOM realm required.
* @param target Event target.
*/
function isEditableTarget(target) {
	return Boolean(target?.closest?.("input, textarea, select, [contenteditable=\"true\"], [role=\"textbox\"]"));
}
//#endregion
//#region node_modules/@histoire/app/dist/bundled/chunks/extensions-D4ZHok30.js
/** Each Vue tree owns its context; no active provider or controller globals. */
var histoireContextKey = Symbol("HistoireProvider");
/** Resolve current provider with clear setup failure for independent parts. */
function useHistoireContext() {
	const context = inject(histoireContextKey);
	if (!context) throw new Error("HistoireProvider is required");
	return context;
}
/** Bind resource to both child scope and provider teardown, cleaning exactly once. */
function useHistoireResource(cleanup) {
	const dispose = useHistoireContext().own(cleanup);
	onScopeDispose(dispose);
	return dispose;
}
/** Observe coherent SDK snapshots without deep proxying frozen DTOs or leaking listeners. */
function useHistoireSnapshot() {
	const { session } = useHistoireContext();
	const snapshot = shallowRef(session.getSnapshot());
	useHistoireResource(session.subscribe((value) => snapshot.value = value));
	return shallowReadonly(snapshot);
}
/** Typed optional prop shared by native render-function components. */
function partClassesProp() {
	return {
		type: Object,
		default: void 0
	};
}
/** Keep package marker classes first and append caller utilities without dropping either. */
function mergePartClass(defaultClass, customClass) {
	return customClass ? `${defaultClass} ${customClass}`.trim() : defaultClass;
}
/** Opt-in state layout wrapper; default slot DOM stays unchanged without host classes. */
function renderPartState(content, className) {
	return className ? h("div", { class: className }, [content]) : content;
}
/** Local FloatingVue component with teleport constrained to owning provider. */
function createLocalFloating(name, component) {
	return defineComponent({
		name,
		inheritAttrs: false,
		setup(_props, { attrs, slots, expose }) {
			const context = useHistoireContext();
			const floating = shallowRef(null);
			let shown = false;
			let active = true;
			let visibilityVersion = 0;
			let anchor;
			let root = null;
			expose({ onResize: () => floating.value?.onResize() });
			/** Capture this trigger's keyboard origin, never a neighboring provider control. */
			function onShow() {
				shown = true;
				visibilityVersion++;
				const trigger = floating.value?.$el;
				const focused = trigger?.ownerDocument.activeElement;
				anchor = focused && trigger?.contains(focused) ? focused : trigger?.querySelector("button, a[href], input, select, textarea, [tabindex]") ?? void 0;
			}
			/** Forget focus ownership once this overlay closes by click or lifecycle. */
			function onHide() {
				shown = false;
				visibilityVersion++;
			}
			/** Vendor autofocus runs after animation frames even if hidden; own guarded focus instead. */
			function onApplyShow() {
				const optOut = attrs.noAutoFocus ?? attrs["no-auto-focus"];
				if (optOut || optOut === "") return;
				const instance = floating.value;
				const version = visibilityVersion;
				nextTick().then(() => {
					if (!active || !shown || version !== visibilityVersion || floating.value !== instance) return;
					const trigger = instance?.$el;
					const id = trigger?.getAttribute("aria-describedby") ?? trigger?.querySelector("[aria-describedby]")?.getAttribute("aria-describedby");
					if (!id) return;
					const popper = Array.from(root?.querySelectorAll("[id]") ?? []).find((element) => element.id === id);
					if (popper?.isConnected) popper.focus();
				}).catch(context.reportError);
			}
			/** Escape never reaches another provider or unrelated host shortcuts. */
			function onKeydown(event) {
				if (!shown || event.key !== "Escape") return;
				event.preventDefault();
				event.stopPropagation();
				floating.value?.hide({ skipDelay: true });
				if (anchor?.isConnected) anchor.focus();
			}
			onMounted(() => {
				root = context.root.value;
				root?.addEventListener("keydown", onKeydown);
			});
			useHistoireResource(() => {
				active = false;
				shown = false;
				visibilityVersion++;
				root?.removeEventListener("keydown", onKeydown);
			});
			return () => h(component, mergeProps(attrs, {
				ref: floating,
				container: context.overlay.value ?? false,
				onShow,
				onHide,
				onApplyShow,
				noAutoFocus: true
			}), slots);
		}
	});
}
/** Native dropdown with provider-owned teleport and no host plugin installation. */
var HistoireDropdown = createLocalFloating("HistoireDropdown", kt);
/** Native tooltip with provider-owned teleport and no global configuration. */
var HistoireTooltip = createLocalFloating("HistoireTooltip", Vt);
/** Convert viewport anchor into provider padding box, including transformed hosts. */
function providerOverlayRect(root, anchor) {
	const rect = root.getBoundingClientRect();
	const scaleX = root.offsetWidth ? rect.width / root.offsetWidth : 1;
	const scaleY = root.offsetHeight ? rect.height / root.offsetHeight : 1;
	return {
		x: (anchor.x - rect.x) / scaleX - root.clientLeft,
		y: (anchor.y - rect.y) / scaleY - root.clientTop,
		width: anchor.width / scaleX,
		height: anchor.height / scaleY
	};
}
/** Fit complete choices inside FloatingVue's content box, including fractional borders. */
function observeControlsMenuBounds(list, height) {
	const inner = list.closest(".v-popper__inner");
	const view = list.ownerDocument.defaultView;
	let active = true;
	let delivered = false;
	let previous;
	/** Use the vendor's boundary constraint, never its height resulting from our own cap. */
	function update() {
		if (!active || !inner || !view) return;
		const style = view.getComputedStyle(inner);
		const maximum = Number.parseFloat(style.maxHeight);
		if (!Number.isFinite(maximum) && previous !== void 0) return;
		const borders = (Number.parseFloat(style.borderTopWidth) || 0) + (Number.parseFloat(style.borderBottomWidth) || 0);
		const value = Number.isFinite(maximum) ? Math.max(0, Math.floor(maximum - borders)) : void 0;
		if (!delivered || value !== previous) {
			delivered = true;
			previous = value;
			height(value);
		}
	}
	const resize = inner && view?.ResizeObserver ? new view.ResizeObserver(update) : void 0;
	const mutation = inner && view?.MutationObserver ? new view.MutationObserver(update) : void 0;
	if (inner) {
		resize?.observe(inner);
		mutation?.observe(inner, {
			attributes: true,
			attributeFilter: ["style"]
		});
	}
	update();
	return {
		update,
		close() {
			if (!active) return;
			active = false;
			try {
				resize?.disconnect();
			} finally {
				mutation?.disconnect();
			}
		}
	};
}
/** Scoped finite presentation; values/callbacks remain inside controls sandbox. */
var HistoireControlsOverlayHost = defineComponent({
	name: "HistoireControlsOverlayHost",
	props: { request: {
		type: Object,
		required: true
	} },
	emits: { result: (_id, _result) => true },
	setup(props, { emit }) {
		const context = useHistoireContext();
		const list = ref(null);
		const popper = ref(null);
		const maximumHeight = ref();
		let bounds;
		let active = true;
		/** Echo opaque overlay identity; late hide can never resolve replacement menu. */
		function result(value) {
			if (active) emit("result", props.request.id, value);
		}
		/** Preserve current keyboard focus when a resized scrollport gets a new cap. */
		function setMaximumHeight(value) {
			maximumHeight.value = value;
			const owner = list.value;
			nextTick().then(() => {
				if (!active || !owner || list.value !== owner) return;
				const focused = owner.ownerDocument.activeElement;
				if (focused?.getAttribute("role") === "option" && owner.contains(focused)) focused.scrollIntoView({
					block: "nearest",
					inline: "nearest"
				});
			}).catch((error) => {
				if (active && list.value === owner) context.reportError(error);
			});
		}
		/** Focus only after actual popper shown; owner identity checked again by controller. */
		async function focusSelected() {
			await nextTick();
			const options = props.request.overlay;
			if (!active || options?.kind !== "select") return;
			bounds?.close();
			bounds = list.value ? observeControlsMenuBounds(list.value, setMaximumHeight) : void 0;
			await nextTick();
			if (!active) return;
			focusControlsSelectedOption(list.value);
		}
		/** Tab closes before finite cross-frame traversal; Escape returns source anchor. */
		function keydown(event) {
			if (event.key === "Tab" || event.key === "Escape") {
				event.preventDefault();
				event.stopPropagation();
				result({
					restoreFocus: true,
					...event.key === "Tab" ? { focusDirection: event.shiftKey ? "previous" : "next" } : {}
				});
			} else moveControlsOptionFocus(list.value, event);
		}
		watch(() => props.request.overlay, (overlay) => {
			if (!active || overlay?.kind !== "select") return;
			if (!overlay.items.length) result({ restoreFocus: true });
			else reconcileControlsOptionFocus(list.value);
		}, {
			deep: true,
			flush: "post"
		});
		watch(() => props.request.anchor, async () => {
			await nextTick();
			popper.value?.onResize?.();
			bounds?.update();
		});
		useHistoireResource(() => {
			active = false;
			bounds?.close();
		});
		return () => {
			const overlay = props.request.overlay;
			if (!overlay || !context.root.value || !context.overlay.value) return null;
			const rect = providerOverlayRect(context.root.value, props.request.anchor);
			const options = overlay.kind === "select" ? overlay : void 0;
			const tooltip = overlay.kind === "tooltip" ? overlay : void 0;
			return h(Teleport, { to: context.overlay.value }, h(options ? HistoireDropdown : HistoireTooltip, {
				ref: popper,
				key: props.request.id,
				shown: true,
				triggers: [],
				autoHide: !!options,
				autoSize: !!options,
				autoBoundaryMaxSize: true,
				placement: tooltip?.placement ?? "bottom",
				distance: tooltip?.distance ?? 8,
				noAutoFocus: true,
				eagerMount: true,
				class: "histoire-controls-anchor",
				style: {
					left: `${rect.x}px`,
					top: `${rect.y}px`,
					width: `${rect.width}px`,
					height: `${rect.height}px`
				},
				onApplyShow: focusSelected,
				onHide: () => result({ restoreFocus: false })
			}, {
				default: () => h("span", { "aria-hidden": true }),
				popper: () => options ? h("div", {
					"ref": list,
					"role": "listbox",
					"aria-label": options.label ?? "Options",
					"class": "histoire-controls-options",
					"data-histoire-control-appearance": context.root.value?.dataset.histoireAppearance,
					"style": maximumHeight.value === void 0 ? void 0 : { "--histoire-control-menu-boundary": `${maximumHeight.value}px` },
					"onKeydown": keydown
				}, options.items.map((item) => h(HstButton, {
					"key": item.id,
					"type": "button",
					"role": "option",
					"color": "flat",
					"disabled": item.disabled,
					"aria-selected": item.id === options.selectedId,
					"onClick": () => !item.disabled && result({
						itemId: item.id,
						restoreFocus: true
					})
				}, { default: () => item.label }))) : h("span", {
					role: "tooltip",
					class: "histoire-controls-tooltip"
				}, tooltip?.content)
			}));
		};
	}
});
/** Native editors share ordered patches so sibling automatic props retain each other's edits. */
var queues = /* @__PURE__ */ new WeakMap();
/** JSON editor initialization and incoming projections are not fresh user mutations. */
function sameValue(value, current) {
	if (Object.is(value, current)) return true;
	if (!value || !current || typeof value !== "object" || typeof current !== "object") return false;
	try {
		return JSON.stringify(value) === JSON.stringify(current);
	} catch {
		return false;
	}
}
/** Each editor retains newest local intent while source acknowledgments publish earlier values. */
function useHistoireControlEdit(snapshot, read) {
	const context = useHistoireContext();
	const draft = shallowRef(null);
	let active = true;
	let pending = false;
	let queued = null;
	/** Target and source changes revoke queued edits even if field name is reused. */
	function owner() {
		const value = snapshot.value;
		return JSON.stringify([
			value.source,
			value.selection,
			value.runtime.runtimeId
		]);
	}
	/** Join sibling edits, recomputing patches from latest accepted mirror at admission. */
	async function flush() {
		if (pending) return;
		pending = true;
		try {
			while (queued) {
				if (!active) break;
				const edit = queued;
				queued = null;
				const operation = (queues.get(context.session) ?? Promise.resolve()).catch(() => {}).then(() => {
					if (active && edit.owner === owner()) return edit.write();
				});
				queues.set(context.session, operation);
				try {
					await operation;
				} catch (error) {
					if (active && edit.owner === owner()) context.reportError(error);
				}
				if (active && edit.owner === owner() && !queued) draft.value = null;
			}
		} finally {
			pending = false;
		}
	}
	watch(owner, () => {
		queued = null;
		draft.value = null;
	}, { flush: "sync" });
	useHistoireResource(() => {
		active = false;
		queued = null;
		draft.value = null;
	});
	return {
		/** Runtime projection resumes only after latest local edit is acknowledged. */
		value: computed(() => draft.value ? draft.value.value : read()),
		/** Coalesce intermediate keystrokes without losing final user intent. */
		set(value, write, force = false) {
			if (!active || !force && sameValue(value, draft.value ? draft.value.value : read())) return;
			draft.value = { value };
			queued = {
				owner: owner(),
				write
			};
			flush();
		}
	};
}
/**
* JSON editors cannot round-trip every cloneable state graph. Never rewrite
* unsupported values into strings or omit fields to make them editable.
*/
function renderHistoireControl(type, props, slots) {
	const component = getControlComponent(type);
	if (component === HstJson && props.modelValue !== void 0) try {
		measureWireValue(toRaw(props.modelValue), {
			mode: "json",
			maxBytes: HISTOIRE_WIRE_LIMITS.state
		});
	} catch {
		const hasLabelActions = !!slots?.["label-actions"];
		const label = [h("span", { class: "histoire-control-title" }, String(props.title ?? ""))];
		if (hasLabelActions) label.push(h("span", { class: "histoire-control-label-actions" }, slots?.["label-actions"]?.()), h("span", { class: "histoire-control-type" }, String(props["data-histoire-control-type"] ?? "unknown")));
		return h("div", {
			"role": "group",
			"class": hasLabelActions ? [props.class, "histoire-prop-control-unavailable"] : void 0,
			"aria-label": props["aria-label"] ?? props.title
		}, [h("span", { class: "histoire-control-label" }, label), h("output", "JSON editing unavailable")]);
	}
	return h(component, props, slots);
}
/** Automatic props use same editor mapping and retain runtime-owned definitions. */
var PropControl = defineComponent({
	name: "HistoirePropControl",
	props: {
		index: {
			type: Number,
			required: true
		},
		definition: {
			type: Object,
			required: true
		}
	},
	setup(props) {
		const context = useHistoireContext();
		const snapshot = useHistoireSnapshot();
		const edit = useHistoireControlEdit(snapshot, () => {
			const overrides = ((snapshot.value.state?.value)?._hPropState)?.[props.index];
			return overrides && Object.hasOwn(overrides, props.definition.name) ? overrides[props.definition.name] : props.definition.value;
		});
		/** Deleting one override restores runtime default without rewriting definitions. */
		function patch(value, remove = false) {
			const { index, definition } = props;
			edit.set(remove ? definition.value : value, async () => {
				const state = context.session.getSnapshot().state?.value;
				if (state) await context.session.state.patch(createPropOverridePatch(state, index, definition.name, value, remove));
			}, remove);
		}
		return () => {
			const overrides = ((snapshot.value.state?.value)?._hPropState)?.[props.index];
			const present = !!overrides && Object.hasOwn(overrides, props.definition.name);
			const control = {
				"class": "histoire-prop-control",
				"title": `${props.definition.name}${present ? " *" : ""}`,
				"aria-label": props.definition.name,
				"data-histoire-control-type": props.definition.types?.join(" | ") || "unknown",
				"modelValue": edit.value.value,
				"placeholder": present ? void 0 : props.definition.default,
				"onUpdate:modelValue": patch
			};
			const slots = { "label-actions": () => h(HstButton, {
				"color": "flat",
				"type": "button",
				"class": "histoire-prop-control-reset",
				"iconOnly": true,
				"disabled": !present,
				"aria-label": `Remove ${props.definition.name} override`,
				"onClick": () => patch(void 0, true)
			}, { default: () => h(BuiltinIcon, {
				icon: "carbon:reset",
				width: 16,
				height: 16,
				class: "histoire-prop-control-reset-icon"
			}) }) };
			const values = getHistoireFiniteMatrixValues(props.definition.values ?? props.definition.enum);
			if (values?.length) {
				const selected = values.findIndex((value) => value === edit.value.value);
				return h(HstButtonGroup, {
					...control,
					"class": "histoire-prop-control histoire-prop-control-finite",
					"modelValue": selected < 0 ? void 0 : String(selected),
					"options": values.map((value, index) => ({
						value: String(index),
						label: typeof value === "string" && values.some((other) => typeof other !== "string" && String(other) === value) ? JSON.stringify(value) : String(value)
					})),
					"onUpdate:modelValue": (token) => {
						const index = values.findIndex((_value, index) => String(index) === token);
						if (index !== -1) patch(values[index]);
					}
				}, slots);
			}
			return renderHistoireControl(props.definition.types?.[0], control, slots);
		};
	}
});
/** Native editor changes cleaned mirror through canonical session patch. */
var StateControl = defineComponent({
	name: "HistoireStateControl",
	props: { field: {
		type: String,
		required: true
	} },
	setup(props) {
		const context = useHistoireContext();
		const snapshot = useHistoireSnapshot();
		const edit = useHistoireControlEdit(snapshot, () => (snapshot.value.state?.value)?.[props.field]);
		return () => {
			const state = snapshot.value.state?.value;
			if (!state || !Object.hasOwn(state, props.field)) return null;
			return renderHistoireControl(typeof state[props.field], {
				"class": "histoire-state-control",
				"title": props.field,
				"data-histoire-control-type": typeof state[props.field],
				"modelValue": edit.value.value,
				"onUpdate:modelValue": (value) => {
					const field = props.field;
					edit.set(value, () => context.session.state.patch({ [field]: value }));
				}
			});
		};
	}
});
/** Render generic state and auto props from readonly runtime projection only. */
var GenericControls = defineComponent({
	name: "HistoireGenericControls",
	props: {
		/** Host utilities for documented component parts; package markers remain intact. */
		classes: partClassesProp(),
		/** Include generic state fields when no custom controls were provided. */
		showState: {
			type: Boolean,
			default: true
		}
	},
	setup(props) {
		const snapshot = useHistoireSnapshot();
		return () => {
			const state = snapshot.value.state?.value;
			if (!state) return null;
			const definitions = Array.isArray(state._hPropDefs) ? state._hPropDefs : [];
			return h("div", { class: "histoire-generic-controls" }, [...props.showState ? getControlStateKeys(state).map((field) => h(StateControl, {
				key: field,
				field
			})) : [], ...definitions.map((component) => component && typeof component === "object" && typeof component.index === "number" && Array.isArray(component.props) ? h("fieldset", {
				key: component.index,
				class: props.classes?.fieldset
			}, [h("legend", { class: props.classes?.legend }, String(component.name ?? "Component")), ...component.props.filter((prop) => prop && typeof prop.name === "string").map((definition) => h(PropControl, {
				key: definition.name,
				index: component.index,
				definition
			}))]) : null)]);
		};
	}
});
/** Preset editing stays inside the provider-owned dropdown, beside its select. */
var PresetMenu = defineComponent({
	name: "HistoirePresetMenu",
	props: {
		/** Host utilities for documented component parts; package markers remain intact. */
		classes: partClassesProp(),
		/** Opaque runtime ID; initial state intentionally has no saved preset actions. */
		selectedId: {
			type: String,
			required: true
		},
		/** Current saved label, used only to seed a rename draft. */
		selectedLabel: {
			type: String,
			default: ""
		},
		/** Runtime operation in flight disables opening another management action. */
		disabled: {
			type: Boolean,
			default: false
		},
		/** Parent retains document ownership and reports runtime errors. */
		action: {
			type: Function,
			required: true
		}
	},
	setup(props) {
		const trigger = shallowRef(null);
		const content = shallowRef(null);
		const shown = shallowRef(false);
		const mode = shallowRef("actions");
		const label = shallowRef("");
		const busy = shallowRef(false);
		let active = true;
		let focusVersion = 0;
		let openLast = false;
		let visible = false;
		/** Guard delayed focus against closed or retired dropdown content. */
		async function focusContent() {
			const version = ++focusVersion;
			await nextTick();
			if (!active || !shown.value || focusVersion !== version) return;
			const input = content.value?.querySelector("input");
			const actions = content.value?.querySelectorAll("[role=\"menuitem\"]:not(:disabled)");
			(input ?? actions?.[openLast ? actions.length - 1 : 0])?.focus();
			input?.select();
			openLast = false;
		}
		/** Only an explicit dismissal restores this dropdown's trigger focus. */
		function close(restore = false) {
			const wasShown = shown.value;
			shown.value = false;
			focusVersion++;
			if (restore && wasShown && trigger.value?.isConnected) trigger.value.focus();
		}
		/** A new opening starts at actions, never a stale name draft. */
		function open(last = false) {
			if (props.disabled) return;
			mode.value = "actions";
			label.value = "";
			openLast = last;
			shown.value = true;
			if (visible) focusContent();
		}
		/** Reveal a name field only for actions that need one. */
		function edit(next) {
			mode.value = next;
			label.value = next === "rename" ? props.selectedLabel : "";
			focusContent();
		}
		/** Acknowledge before closing; retired requests cannot publish UI or focus. */
		async function run(input) {
			if (busy.value) return;
			busy.value = true;
			try {
				if (await props.action(input) && active) close(true);
			} finally {
				if (active) busy.value = false;
			}
		}
		/** Enter commits a non-empty name without submitting any caller-owned form. */
		function submit() {
			const value = label.value.trim();
			if (!value || busy.value) return;
			if (mode.value === "save") run({
				action: "save",
				label: value
			});
			else if (mode.value === "rename" && props.selectedId) run({
				action: "rename",
				id: props.selectedId,
				label: value
			});
		}
		/** Menu navigation skips unavailable preset actions; Tab resumes beside trigger. */
		function keydown(event) {
			if (event.key === "Tab" && mode.value === "actions") {
				event.preventDefault();
				event.stopPropagation();
				close();
				restoreControlsFocus(trigger.value, {
					restoreFocus: true,
					focusDirection: event.shiftKey ? "previous" : "next"
				});
				return;
			}
			if (mode.value !== "actions") {
				if (event.key === "Enter" && event.target === content.value?.querySelector("input")) {
					event.preventDefault();
					event.stopPropagation();
					submit();
				}
				return;
			}
			const actions = Array.from(content.value?.querySelectorAll("[role=\"menuitem\"]:not(:disabled)") ?? []);
			const index = actions.indexOf(content.value?.ownerDocument.activeElement);
			const next = event.key === "ArrowDown" ? (index + 1) % actions.length : event.key === "ArrowUp" ? (index - 1 + actions.length) % actions.length : event.key === "Home" ? 0 : event.key === "End" ? actions.length - 1 : void 0;
			if (next === void 0 || !actions.length) return;
			event.preventDefault();
			event.stopPropagation();
			actions[next]?.focus();
		}
		/** Dismiss when keyboard traversal leaves this menu or its name form. */
		async function focusout() {
			const owner = content.value;
			await nextTick();
			if (!active || !shown.value || owner !== content.value) return;
			const focused = owner?.ownerDocument.activeElement;
			if (focused && !owner?.contains(focused) && focused !== trigger.value) close();
		}
		useHistoireResource(() => {
			active = false;
			focusVersion++;
		});
		return () => h(HistoireDropdown, {
			class: "histoire-preset-dropdown",
			placement: "bottom-end",
			distance: 6,
			triggers: [],
			shown: shown.value,
			noAutoFocus: true,
			autoBoundaryMaxSize: true,
			onApplyShow: () => {
				visible = true;
				focusContent();
			},
			onApplyHide: () => {
				visible = false;
			},
			onHide: () => close()
		}, {
			default: () => h(HstButton, {
				"color": "flat",
				"ref": (value) => {
					trigger.value = getControlElement(value);
				},
				"type": "button",
				"class": mergePartClass("histoire-preset-trigger", props.classes?.trigger),
				"iconOnly": true,
				"aria-label": "Manage presets",
				"aria-haspopup": "menu",
				"aria-expanded": shown.value,
				"disabled": props.disabled,
				"onClick": () => shown.value ? close(true) : open(),
				"onKeydown": (event) => {
					if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
					event.preventDefault();
					event.stopPropagation();
					open(event.key === "ArrowUp");
				}
			}, { default: () => h("svg", {
				"viewBox": "0 0 16 16",
				"width": 16,
				"height": 16,
				"fill": "currentColor",
				"aria-hidden": true
			}, [
				4,
				8,
				12
			].map((cy) => h("circle", {
				cx: 8,
				cy,
				r: 1.25
			}))) }),
			popper: () => mode.value === "actions" ? h("div", {
				"ref": content,
				"class": "histoire-preset-menu histoire-control-popover",
				"role": "menu",
				"aria-label": "Preset actions",
				"onKeydown": keydown,
				"onFocusout": focusout
			}, [
				h(HstButton, {
					color: "flat",
					type: "button",
					role: "menuitem",
					tabindex: -1,
					disabled: busy.value,
					onClick: () => edit("save")
				}, { default: () => "Save preset" }),
				h(HstButton, {
					color: "flat",
					type: "button",
					role: "menuitem",
					tabindex: -1,
					disabled: busy.value || !props.selectedId,
					onClick: () => edit("rename")
				}, { default: () => "Rename preset" }),
				h(HstButton, {
					color: "flat",
					type: "button",
					role: "menuitem",
					tabindex: -1,
					disabled: busy.value || !props.selectedId,
					onClick: () => {
						run({
							action: "delete",
							id: props.selectedId
						});
					}
				}, { default: () => "Delete preset" })
			]) : h("div", {
				"ref": content,
				"class": "histoire-preset-form histoire-control-popover",
				"role": "form",
				"aria-label": mode.value === "save" ? "Save preset" : "Rename preset",
				"aria-busy": busy.value,
				"onKeydown": keydown,
				"onFocusout": focusout
			}, [h(HstText, {
				"layout": "inline",
				"aria-label": "Preset name",
				"placeholder": "Preset name",
				"maxlength": 120,
				"modelValue": label.value,
				"disabled": busy.value,
				"onUpdate:modelValue": (value) => {
					label.value = value;
				}
			}), h("div", { class: "histoire-preset-form-actions" }, [h(HstButton, {
				color: "flat",
				type: "button",
				disabled: busy.value,
				onClick: () => {
					mode.value = "actions";
					focusContent();
				}
			}, { default: () => "Cancel" }), h(HstButton, {
				color: "flat",
				type: "button",
				disabled: busy.value || !label.value.trim(),
				onClick: submit
			}, { default: () => mode.value === "save" ? "Save" : "Rename" })])])
		});
	}
});
/** Memory-only runtime-owned presets; host receives opaque IDs and labels only. */
var StatePresets = defineComponent({
	name: "HistoireStatePresets",
	props: {
		/** Host utilities for documented component parts; package markers remain intact. */
		classes: partClassesProp(),
		/** First-party inspector prefixes select choices with their preset context. */
		compact: {
			type: Boolean,
			default: false
		}
	},
	setup(props, { expose }) {
		const context = useHistoireContext();
		const snapshot = useHistoireSnapshot();
		const items = shallowRef([]);
		const selected = shallowRef("");
		const pending = shallowRef(false);
		let generation = 0;
		let operationGeneration = 0;
		let documentIdentity = "";
		let active = true;
		/** Source publication retires commands while surviving document presets remain valid. */
		function owner() {
			const value = snapshot.value;
			return JSON.stringify([
				value.status,
				value.stale,
				value.source,
				value.selection,
				value.runtime.mountId,
				value.runtime.runtimeId,
				value.runtime.status
			]);
		}
		/** Captured source and document own operation, error and selection publication. */
		async function action(input) {
			if (pending.value) return false;
			const token = operationGeneration;
			pending.value = true;
			try {
				let result;
				if (input.action === "reset") {
					await context.session.state.reset();
					result = { items: items.value };
				} else result = await requestHistoireStatePreset(context.session, input);
				if (!active || operationGeneration !== token) return false;
				items.value = result.items;
				if (result.selectedId) selected.value = result.selectedId;
				else if (input.action === "apply") selected.value = input.id;
				if (input.action === "delete" || input.action === "reset") selected.value = "";
				return true;
			} catch (error) {
				if (active && operationGeneration === token) context.reportError(error);
				return false;
			} finally {
				if (active && operationGeneration === token) pending.value = false;
			}
		}
		watch(owner, () => {
			operationGeneration++;
			pending.value = false;
			const value = snapshot.value;
			const identity = JSON.stringify([
				value.source?.sourceId,
				value.source?.epoch,
				value.runtime.runtimeId,
				value.runtime.status,
				value.selection
			]);
			if (identity !== documentIdentity) {
				documentIdentity = identity;
				generation++;
				items.value = [];
				selected.value = "";
			}
			if (value.status === "ready" && !value.stale && value.runtime.status === "ready") action({ action: "list" });
		}, {
			immediate: true,
			flush: "sync"
		});
		useHistoireResource(() => {
			active = false;
			generation++;
			operationGeneration++;
		});
		expose({
			busy: () => pending.value,
			reset: () => action({ action: "reset" })
		});
		return () => h("div", { class: [mergePartClass("histoire-state-presets", props.classes?.root), props.compact ? "histoire-state-presets-compact" : ""] }, [h(HstSelect, {
			"layout": "inline",
			"aria-label": "State preset",
			"modelValue": selected.value,
			"disabled": pending.value,
			"options": [{
				value: "",
				label: props.compact ? "Preset: Initial state" : "Initial state"
			}, ...items.value.map((item) => ({
				value: item.id,
				label: props.compact ? `Preset: ${item.label}` : item.label
			}))],
			"onUpdate:modelValue": (id) => {
				action(id ? {
					action: "apply",
					id
				} : { action: "reset" });
			}
		}), h(PresetMenu, {
			key: generation,
			selectedId: selected.value,
			selectedLabel: items.value.find((item) => item.id === selected.value)?.label,
			disabled: pending.value,
			action,
			classes: { trigger: props.classes?.trigger }
		})]);
	}
});
/** Native generic editors and explicit source-owned custom-controls replica. */
var HistoireControls = defineComponent({
	name: "HistoireControls",
	props: {
		/** Host utilities for documented component parts; package markers remain intact. */
		classes: partClassesProp(),
		/** First-party compact inspector keeps preset management behind disclosure. */
		compactPresets: {
			type: Boolean,
			default: false
		},
		/** Shows the state toolbar (preset menu and reset). Hide it when the host only wants the editors. */
		presets: {
			type: Boolean,
			default: true
		}
	},
	setup(props, { slots }) {
		const context = useHistoireContext();
		const snapshot = useHistoireSnapshot();
		const container = shallowRef(null);
		const overlay = shallowRef(null);
		const presets = shallowRef(null);
		const hasControls = shallowRef();
		const failure = shallowRef(null);
		let mount;
		let off = () => {};
		let client = false;
		let removed = false;
		let closing = Promise.resolve();
		/** Teardown invalidates UI immediately; stale focus/height cannot reach replacement. */
		function unmount() {
			const current = mount;
			mount = void 0;
			overlay.value = null;
			hasControls.value = void 0;
			failure.value = null;
			off();
			off = () => {};
			if (current) closing = current.unmount().catch(context.reportError);
			return closing;
		}
		/** Only active menu may resolve local opaque choice. */
		function result(id, value) {
			if (!mount || overlay.value?.id !== id) return;
			overlay.value = null;
			postHistoireMountEvent(mount, "overlay.result", {
				id,
				...value
			});
		}
		/** SDK internal seam already validates port/source/canonical document ownership. */
		function receive(event) {
			const value = event.payload;
			if (event.event === "overlay.close") {
				if (overlay.value?.id === value.id) overlay.value = null;
			} else if (event.event === "overlay.open" || event.event === "overlay.update") {
				if (event.event === "overlay.update" && overlay.value?.id !== value.id) return;
				overlay.value = {
					...value,
					type: "__histoire:controls-overlay",
					storyId: event.target.storyId,
					variantId: event.target.variantId
				};
			} else if (event.event === "controls.height") {
				if (typeof value.hasControls === "boolean") hasControls.value = value.hasControls;
				const iframe = container.value?.querySelector("iframe");
				if (iframe) iframe.style.height = `${hasControls.value ? value.height : 0}px`;
			} else if (event.event === "focus.changed" && value.direction) restoreControlsFocus(container.value?.querySelector("iframe") ?? null, {
				restoreFocus: true,
				focusDirection: value.direction
			});
		}
		/** Primary loss is unavailable, never an invitation to create hidden runtime. */
		async function reconcile() {
			const current = snapshot.value;
			if (current.runtime.status !== "ready" || !current.selection?.variantId) {
				await unmount();
				return;
			}
			if (!client || removed || mount || !container.value) return;
			await closing;
			if (removed || snapshot.value.runtime.runtimeId !== current.runtime.runtimeId || mount) return;
			try {
				mount = context.session.mount(container.value, { surface: "controls" });
				configureHistoireMountControls(mount, true);
				off = subscribeHistoireMountEvents(mount, receive);
				const owned = mount;
				owned.ready.catch(async (error) => {
					if (removed || mount !== owned || snapshot.value.runtime.runtimeId !== current.runtime.runtimeId) return;
					context.reportError(error);
					await unmount();
					if (!removed && snapshot.value.runtime.runtimeId === current.runtime.runtimeId) {
						hasControls.value = false;
						failure.value = error;
					}
				});
			} catch (error) {
				if (removed || snapshot.value.runtime.runtimeId !== current.runtime.runtimeId) return;
				context.reportError(error);
				await unmount();
				if (!removed && snapshot.value.runtime.runtimeId === current.runtime.runtimeId) {
					hasControls.value = false;
					failure.value = error;
				}
			}
		}
		watch([
			() => snapshot.value.runtime.runtimeId,
			() => snapshot.value.runtime.status,
			() => snapshot.value.selection?.storyId,
			() => snapshot.value.selection?.variantId
		], () => {
			overlay.value = null;
			failure.value = null;
			reconcile();
		}, { flush: "sync" });
		onMounted(() => {
			client = true;
			reconcile();
		});
		useHistoireResource(() => {
			removed = true;
			return unmount();
		});
		const loadingVisible = useLoadingDelay(() => snapshot.value.runtime.status === "ready" && !!snapshot.value.selection?.variantId && hasControls.value === void 0 && !failure.value, () => snapshot.value.runtime.runtimeId);
		return () => h("section", {
			"class": mergePartClass("histoire-controls", props.classes?.root),
			"aria-label": "Controls",
			"aria-busy": snapshot.value.runtime.status === "ready" && hasControls.value === void 0
		}, [
			snapshot.value.runtime.status !== "ready" || !snapshot.value.selection?.variantId ? renderPartState(slots.unavailable?.() ?? h("div", { role: "status" }, "Variant unavailable"), props.classes?.state) : !props.presets ? null : h("div", { class: "histoire-controls-presets" }, [h(StatePresets, {
				ref: presets,
				compact: props.compactPresets,
				classes: {
					root: props.classes?.presets,
					trigger: props.classes?.presetTrigger
				}
			}), h(HstButton, {
				"color": "flat",
				"type": "button",
				"class": mergePartClass("histoire-controls-reset", props.classes?.reset),
				"iconOnly": true,
				"aria-label": "Reset state",
				"title": "Reset state",
				"disabled": !presets.value || presets.value.busy(),
				"onClick": () => {
					presets.value?.reset();
				}
			}, { default: () => h(BuiltinIcon, {
				"icon": "carbon:reset",
				"width": 16,
				"height": 16,
				"aria-hidden": "true"
			}) })]),
			h("div", {
				"ref": container,
				"class": "histoire-custom-controls",
				"data-test-id": "story-controls-sandbox",
				"style": hasControls.value === void 0 ? {
					position: "fixed",
					left: "0",
					top: "0",
					opacity: 0,
					pointerEvents: "none",
					width: `${context.root.value ? context.size.value.width : 420}px`,
					height: "32px",
					zIndex: -2147483647
				} : {
					visibility: hasControls.value ? "visible" : "hidden",
					height: hasControls.value ? "auto" : "1px"
				}
			}),
			failure.value ? h("div", { class: "histoire-controls-failure" }, [h("p", { role: "alert" }, `Custom controls unavailable: ${failure.value?.message ?? String(failure.value)}`), h(HstButton, {
				color: "flat",
				type: "button",
				onClick: () => {
					failure.value = null;
					hasControls.value = void 0;
					reconcile();
				}
			}, { default: () => "Retry controls" })]) : null,
			snapshot.value.runtime.status === "ready" && snapshot.value.selection?.variantId ? hasControls.value === void 0 ? loadingVisible.value ? h(LoadingDelayBoundary, null, () => renderPartState(slots.loading?.() ?? h("div", { role: "status" }, "Loading controls"), props.classes?.state)) : null : h(GenericControls, {
				showState: hasControls.value === false,
				classes: props.classes
			}) : null,
			overlay.value ? h(HistoireControlsOverlayHost, {
				key: overlay.value.id,
				request: overlay.value,
				onResult: result
			}) : null
		]);
	}
});
/** One read owner spans fetch, sanitization, and highlighting; abandoned work stays observed. */
function createHistoireContentController(session, identity, read, publish) {
	let active = true;
	let generation = 0;
	let owner = identity();
	let unsubscribe;
	/** Referential state identity also handles cyclic runtime mirrors without JSON serialization. */
	const same = (left, right) => left.length === right.length && left.every((value, index) => value === right[index]);
	/** Refresh clears old content synchronously and checks ownership after all asynchronous preparation. */
	async function refresh() {
		if (!active) return;
		const current = ++generation;
		owner = identity();
		const captured = owner;
		const snapshot = session.getSnapshot();
		if (snapshot.status !== "ready" || snapshot.stale) {
			publish({
				status: "idle",
				value: null,
				error: null
			});
			return;
		}
		publish({
			status: "loading",
			value: null,
			error: null
		});
		try {
			const value = await read();
			if (active && current === generation && same(captured, identity())) publish({
				status: value === null ? "idle" : "ready",
				value,
				error: null
			});
		} catch (error) {
			if (active && current === generation && same(captured, identity())) publish({
				status: "error",
				value: null,
				error
			});
		}
	}
	/** Local appearance observers avoid a second read after SDK already published same owner. */
	function refreshIfChanged() {
		return same(owner, identity()) ? Promise.resolve() : refresh();
	}
	return {
		refresh,
		refreshIfChanged,
		/** Client mount opts into data reads; SSR component setup does not access DOM. */
		start() {
			if (!unsubscribe && active) unsubscribe = session.subscribe(() => void refreshIfChanged());
			return refresh();
		},
		/** Provider owns observer/publication only; caller-owned session remains alive. */
		close() {
			active = false;
			generation++;
			unsubscribe?.();
			unsubscribe = void 0;
		}
	};
}
/** Find exact ID within panel only; avoid selector injection and host document anchors. */
function scrollDocsAnchor(root, hash) {
	let id;
	try {
		id = decodeURIComponent(hash.replace(/^#/, ""));
	} catch {
		return false;
	}
	if (!id) return false;
	const target = Array.from(root.querySelectorAll("[id]")).find((element) => element.id === id);
	if (!target) return false;
	const panel = root.closest("[data-histoire-docs-scroll]") ?? root;
	const bounds = panel.getBoundingClientRect();
	const scale = panel.offsetHeight > 0 && Number.isFinite(bounds.height) && bounds.height > 0 ? bounds.height / panel.offsetHeight : 1;
	const delta = (target.getBoundingClientRect().top - bounds.top) / scale - panel.clientTop;
	if (!Number.isFinite(delta)) return false;
	panel.scrollTop += delta;
	return true;
}
/** Normalize inert markup before final sanitizer; output is never inserted unsanitized. */
function normalizeDocsLinks(html, base, document) {
	const template = document.createElement("template");
	template.innerHTML = html;
	for (const element of Array.from(template.content.querySelectorAll("*"))) {
		for (const attribute of [
			"href",
			"src",
			"poster",
			"cite"
		]) {
			const value = element.getAttribute(attribute);
			if (!value || attribute === "href" && value.startsWith("#")) continue;
			try {
				const url = new URL(value, base);
				if (!(attribute === "href" ? [
					"http:",
					"https:",
					"mailto:",
					"tel:"
				] : ["http:", "https:"]).includes(url.protocol) || url.username || url.password) element.removeAttribute(attribute);
				else element.setAttribute(attribute, url.href);
			} catch {
				element.removeAttribute(attribute);
			}
		}
		element.removeAttribute("srcset");
		if (element.tagName === "A") {
			if (element.getAttribute("href")?.startsWith("#")) element.removeAttribute("target");
			else element.setAttribute("target", "_blank");
			element.setAttribute("rel", "noopener noreferrer");
		}
	}
	return template.innerHTML;
}
/** Decode finite source route; catalog validates IDs before selection intent. */
function resolveDocsStoryLink(href, base, stories, relativePath) {
	try {
		const book = new URL(base);
		let url = new URL(href, book);
		if (url.origin !== book.origin) return null;
		if (url.pathname === book.pathname && isStoryRouteHash(url.hash)) url = new URL(url.hash.slice(2), book);
		const prefix = `${book.pathname}story`;
		if (url.pathname !== prefix && !url.pathname.startsWith(`${prefix}/`)) return null;
		const encoded = url.pathname.slice(prefix.length).replace(/^\//, "");
		if (encoded.includes("/")) return null;
		const query = parseStoryRouteQuery(url.search);
		const input = resolveStoryRouteSelection({ storyId: decodeURIComponent(encoded) }, query);
		if (!input) return null;
		let matches = stories.filter((story) => story.id === input.storyId);
		if (!matches.length && relativePath) matches = stories.filter((story) => story.relativePath === relativePath);
		if (matches.length !== 1) return null;
		const storyId = matches[0].id;
		const variantId = input.variantId;
		if (variantId !== void 0 && variantId !== null && matches[0].variants.filter((variant) => variant.id === variantId).length !== 1) return null;
		return {
			selection: {
				...input,
				storyId
			},
			...typeof query.tab === "string" ? { panel: query.tab } : {},
			...url.hash ? { anchor: url.hash } : {}
		};
	} catch {
		return null;
	}
}
/** Canonical book link uses catalog-resolved IDs and source router mode, including dot-only IDs. */
function getDocsStoryHref(link, base, mode = "history") {
	const query = new URLSearchParams();
	const dot = /^\.+$/.test(link.selection.storyId);
	if (dot) query.set("storyId", link.selection.storyId);
	if (link.selection.variantId !== void 0 && link.selection.variantId !== null) query.set("variantId", link.selection.variantId);
	if (link.panel) query.set("tab", link.panel);
	const values = [query.toString(), link.selection.variantId === null ? "variantId" : ""].filter(Boolean).join("&");
	const path = `story${dot ? "" : `/${encodeURIComponent(link.selection.storyId)}`}${values ? `?${values}` : ""}${link.anchor ?? ""}`;
	return mode === "hash" ? `${base}#/${path}` : new URL(path, base).href;
}
/** Lazy HTML-only sanitizer belongs to UI; core SDK/protocol never import it or access DOM. */
async function sanitizeDocsHtml(html, document) {
	const window = document.defaultView;
	if (!window) throw new Error("Documentation sanitizer requires mounted document");
	const { default: createDOMPurify } = await globalThis["__vitest_browser_runner__"].wrapDynamicImport(() => __vitePreload(() => import("./purify.es-DhaLjfsW-Dlwtg_O_.js"), []));
	return createDOMPurify(window).sanitize(html, {
		USE_PROFILES: { html: true },
		ADD_ATTR: ["target"],
		FORBID_TAGS: [
			"script",
			"style",
			"iframe",
			"object",
			"embed",
			"link",
			"meta",
			"base",
			"form"
		],
		FORBID_ATTR: [
			"style",
			"srcdoc",
			"action",
			"formaction",
			"autofocus"
		]
	});
}
/** Native remote policy always sanitizes; legacy trusted-local renderer remains standalone adapter. */
async function prepareHistoireDocs(content, base, document, policy = "remote") {
	const html = content.format === "text" ? null : normalizeDocsLinks(content.body, base, document);
	return {
		content,
		html: html === null || policy === "trusted-local" ? html : await sanitizeDocsHtml(html, document)
	};
}
/** Independent data-only documentation; no host story import or host router dependency. */
var HistoireDocs = defineComponent({
	name: "HistoireDocs",
	props: {
		/** Host utilities for documented component parts; package markers remain intact. */
		classes: partClassesProp(),
		anchor: {
			type: String,
			default: ""
		},
		/** Embedded docs open book links without changing the scoped session. */
		storyLinkBehavior: {
			type: String,
			default: "select"
		}
	},
	emits: [
		"content",
		"error",
		"anchor"
	],
	setup(props, { emit, expose }) {
		const context = useHistoireContext();
		const { session } = context;
		const root = shallowRef(null);
		const state = shallowRef({
			status: "idle",
			value: null,
			error: null
		});
		let pendingAnchor;
		let navigation = 0;
		let active = true;
		/** A deferred link/anchor never gains authority over replacement selection or source. */
		function anchorIsCurrent() {
			const value = session.getSnapshot();
			return active && pendingAnchor && value.status === "ready" && !value.stale && value.selection?.storyId === pendingAnchor.storyId && value.selection.variantId === pendingAnchor.variantId && value.source?.sourceId === pendingAnchor.sourceId && value.source.epoch === pendingAnchor.epoch && value.source.revision === pendingAnchor.revision;
		}
		useHistoireResource(session.subscribe(() => {
			if (pendingAnchor && !anchorIsCurrent()) pendingAnchor = void 0;
		}));
		const controller = createHistoireContentController(session, () => {
			const value = session.getSnapshot();
			return [
				value.status,
				value.stale,
				value.source?.epoch,
				value.source?.revision,
				value.selection?.storyId
			];
		}, async () => {
			const snapshot = session.getSnapshot();
			if (!snapshot.selection || !root.value || !snapshot.source) return null;
			const document = root.value.ownerDocument;
			return prepareHistoireDocs(await session.docs.get(snapshot.selection.storyId), snapshot.source.url, document, getHistoireDocsPolicy(session));
		}, (value) => {
			state.value = value;
			if (value.status === "ready") emit("content", value.value.content);
			if (value.status === "error") emit("error", value.error);
		});
		useHistoireResource(() => {
			active = false;
			navigation++;
			controller.close();
		});
		expose({ refresh: controller.refresh });
		onMounted(() => void controller.start());
		watch(() => [
			state.value.value,
			props.anchor,
			context.panels.docs.value?.anchor
		], async () => {
			await nextTick();
			if (root.value && state.value.status === "ready") {
				scrollDocsAnchor(root.value, anchorIsCurrent() ? pendingAnchor.hash : props.anchor || context.panels.docs.value?.anchor || "");
				pendingAnchor = void 0;
			}
		});
		/** Known story links route through same controller; local anchors never touch host URL. */
		function click(event) {
			if (!active || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
			const link = event.target?.closest("a");
			if (!link || !root.value?.contains(link)) return;
			const href = link.getAttribute("href");
			if (!href) return;
			if (href.startsWith("#") && !isStoryRouteHash(href)) {
				event.preventDefault();
				if (scrollDocsAnchor(root.value, href)) emit("anchor", href);
				return;
			}
			const snapshot = session.getSnapshot();
			const target = snapshot.source && resolveDocsStoryLink(href, snapshot.source.url, snapshot.catalog.stories, link.getAttribute("data-histoire-story-path"));
			if (!target && !link.hasAttribute("data-route")) return;
			event.preventDefault();
			if (!target) {
				emit("error", new HistoireSdkError("STORY_NOT_FOUND", "Documentation story link unavailable"));
				return;
			}
			if (props.storyLinkBehavior === "open") {
				const mode = getAcceptedHistoireSessionDescriptor(session).config?.routerMode;
				root.value.ownerDocument.defaultView?.open(getDocsStoryHref(target, snapshot.source.url, mode), "_blank", "noopener,noreferrer");
				return;
			}
			const current = ++navigation;
			selectHistoireStoryLink(session, target).then(async () => {
				const selected = session.getSnapshot();
				if (!active || current !== navigation || selected.status !== "ready" || selected.stale || selected.selection?.storyId !== target.selection.storyId || target.selection.variantId !== void 0 && selected.selection.variantId !== target.selection.variantId || selected.source?.sourceId !== snapshot.source?.sourceId || selected.source?.epoch !== snapshot.source?.epoch || selected.source?.revision !== snapshot.source?.revision) return;
				const anchor = {
					hash: target.anchor ?? "",
					storyId: selected.selection.storyId,
					variantId: selected.selection.variantId,
					sourceId: selected.source.sourceId,
					epoch: selected.source.epoch,
					revision: selected.source.revision
				};
				pendingAnchor = anchor;
				await nextTick();
				if (active && pendingAnchor === anchor && anchorIsCurrent() && root.value && state.value.status === "ready" && state.value.value?.content.storyId === anchor.storyId) {
					scrollDocsAnchor(root.value, anchor.hash);
					pendingAnchor = void 0;
				}
			}).catch((error) => {
				const selected = session.getSnapshot();
				if (active && current === navigation && selected.source?.sourceId === snapshot.source?.sourceId && selected.source?.epoch === snapshot.source?.epoch && selected.source?.revision === snapshot.source?.revision) emit("error", error);
			});
		}
		return () => {
			const value = state.value.value;
			return h("section", {
				"ref": root,
				"class": mergePartClass("histoire-docs", props.classes?.root),
				"aria-label": "Histoire documentation",
				"aria-busy": state.value.status === "loading",
				"onClick": click
			}, [state.value.error ? h("p", { role: "alert" }, state.value.error.message ?? String(state.value.error)) : null, value ? value.html === null ? h("pre", value.content.body) : h("div", { innerHTML: value.html }) : null]);
		};
	}
});
/** First-party standalone dialog can reveal owned search before native focus occurs. */
var HISTOIRE_SEARCH_FOCUS = "histoire:search-focus";
/** Owned source-frame intent toggles chrome in its exact standalone provider. */
var HISTOIRE_TOGGLE_UI = "histoire:toggle-ui";
/** Owned source-frame Escape restores chrome without toggling visible UI off. */
var HISTOIRE_SHOW_UI = "histoire:show-ui";
/** Dispatch a finite visibility intent without bubbling into neighboring providers. */
function requestUiVisibility(root, type) {
	if (!root) return;
	const Event = root.ownerDocument.defaultView?.Event;
	if (Event) root.dispatchEvent(new Event(type, { cancelable: true }));
}
/** Dispatch the finite restore intent on its owning provider root. */
function requestHistoireUiShow(root) {
	requestUiVisibility(root, HISTOIRE_SHOW_UI);
}
/** Dispatch the finite UI-toggle intent on its owning provider root. */
function requestHistoireUiToggle(root) {
	requestUiVisibility(root, HISTOIRE_TOGGLE_UI);
}
/** Owned source-frame intent focuses only this provider's first independent search part. */
function focusHistoireSearch(root) {
	if (!root) return;
	const Event = root.ownerDocument.defaultView?.Event;
	if (Event && !root.dispatchEvent(new Event("histoire:search-focus", { cancelable: true }))) return;
	const input = Array.from(root.querySelectorAll(".histoire-search input[type=\"search\"]")).find((candidate) => candidate.closest(".histoire-provider") === root);
	if (input) {
		input.focus();
		input.select();
	}
}
/** Provider-root listener never claims host or nested-provider keyboard input. */
function useHistoireSearchShortcut(input) {
	const context = useHistoireContext();
	let root = null;
	/** Native bubbling scope handles only explicit search shortcut; no document listener. */
	function keydown(event) {
		const target = event.target;
		if (event.defaultPrevented || event.altKey || !(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== "k" || target?.closest(".histoire-provider") !== root || !input.value) return;
		event.preventDefault();
		event.stopPropagation();
		focusHistoireSearch(root);
	}
	onMounted(() => {
		root = context.root.value;
		root?.addEventListener("keydown", keydown);
	});
	useHistoireResource(() => {
		root?.removeEventListener("keydown", keydown);
		root = null;
	});
}
/** Build native primary wrapper around SDK-owned source runtime; no host story imports. */
function createHistoirePrimary(name, surface) {
	return defineComponent({
		name,
		inheritAttrs: false,
		props: { 
		/** Gutter in CSS pixels around the variant, replacing the story and project padding. */
padding: {
			type: Number,
			default: void 0
		} },
		emits: {
			/** Fires after source runtime readiness, including explicit empty-book readiness. */
			ready: () => true,
			/** Typed source/runtime or primary ownership failure. */
			error: (_error) => true
		},
		setup(props, { attrs, slots, emit, expose }) {
			const context = useHistoireContext();
			const session = context.session;
			const initial = session.getSnapshot();
			const container = shallowRef(null);
			const error = shallowRef();
			const ready = shallowRef(false);
			const loadingVisible = useLoadingDelay(() => !ready.value && !error.value);
			let mount;
			let removed = false;
			let closing;
			let stopFocus;
			let stopReadiness;
			let settled = false;
			let acknowledged = false;
			let selectionChanged = false;
			let readyDocument;
			/** Exposed teardown joins SDK ownership release before caller replaces a primary. */
			function unmount() {
				removed = true;
				stopFocus?.();
				stopReadiness?.();
				closing ??= mount?.unmount() ?? Promise.resolve();
				closing.catch(() => {});
				return closing;
			}
			useHistoireResource(unmount);
			/** Show failures locally and through provider's resource/error boundary. */
			function fail(value) {
				if (removed) return;
				error.value = value;
				emit("error", value);
				context.reportError(value);
			}
			/** Read live ownership rather than adopting a delayed observer's snapshot. */
			function currentSnapshot() {
				const snapshot = session.getSnapshot();
				if (removed || !mount || !isHistoirePrimaryMountActive(session, mount) || snapshot.source?.sourceId !== initial.source?.sourceId || snapshot.runtime.mountId !== mount.id) return;
				return snapshot;
			}
			/** Initial promise may retire; retained primary follows each owned document. */
			function synchronizeReadiness() {
				const snapshot = currentSnapshot();
				selectionChanged ||= snapshot?.selection?.storyId !== initial.selection?.storyId || snapshot?.selection?.variantId !== initial.selection?.variantId;
				const runtime = snapshot?.runtime;
				const currentReady = Boolean(settled && snapshot?.status === "ready" && !snapshot.stale && runtime && (runtime.status === "ready" && runtime.runtimeId || (acknowledged || selectionChanged) && !snapshot.selection?.variantId && !runtime.runtimeId && ["absent", "mounting"].includes(runtime.status)));
				const notify = currentReady && (!ready.value || readyDocument !== runtime?.runtimeId);
				ready.value = currentReady;
				readyDocument = currentReady ? runtime?.runtimeId : void 0;
				if (currentReady) error.value = void 0;
				if (notify) emit("ready");
			}
			onMounted(() => {
				if (removed || !container.value) return;
				try {
					mount = session.mount(container.value, {
						surface,
						...props.padding === void 0 ? {} : { padding: props.padding }
					});
					stopReadiness = session.subscribe(synchronizeReadiness);
					stopFocus = subscribeHistoireMountEvents(mount, (event) => {
						if (event.event !== "focus.changed") return;
						const action = event.payload.action;
						if (action === "search") focusHistoireSearch(context.root.value);
						else if (action === "toggle-ui") requestHistoireUiToggle(context.root.value);
						else if (action === "show-ui") requestHistoireUiShow(context.root.value);
					});
					mount.ready.then(() => {
						if (removed) return;
						settled = acknowledged = true;
						synchronizeReadiness();
					}, (value) => {
						const snapshot = currentSnapshot();
						if (!snapshot) return;
						settled = true;
						if (value instanceof HistoireSdkError && value.code === "RUNTIME_CHANGED" && selectionChanged && snapshot.status === "ready" && !snapshot.stale && !["failed", "stale"].includes(snapshot.runtime.status)) synchronizeReadiness();
						else fail(value);
					});
				} catch (value) {
					fail(value);
				}
			});
			expose({
				unmount,
				get mount() {
					return mount;
				}
			});
			return () => h("div", {
				...attrs,
				"class": ["histoire-primary", attrs.class],
				"data-histoire-surface": surface
			}, [h("div", {
				"ref": container,
				"class": "histoire-primary-frame",
				"aria-busy": !ready.value && !error.value,
				"inert": ready.value ? void 0 : true
			}), error.value ? slots.error?.({ error: error.value }) ?? h("div", {
				role: "alert",
				class: "histoire-primary-status"
			}, error.value instanceof Error ? error.value.message : "Variant failed to render.") : loadingVisible.value && slots.loading ? h(LoadingDelayBoundary, null, slots.loading) : null]);
		}
	});
}
/** Isolated single preview using nearest provider's explicit session. */
var HistoirePreview = createHistoirePrimary("HistoirePreview", "preview");
function u$1(n) {
	return n == null ? "null" : typeof n == "function" ? "a function" : `'${n}'`;
}
function f(n, o, r) {
	if (!r) return o;
	const t = typeof r == "function" ? r(n, o) : n == null ? void 0 : n[r];
	if (t == null) throw new Error(`Key is ${t} on item (keyField is ${u$1(r)})`);
	return t;
}
function e(n, o, r) {
	if (typeof r == "function" && o == null) throw new Error("index is required when using a function keyField");
	return f(n, o ?? 0, r);
}
function st$1(n, o, s) {
	return f(n, o, s);
}
function Be(n, o) {
	return n.map((s, a) => st$1(s, a, o));
}
function xn(n, o, s) {
	const a = [], l = [];
	for (let f = 0; f < n.length; f++) {
		const I = n[f], x = st$1(I, f, o), T = s(I, f, x);
		a.push(x), l.push(typeof T == "number" && T > 0 ? T : null);
	}
	return {
		keys: a,
		sizes: l
	};
}
function bn(n, o, s) {
	if (!n || n.keys.length !== o.length || n.sizes.length !== o.length) return !1;
	for (let a = 0; a < o.length; a++) if (n.keys[a] !== st$1(o[a], a, s)) return !1;
	return !0;
}
function zn(n, o, s) {
	if (!bn(n, o, s)) return {};
	const a = {};
	for (let l = 0; l < n.keys.length; l++) {
		const f = n.sizes[l];
		typeof f == "number" && f > 0 && (a[n.keys[l]] = f);
	}
	return a;
}
function Mn(n, o) {
	if (!n.length || o.length <= n.length) return 0;
	const s = n[0], a = o.indexOf(s);
	if (a <= 0 || a + n.length < o.length && n.length > o.length - a) return 0;
	for (let l = 0; l < n.length; l++) if (o[a + l] !== n[l]) return 0;
	return a;
}
function At(n, o, s, a, l, f = 0) {
	const I = l ?? "start";
	if (I === "nearest") {
		const x = s + a, T = n + o;
		return n >= s && T <= x ? null : n < s ? n + f : T - a + f;
	}
	return I === "end" ? n + o - a + f : I === "center" ? n + (o - a) / 2 + f : n + f;
}
function Tn(n) {
	return n.flowMode && n.direction === "vertical" && !n.gridItems ? "flow" : n.disableTransform ? "position" : "transform";
}
function En(n, o) {
	const s = o.direction === "vertical", a = o.mode ?? "transform", l = {
		visibility: n.nr.used ? "visible" : "hidden",
		pointerEvents: n.nr.used ? void 0 : "none"
	};
	if (a === "flow" ? l.display = n.nr.used ? void 0 : "none" : (l.position = "absolute", l.top = "0px", l.left = "0px", l.display = void 0), a === "position" ? (l[s ? "top" : "left"] = `${n.position}px`, l[s ? "left" : "top"] = `${n.offset}px`, l.transform = "none", l.willChange = "unset") : a === "transform" && (l.transform = s ? `translateY(${n.position}px) translateX(${n.offset}px)` : `translateX(${n.position}px) translateY(${n.offset}px)`, l.willChange = "transform"), o.gridItems && o.itemSize != null) {
		const f = o.itemSecondarySize || o.itemSize;
		l.width = `${s ? f : o.itemSize}px`, l.height = `${s ? o.itemSize : f}px`;
	}
	return l;
}
function Ut(n) {
	return computed(() => toValue(n));
}
function Vn(n, o, s, a, l) {
	const f = Ut(n);
	return {
		el: computed(() => {
			const I = f.value.el;
			return toValue(o ?? I);
		}),
		before: computed(() => {
			const I = f.value.before;
			return toValue(s ?? I);
		}),
		after: computed(() => {
			const I = f.value.after;
			return toValue(a ?? I);
		}),
		scrollParent: computed(() => {
			const I = f.value.scrollParent;
			return toValue(I);
		}),
		callbacks: {
			onResize: () => {
				var I;
				return (I = (l == null ? void 0 : l.onResize) ?? f.value.onResize) == null ? void 0 : I();
			},
			onVisible: () => {
				var I;
				return (I = (l == null ? void 0 : l.onVisible) ?? f.value.onVisible) == null ? void 0 : I();
			},
			onHidden: () => {
				var I;
				return (I = (l == null ? void 0 : l.onHidden) ?? f.value.onHidden) == null ? void 0 : I();
			},
			onUpdate: (I, x, T, N) => {
				var ge;
				return (ge = (l == null ? void 0 : l.onUpdate) ?? f.value.onUpdate) == null ? void 0 : ge(I, x, T, N);
			}
		}
	};
}
var _n = { itemsLimit: 1e3 };
function $t(n) {
	return typeof window < "u" && n === window;
}
var Pn = (() => {
	if (typeof document > "u") return "negative";
	const n = document.createElement("div"), o = document.createElement("div");
	n.style.width = "4px", n.style.height = "1px", n.style.overflow = "auto", n.style.direction = "rtl", o.style.width = "8px", o.style.height = "1px", n.appendChild(o), document.body.appendChild(n), n.scrollLeft = -1;
	const s = n.scrollLeft < 0;
	return document.body.removeChild(n), s ? "negative" : "default";
})();
function pe(n, o, s) {
	return o !== "horizontal" || !s || $t(s) || getComputedStyle(s).direction !== "rtl" ? n : Pn === "negative" ? -n : n;
}
function Fn(n, o, s) {
	return pe(n, o, s);
}
function it$1(n, o, s, a) {
	const l = Fn(s, o, n), f = !!(a != null && a.smooth);
	if ($t(n)) {
		o === "vertical" ? n.scrollTo({
			top: l,
			behavior: f ? "smooth" : "auto"
		}) : n.scrollTo({
			left: l,
			behavior: f ? "smooth" : "auto"
		});
		return;
	}
	if (typeof n.scrollTo == "function") {
		n.scrollTo(o === "vertical" ? {
			top: l,
			behavior: f ? "smooth" : "auto"
		} : {
			left: l,
			behavior: f ? "smooth" : "auto"
		});
		return;
	}
	o === "vertical" ? n.scrollTop = l : n.scrollLeft = l;
}
function Ln(n, o, s, a) {
	if (s) {
		if (a && a !== window) {
			const l = a;
			return o === "vertical" ? l.clientHeight : l.clientWidth;
		}
		return o === "vertical" ? window.innerHeight : window.innerWidth;
	}
	return o === "vertical" ? n.clientHeight : n.clientWidth;
}
var Cn = /auto|scroll/;
function jt(n, o) {
	return n.parentNode === null ? o : jt(n.parentNode, [...o, n]);
}
function ot$1(n, o) {
	return getComputedStyle(n, null).getPropertyValue(o);
}
function Rn(n) {
	return ot$1(n, "overflow") + ot$1(n, "overflow-y") + ot$1(n, "overflow-x");
}
function Wn(n) {
	return Cn.test(Rn(n));
}
function kn(n) {
	if (!(n instanceof HTMLElement || n instanceof SVGElement)) return;
	if (n.parentNode === null) return document.scrollingElement || document.documentElement;
	const o = jt(n.parentNode, []);
	for (let s = 0; s < o.length; s += 1) if (o[s] instanceof Element && Wn(o[s])) return o[s];
	return document.scrollingElement || document.documentElement;
}
function Nn(n, o) {
	if (o) return o;
	if (!n) return;
	const s = kn(n);
	if (s) return typeof window < "u" && window.document && (s === window.document.documentElement || s === window.document.body) ? window : s;
}
var lt$1 = !1;
function Hn() {
	return lt$1;
}
if (typeof window < "u") {
	lt$1 = !1;
	try {
		const n = Object.defineProperty({}, "passive", { get() {
			lt$1 = !0;
		} });
		window.addEventListener("test", null, n);
	} catch {}
}
function D$1(n) {
	return typeof n == "number" ? n : null;
}
function An(n, o, s, a, l) {
	return typeof s == "number" ? s : typeof s == "function" ? s(n, o) || a || void 0 : a || (n == null ? void 0 : n[l ?? "size"]) || void 0;
}
function Bn(n, o, s, a, l, f) {
	return typeof s == "function" ? s(n, o) || a || Number(l) || 0 : a || (n == null ? void 0 : n[f ?? "size"]) || Number(l) || 0;
}
var Yn = 0;
var On = [];
function Un(n) {
	for (let o = 0; o < n.length; o++) n[o];
}
function $n(n, o) {
	return n && typeof n == "object" ? n[o] : void 0;
}
function Ye(n, o) {
	return n.map((s) => $n(s, o));
}
function jn(n, o, s, a) {
	if (n.length !== s.length || o.length !== a.length) return !1;
	for (let l = 0; l < n.length; l++) if (n[l] !== s[l] || o[l] !== a[l]) return !1;
	return !0;
}
function Dn(n) {
	const o = n;
	o._vs_styleStamp++;
}
function Bt(n) {
	const o = n;
	o._vs_visibilityStamp++, o._vs_styleStamp++;
}
function Gn(n, o, s, a) {
	if (s) {
		for (const l of s) a(l);
		return;
	}
	for (let l = n; l < o; l++) a(l);
}
var Yt = 8;
var Ot = 1;
function Jn(n, o, s, a, l, f$2) {
	const I = Ut(n), x = Vn(I, o, s, a, l), T = computed(() => {
		const e = toValue(v().items);
		return Un(e), e;
	}), N = ref([]), ge = ref(0), Se = ref(0), ye = ref(0), le = ref(!1);
	let G = 0, X = 0, ut = 0, at = 0, ct = !1, ee = null;
	const Ue = /* @__PURE__ */ new Map(), $e = /* @__PURE__ */ new Map();
	let Ee = !1, je = 0, dt = 0, De = !1, se = null, ue = null, q = null, Ge = 0, Ie = null, we = null, Ve = [], xe = [], te = null, Y = null, be = null, Xe = !1, ft = !1, mt = !1;
	const _e = /* @__PURE__ */ new Set(), Pe = ref({}), qe = [], ht = { accumulator: 0 };
	function v() {
		return I.value;
	}
	function ae() {
		return (f$2 == null ? void 0 : f$2.pageMode) ?? v().pageMode;
	}
	const M = computed(() => toValue(v().enabled ?? !0)), ze = computed(() => Nn(x.el.value, x.scrollParent.value)), Z = computed(() => {
		const e = T.value;
		return e.length > 0 && typeof e[0] != "object";
	}), Me = computed(() => {
		const e = v();
		if (D$1(e.itemSize) === null) {
			const r = T.value, i = Array.from({ length: r.length });
			ht.accumulator = 0, i[-1] = ht;
			const u = e.minItemSize, d = Pe.value, h = Z.value;
			let S = 1e4, p = 0, z;
			for (let c = 0, m = r.length; c < m; c++) {
				const V = h ? c : f(r[c], c, e.keyField);
				z = Bn(r[c], c, e.itemSize, d[V], u, e.sizeField), z < S && (S = z), p += z;
				const E = qe[c] ?? (qe[c] = {
					accumulator: 0,
					size: void 0
				});
				E.accumulator = p, E.size = z, i[c] = E;
			}
			return qe.length = r.length, Ge = S, i;
		}
		return On;
	}), Dt = computed(() => N.value.filter((e) => (e._vs_visibilityStamp, e.nr.used)).sort((e, t) => e.nr.index - t.nr.index)), Gt = computed(() => {
		const e = v(), t = Z.value ? null : e.keyField;
		return xn(T.value, t, (r, i, u) => An(r, i, e.itemSize, Pe.value[u], e.sizeField));
	});
	function J(e = v()) {
		return e.direction ?? "vertical";
	}
	function ce(e = v()) {
		const t = J(e);
		let r = e.flowMode ?? !1;
		return r && t !== "vertical" && (ft || (console.warn("[vue-recycle-scroller] flowMode only supports vertical lists. Falling back to standard positioning."), ft = !0), r = !1), r && e.gridItems && (mt || (console.warn("[vue-recycle-scroller] flowMode does not support gridItems. Falling back to standard positioning."), mt = !0), r = !1), Tn({
			direction: t,
			disableTransform: e.disableTransform ?? !1,
			flowMode: r,
			gridItems: e.gridItems
		});
	}
	function vt() {
		N.value.sort((e, t) => e.nr.used !== t.nr.used ? e.nr.used ? -1 : 1 : e.nr.used && t.nr.used ? e.nr.index - t.nr.index : e.nr.id - t.nr.id);
	}
	function Ze(e) {
		const t = v();
		return Pe.value = zn(e, T.value, Z.value ? null : t.keyField), Object.keys(Pe.value).length > 0;
	}
	function pt(e) {
		let t = $e.get(e);
		return t || (t = [], $e.set(e, t)), t;
	}
	function Xt(e, t, r, i, u) {
		const d = markRaw({
			id: Yn++,
			index: t,
			used: !0,
			key: i,
			type: u
		}), h = shallowReactive({
			item: r,
			position: 0,
			offset: 0,
			nr: d,
			_vs_styleStamp: 0,
			_vs_visibilityStamp: 0
		});
		return e.push(h), h;
	}
	function qt(e) {
		const t = pt(e);
		if (t && t.length) {
			const r = t.pop();
			return r.nr.used = !0, Bt(r), r;
		}
	}
	function gt(e, t) {
		const r = N.value, i = r.indexOf(e);
		if (i === -1) return;
		const u = Math.max(0, Math.min(t, r.length - 1));
		i !== u && (r.splice(i, 1), r.splice(u, 0, e));
	}
	function Zt(e) {
		gt(e, N.value.length - 1);
	}
	function Jt() {
		const e = N.value;
		let t = 0;
		for (; t < e.length && !e[t].nr.used;) t++;
		let r = 0;
		for (let i = t; i < e.length && e[i].nr.used; i++) r++;
		return {
			activeStart: t,
			activeCount: r,
			headInsertCount: 0
		};
	}
	function Qt(e, t, r) {
		let i = null;
		t < G ? (i = r.activeStart + r.headInsertCount, r.headInsertCount++, r.activeCount++) : t >= X && (i = r.activeStart + r.activeCount, r.activeCount++), i != null && gt(e, i);
	}
	function St(e, t = !1) {
		const r = e.nr.type;
		pt(r).push(e), e.nr.used = !1, e.position = v().hiddenPosition ?? -999999, Bt(e), Ue.delete(e.nr.key), t && Zt(e);
	}
	function Kt() {
		Ue.clear(), $e.clear();
		for (let e = 0, t = N.value.length; e < t; e++) {
			const r = N.value[e];
			r && St(r);
		}
	}
	function Je(e) {
		let t = -1;
		return t = requestAnimationFrame(() => {
			_e.delete(t), e();
		}), _e.add(t), t;
	}
	function yt() {
		for (const e of _e) cancelAnimationFrame(e);
		_e.clear();
	}
	function It() {
		se && (clearTimeout(se), se = null), ue && (clearTimeout(ue), ue = null), q && (clearTimeout(q), q = null), Y && (clearTimeout(Y), Y = null), be && (clearTimeout(be), be = null);
	}
	function Qe() {
		var e, t;
		M.value && ((t = (e = x.callbacks).onResize) == null || t.call(e), le.value && L(!1));
	}
	function Ke() {
		if (!M.value) return;
		te && !Xe && ne();
		const e = v();
		if (!Ee) {
			if (Ee = !0, se) return;
			const t = () => Je(() => {
				Ee = !1;
				const { continuous: r } = L(!1, !0);
				r || (ue && clearTimeout(ue), ue = setTimeout(Ke, e.updateInterval + 100));
			});
			t(), e.updateInterval && (se = setTimeout(() => {
				se = null, Ee && t();
			}, e.updateInterval));
		}
	}
	function en(e, t) {
		var r, i, u, d;
		M.value && le.value && (e || t.boundingClientRect.width !== 0 || t.boundingClientRect.height !== 0 ? ((i = (r = x.callbacks).onVisible) == null || i.call(r), Je(() => {
			L(!1);
		})) : (d = (u = x.callbacks).onHidden) == null || d.call(u));
	}
	function tn() {
		return ze.value ?? window;
	}
	function Fe() {
		const e = x.before.value;
		if (!e) return 0;
		return J(v()) === "vertical" ? e.scrollHeight : e.scrollWidth;
	}
	function de() {
		const e = x.el.value;
		if (!e) return {
			start: 0,
			end: 0
		};
		const r = J(v()), i = r === "vertical";
		let u;
		if (ae()) {
			const d = e.getBoundingClientRect(), h = i ? d.height : d.width, S = ze.value, p = !S || S === window, z = p ? 0 : S.getBoundingClientRect().top, c = p ? 0 : S.getBoundingClientRect().left, m = p ? window.innerHeight : S.clientHeight, V = p ? window.innerWidth : S.clientWidth;
			let E = i ? -(d.top - z) : -(d.left - c), C = i ? m : V;
			E < 0 && (C += E, E = 0), E + C > h && (C = h - E), u = {
				start: E,
				end: E + C
			};
		} else i ? u = {
			start: e.scrollTop,
			end: e.scrollTop + e.clientHeight
		} : u = {
			start: pe(e.scrollLeft, r, e),
			end: pe(e.scrollLeft, r, e) + e.clientWidth
		};
		return u;
	}
	function nn() {
		const e = x.el.value;
		if (!e) return {
			start: 0,
			end: 0
		};
		if (J(v()) === "vertical") {
			const r = pe(e.scrollLeft, "horizontal", e);
			return {
				start: r,
				end: r + e.clientWidth
			};
		}
		return {
			start: e.scrollTop,
			end: e.scrollTop + e.clientHeight
		};
	}
	function rn(e, t, r, i) {
		var S, p, z, c;
		const u = Fe(), d = e.start - i - u, h = e.end + i - u;
		if (G > 0) {
			if (d <= (((S = r[G - 1]) == null ? void 0 : S.accumulator) ?? 0)) return !0;
		}
		if (G < t - 1) {
			if (d > (((p = r[G]) == null ? void 0 : p.accumulator) ?? Number.POSITIVE_INFINITY)) return !0;
		}
		if (X > 1) {
			if (h <= (((z = r[X - 2]) == null ? void 0 : z.accumulator) ?? 0)) return !0;
		}
		if (X < t) {
			if (h > (((c = r[X - 1]) == null ? void 0 : c.accumulator) ?? Number.POSITIVE_INFINITY)) return !0;
		}
		return !1;
	}
	function Le(e) {
		const t = v(), r = D$1(t.itemSize);
		if (r !== null) return r;
		const i = Me.value[e];
		return (i == null ? void 0 : i.size) || Number(t.minItemSize) || 0;
	}
	function on(e) {
		const t = v();
		return En(e, {
			direction: J(t),
			mode: ce(t),
			itemSize: D$1(t.itemSize),
			gridItems: t.gridItems,
			itemSecondarySize: t.itemSecondarySize
		});
	}
	function U(e) {
		var u;
		const t = v(), r = t.gridItems || 1, i = D$1(t.itemSize);
		return e <= 0 ? 0 : i !== null ? Math.floor(e / r) * i : ((u = Me.value[e - 1]) == null ? void 0 : u.accumulator) || 0;
	}
	function wt(e) {
		const t = v(), r = T.value.length, i = t.gridItems || 1, u = D$1(t.itemSize);
		if (!r) return 0;
		if (u !== null) {
			const p = Math.floor(e / u) * i;
			return Math.min(Math.max(p, 0), r - 1);
		}
		let d = 0, h = r - 1, S = 0;
		for (; d <= h;) {
			const p = Math.floor((d + h) / 2);
			U(p) <= e ? (S = p, d = p + 1) : h = p - 1;
		}
		return S;
	}
	function ne() {
		Y && (clearTimeout(Y), Y = null), te = null;
	}
	function ln() {
		Y && clearTimeout(Y), Y = setTimeout(() => {
			te = null, Y = null;
		}, 150);
	}
	function sn(e, t) {
		if (!e.length) {
			ne();
			return;
		}
		const r = Math.max(de().start - Fe(), 0), i = Math.min(wt(r), e.length - 1), u = e[i], d = t ? f(u, i, t) : i, h = Fe() + U(i);
		te = {
			key: d,
			offset: de().start - h
		};
	}
	function xt(e) {
		if (!te) return !1;
		const t = v(), d = Be(e ?? T.value, Z.value ? null : t.keyField).indexOf(te.key);
		if (d === -1) return ne(), !1;
		const h = Fe() + U(d) + te.offset, S = de().start;
		return Math.abs(h - S) < .5 ? !1 : (Xe = !0, Ce(h), Je(() => {
			Xe = !1;
		}), !0);
	}
	function Te() {
		if (fe(), !M.value) return;
		const e = ae() ? tn() : x.el.value;
		e && (Ie = e, Ie.addEventListener("scroll", Ke, Hn() ? { passive: !0 } : !1), ae() && e === window && (we = e, we.addEventListener("resize", Qe)));
	}
	function fe() {
		Ie && (Ie.removeEventListener("scroll", Ke), Ie = null), we && (we.removeEventListener("resize", Qe), we = null);
	}
	function un(e, t, r, i, u, d) {
		const h = Math.ceil(e / t) * r, S = Math.max(0, Math.floor(u.start / r)), p = Math.min(Math.ceil(u.end / r), Math.ceil(e / t)), z = Math.max(0, Math.floor(d.start / i)), c = Math.min(Math.ceil(d.end / i), t), m = [];
		for (let C = S; C < p; C++) {
			const me = C * t;
			for (let w = z; w < c; w++) {
				const g = me + w;
				if (g >= e) break;
				m.push(g);
			}
		}
		const V = m[0] ?? 0, E = m.at(-1) ?? -1;
		return {
			renderedIndices: m,
			startIndex: V,
			endIndex: E + 1,
			visibleStartIndex: V,
			visibleEndIndex: E,
			totalSize: h
		};
	}
	function an() {
		const e = v(), t = D$1(e.itemSize);
		if (!e.gridItems || t == null) return !1;
		const r = x.el.value;
		if (!r) return !1;
		const i = e.itemSecondarySize || t, u = J(e) === "vertical" ? r.clientWidth : r.clientHeight;
		return i * e.gridItems > u;
	}
	function bt(e, t, r, i) {
		if (Math.abs(e - t) !== 1 || t < 0 || t >= r) return e;
		const u = e > t ? U(t) + Le(t) : U(t);
		return Math.abs(u - i) <= Yt ? t : e;
	}
	function zt(e, t, r, i, u) {
		if (Math.abs(e - t) !== 1) return e;
		const d = u ? t - 1 : t;
		if (d < 0 || d >= r) return e;
		const h = e > t ? U(d) + Le(d) : U(d);
		return Math.abs(h - i) <= Yt ? t : e;
	}
	function cn(e, t, r) {
		const i = {
			...e,
			visibleStartIndex: bt(e.visibleStartIndex, ut, t, r.rawViewportStart),
			visibleEndIndex: zt(e.visibleEndIndex, at, t, r.rawViewportEnd, !1),
			startIndex: bt(e.startIndex, G, t, r.renderStart),
			endIndex: zt(e.endIndex, X, t, r.renderEnd, !0)
		};
		i.startIndex > i.visibleStartIndex && (i.startIndex = i.visibleStartIndex);
		const u = Math.min(t, i.visibleEndIndex + 1);
		return i.endIndex < u && (i.endIndex = u), i.endIndex < i.startIndex && (i.endIndex = i.startIndex), i;
	}
	function L(e, t = !1) {
		var Vt, _t, Pt, Ft, Lt, Ct, Rt, Wt, kt;
		if (!M.value) return { continuous: !0 };
		const r = v(), i = D$1(r.itemSize), u = r.gridItems || 1, d = r.itemSecondarySize || i || 0, h = Ge, S = r.typeField, p = Z.value ? null : r.keyField, z = T.value, c = z.length, m = Me.value, V = Ue, E = N.value;
		let C = null, me = null, w, g, H, _, P;
		const hn = i !== null || c === 0 || m[c - 1] != null;
		if (!c || !hn) !c || !ee ? w = g = _ = P = H = 0 : (w = Math.min(ee.startIndex, c), g = Math.min(ee.endIndex, c), _ = Math.min(ee.visibleStartIndex, c), P = Math.min(ee.visibleEndIndex, c), H = ((Vt = m[c - 1]) == null ? void 0 : Vt.accumulator) ?? ee.totalSizeValue);
		else if (De) w = _ = 0, g = P = Math.min(r.prerender, z.length), H = 0;
		else {
			const b = de(), W = nn(), $ = je, j = dt, R = { ...b }, he = { ...W };
			if (t) {
				let F = b.start - $;
				F < 0 && (F = -F);
				let oe = W.start - j;
				oe < 0 && (oe = -oe);
				const Ne = i === null && rn(b, c, m, r.buffer);
				if (!(i === null && (F >= h || Ne) || i !== null && F >= i) && !(u > 1 && i != null && oe >= d)) return { continuous: !0 };
			}
			je = b.start, dt = W.start;
			const Q = r.buffer;
			R.start -= Q, R.end += Q, he.start -= Q, he.end += Q;
			let O = 0;
			const Nt = x.before.value;
			Nt && (O = Nt.scrollHeight, R.start -= O);
			const Ht = x.after.value;
			if (Ht) {
				const F = Ht.scrollHeight;
				R.end += F;
			}
			const pn = ce(r) === "flow" && i === null && !t && ct && Math.abs(b.start - $) <= Ot && Math.abs(W.start - j) <= Ot;
			if (i === null) {
				let F, oe = 0, Ne = c - 1, k = ~~(c / 2), He;
				do
					He = k, F = ((_t = m[k]) == null ? void 0 : _t.accumulator) ?? 0, F < R.start ? oe = k : k < c - 1 && (((Pt = m[k + 1]) == null ? void 0 : Pt.accumulator) ?? Number.POSITIVE_INFINITY) > R.start && (Ne = k), k = ~~((oe + Ne) / 2);
				while (k !== He);
				for (k < 0 && (k = 0), w = k, H = ((Ft = m[c - 1]) == null ? void 0 : Ft.accumulator) ?? 0, g = k; g < c && (((Lt = m[g]) == null ? void 0 : Lt.accumulator) ?? 0) < R.end; g++);
				for (g === -1 ? g = z.length - 1 : (g++, g > c && (g = c)), _ = w; _ < c && O + (((Ct = m[_]) == null ? void 0 : Ct.accumulator) ?? Number.POSITIVE_INFINITY) < R.start; _++);
				for (P = _; P < c && O + (((Rt = m[P]) == null ? void 0 : Rt.accumulator) ?? 0) < R.end; P++);
				if (pn) {
					const Ae = cn({
						startIndex: w,
						endIndex: g,
						visibleStartIndex: _,
						visibleEndIndex: P
					}, c, {
						rawViewportStart: b.start - O,
						rawViewportEnd: b.end - O,
						renderStart: b.start - Q - O,
						renderEnd: b.end + Q - O
					});
					w = Ae.startIndex, g = Ae.endIndex, _ = Ae.visibleStartIndex, P = Ae.visibleEndIndex;
				}
				ee = {
					startIndex: w,
					endIndex: g,
					visibleStartIndex: _,
					visibleEndIndex: P,
					totalSizeValue: H
				};
			} else if (u > 1) {
				const F = un(c, u, i, d, R, he);
				C = F.renderedIndices, me = new Set(C), w = F.startIndex, g = F.endIndex, _ = F.visibleStartIndex, P = F.visibleEndIndex, H = F.totalSize;
			} else {
				w = ~~(R.start / i * u);
				const F = w % u;
				w -= F, g = Math.ceil(R.end / i * u), _ = Math.max(0, Math.floor((R.start - O) / i * u)), P = Math.floor((R.end - O) / i * u), w < 0 && (w = 0), g > c && (g = c), _ < 0 && (_ = 0), P > c && (P = c), H = Math.ceil(c / u) * i;
			}
		}
		const vn = typeof r.itemsLimit == "number" && r.itemsLimit > 0 ? r.itemsLimit : _n.itemsLimit;
		((C == null ? void 0 : C.length) ?? g - w) > vn && dn(), ge.value = H, Se.value = 0, ye.value = ce(r) === "flow" ? H : 0;
		let y;
		const et = w <= X && g >= G, Tt = ce(r) === "flow", tt = Tt && et && !e;
		let nt = null;
		if (!et || e) Kt();
		else {
			const b = (W) => {
				const $ = E[W];
				$ && (y = $, y.nr.used && ((me ? me.has(y.nr.index) : y.nr.index >= w && y.nr.index < g) || St(y, tt)));
			};
			if (tt) {
				for (let W = E.length - 1; W >= 0; W--) b(W);
				nt = Jt();
			} else for (let W = 0, $ = E.length; W < $; W++) b(W);
		}
		let ie, We, ke = null, Et = 0;
		return Gn(w, g, C, (b) => {
			var he;
			const W = m[b] && m[b].size, $ = i || W || Ge || 1;
			ie = z[b];
			const j = p ? f(ie, b, p) : b;
			y = V.get(j);
			let R = !1;
			if (y) y.item !== ie && (y.item = ie), y.nr.used || console.warn(`Expected existing view's used flag to be true, got ${y.nr.used}`);
			else {
				if (We = ie[S], y = qt(We), y) {
					const Q = y.nr.index !== b || y.nr.key !== j;
					y.item = ie, y.nr.index = b, y.nr.key = j, y.nr.type !== We && console.warn("Reused view's type does not match pool's type"), Q && Dn(y);
				} else y = Xt(E, b, ie, j, We);
				V.set(j, y), R = !0;
			}
			i === null ? (y.position = ((he = m[b - 1]) == null ? void 0 : he.accumulator) || 0, y.offset = 0) : (y.position = Math.floor(b / u) * i, y.offset = b % u * d), nt && R && Qt(y, b, nt), ke ?? (ke = y.position), Et += $;
		}), Tt ? (ke == null ? (Se.value = 0, ye.value = H) : (Se.value = ke, ye.value = Math.max(0, H - ke - Et)), tt || vt()) : (Se.value = 0, ye.value = 0), G = w, X = g, ut = _, at = P, ct = !0, r.emitUpdate && ((kt = (Wt = x.callbacks).onUpdate) == null || kt.call(Wt, w, g, _, P)), ce(r) !== "flow" && (q && clearTimeout(q), q = setTimeout(Mt, r.updateInterval + 300)), { continuous: et };
	}
	function dn() {
		throw be = setTimeout(() => {
			be = null, console.warn("It seems the scroller element isn't scrolling, so it tries to render all the items at once.", "Scroller:", x.el.value), console.warn("Make sure the scroller has a fixed height (or width) and 'overflow-y' (or 'overflow-x') set to 'auto' so it can scroll correctly and only render the items visible in the scroll viewport.");
		}), /* @__PURE__ */ new Error("Rendered items limit reached");
	}
	function fn() {
		if (an()) return !1;
		const e = N.value.filter(({ nr: t }) => t.used);
		for (let t = 1; t < e.length; t++) if (e[t].nr.index !== e[t - 1].nr.index + 1) return !0;
		return !1;
	}
	function Mt() {
		if (M.value) {
			if (ce() === "flow") {
				vt();
				return;
			}
			N.value.sort((e, t) => e.nr.index - t.nr.index), fn() && (L(!1), q && clearTimeout(q));
		}
	}
	function mn(e, t) {
		if (!M.value) return;
		const r = v(), i = J(r), u = x.el.value;
		if (!u) return;
		const d = Math.max(0, Math.min(e, T.value.length - 1)), h = de().start, S = Ln(u, i, r.pageMode, ze.value), c = At(U(d), Le(d), h, S, t == null ? void 0 : t.align, (t == null ? void 0 : t.offset) ?? 0);
		if (c == null) return;
		Ce(c, t);
		const m = D$1(r.itemSize);
		if (r.gridItems && m != null) {
			const V = x.el.value;
			if (!V) return;
			const E = r.gridItems, C = r.itemSecondarySize || m, w = d % E * C, g = i === "vertical" ? "horizontal" : "vertical", P = At(w, C, g === "horizontal" ? pe(V.scrollLeft, "horizontal", V) : V.scrollTop, g === "horizontal" ? V.clientWidth : V.clientHeight, t == null ? void 0 : t.align, (t == null ? void 0 : t.offset) ?? 0);
			P != null && it$1(V, g, P, t);
		}
	}
	function Ce(e, t) {
		if (!M.value) return;
		const i = J(v()), u = x.el.value;
		if (u) if (ae()) {
			const d = ze.value ?? window, h = i === "vertical" ? "top" : "left", S = d === window, p = S ? document.scrollingElement || document.documentElement : d, z = p.getBoundingClientRect(), c = u.getBoundingClientRect(), m = S ? i === "vertical" ? window.scrollY : window.scrollX : pe(i === "vertical" ? p.scrollTop : p.scrollLeft, i, p), V = c[h] - z[h];
			it$1(S ? window : p, i, e + m + V, t);
		} else it$1(u, i, e, t);
	}
	const re = v(), Re = T.value;
	return Ve = Be(Re, Re.length > 0 && typeof Re[0] != "object" ? null : re.keyField), xe = Ye(Re, re.typeField), re.cache && Ze(re.cache), M.value && re.prerender && (De = !0, L(!1)), re.gridItems && D$1(re.itemSize) == null && console.error("[vue-recycle-scroller] You must provide an itemSize when using gridItems"), onMounted(() => {
		M.value && (Te(), nextTick(() => {
			De = !1, L(!0), le.value = !0;
		}));
	}), onActivated(() => {
		if (!M.value) return;
		const e = je;
		typeof e == "number" && nextTick(() => {
			Ce(e);
		});
	}), onBeforeUnmount(() => {
		It(), yt(), fe();
	}), watch(M, (e) => {
		e ? (Te(), nextTick(() => {
			L(!0), le.value = !0;
		})) : (fe(), It(), yt(), le.value = !1);
	}), watch(() => v().cache, (e) => {
		M.value && (Ze(e), L(!0));
	}), watch(() => toValue(v().items).slice(), (e, t) => {
		if (!M.value) return;
		const r = v(), i = Z.value ? null : r.keyField, u = Be(e, i), d = Ye(e, r.typeField), h = Ve, p = !jn(u, d, h, xe);
		r.shift && Mn(h, u) > 0 ? sn(t ?? [], i) : ne(), Ve = u, xe = d, xt(e), L(p);
	}), watch(() => v().keyField, () => {
		if (!M.value) return;
		const e = v(), t = Z.value ? null : e.keyField;
		Ve = Be(T.value, t), xe = Ye(T.value, e.typeField), ne(), L(!0);
	}), watch(() => v().typeField, () => {
		if (!M.value) return;
		const e = v();
		xe = Ye(T.value, e.typeField), ne(), L(!0);
	}), watch(ae, () => {
		M.value && (fe(), Te(), L(!1));
	}), watch(x.el, () => {
		M.value && (fe(), Te(), L(!1));
	}), watch(ze, () => {
		!M.value || !ae() || (fe(), Te(), L(!1));
	}), watch(Me, () => {
		M.value && (xt() && ln(), L(!1));
	}), watch(() => v().gridItems, () => {
		M.value && L(!0);
	}), watch(() => v().itemSecondarySize, () => {
		M.value && L(!0);
	}), {
		pool: N,
		visiblePool: Dt,
		totalSize: ge,
		startSpacerSize: Se,
		endSpacerSize: ye,
		ready: le,
		sizes: Me,
		simpleArray: Z,
		scrollToItem: mn,
		scrollToPosition: Ce,
		getScroll: de,
		findItemIndex: wt,
		getItemOffset: U,
		getItemSize: Le,
		getViewStyle: on,
		cacheSnapshot: Gt,
		restoreCache: Ze,
		updateVisibleItems: L,
		handleResize: Qe,
		handleVisibilityChange: en,
		sortViews: Mt
	};
}
var Q$1 = "[vue-virtual-scroller] `sizeDependencies` is deprecated and will be removed in the next major release. Dynamic item sizing uses ResizeObserver in modern browsers.";
var U$1 = !1;
function R$1(l) {
	l == null || U$1 || (U$1 = !0, console.warn(Q$1));
}
function q(l, d, i, M) {
	let z = null, h = null, D = null, o = !1, a = null;
	const f = [], C = i.resizeObserver ? () => {} : i.onVscrollUpdate($), r = computed(() => {
		const e$2 = toValue(l);
		if (i.vscrollData.simpleArray) {
			if (e$2.index == null) throw new Error("index is required when using simple-array mode with dynamic item measurement");
			return e$2.index;
		}
		return e(e$2.item, e$2.index, i.vscrollData.keyField);
	}), S = computed(() => i.vscrollData.sizes[r.value] || 0), t = computed(() => toValue(l).active && i.vscrollData.active);
	function v() {
		t.value ? h !== r.value && (h = r.value, z = null, D = null, A(r.value)) : z = r.value;
	}
	function w() {
		toValue(l).watchData && !i.resizeObserver ? a = watch(() => toValue(l).item, () => {
			_();
		}, { deep: !0 }) : a && (a(), a = null);
	}
	function $({ force: e }) {
		!t.value && e && (D = r.value), (z === r.value || e || !S.value) && v();
	}
	function _() {
		v();
	}
	function c(e) {
		i.undefinedMap[e] && i.undefinedSizeCount.value--, i.undefinedMap[e] = void 0;
	}
	function O(e, n) {
		if (i.vscrollData.sizes[e]) {
			c(e);
			return;
		}
		if (n) {
			i.undefinedMap[e] || i.undefinedSizeCount.value++, i.undefinedMap[e] = !0;
			return;
		}
		i.undefinedMap[e] && (i.undefinedSizeCount.value--, i.undefinedMap[e] = !1);
	}
	function A(e) {
		i.measureQueue.schedule(e, {
			read() {
				if (r.value !== e) return null;
				const n = toValue(d);
				return n ? {
					width: n.offsetWidth,
					height: n.offsetHeight
				} : null;
			},
			write(n) {
				const { width: s, height: m } = n;
				V(s, m);
			},
			done() {
				h = null;
			}
		});
	}
	function V(e, n) {
		const s = ~~(i.direction.value === "vertical" ? n : e);
		s && S.value !== s && W(s);
	}
	function W(e) {
		var n, s;
		c(r.value), i.vscrollData.sizes[r.value] = e, toValue(l).emitResize && ((s = (n = toValue(M)) == null ? void 0 : n.onResize) == null || s.call(n, r.value));
	}
	function y() {
		if (!i.resizeObserver || o) return;
		const e = toValue(d);
		e && (i.resizeObserver.observe(e), e.$_vs_id = r.value, e.$_vs_onResize = N, o = !0);
	}
	function E() {
		if (!i.resizeObserver || !o) return;
		const e = toValue(d);
		e && (i.resizeObserver.unobserve(e), e.$_vs_onResize = void 0, o = !1);
	}
	function N(e, n, s) {
		r.value === e && V(n, s);
	}
	R$1(toValue(l).sizeDependencies), f.push(watch(() => toValue(l).watchData, () => {
		w();
	})), f.push(watch(() => toValue(l).sizeDependencies, (e) => {
		R$1(e), i.resizeObserver || _();
	}, { deep: !0 })), f.push(watch(r, (e, n) => {
		const s = toValue(d);
		s && (s.$_vs_id = e), c(n), O(e, t.value);
		const m = i.vscrollData.sizes[e];
		if (!m) {
			z = e, _();
			return;
		}
		c(e), o && (i.vscrollData.sizes[e] = m);
	})), f.push(watch(t, (e) => {
		O(r.value, e), i.resizeObserver ? e ? y() : E() : e && D === r.value && v();
	})), w();
	function g() {
		t.value && (v(), y());
	}
	function H() {
		i.measureQueue.cancel(r.value), C(), E(), c(r.value);
		const e = toValue(d);
		e && (e.$_vs_id = void 0, e.$_vs_onResize = void 0), a && (a(), a = null);
		for (const n of f) n();
		f.length = 0;
	}
	return {
		id: r,
		size: S,
		finalActive: t,
		updateSize: v,
		mount: g,
		unmount: H
	};
}
function et() {
	const n = /* @__PURE__ */ new Map();
	return {
		on(i, l) {
			let a = n.get(i);
			a || (a = /* @__PURE__ */ new Set(), n.set(i, a)), a.add(l);
		},
		off(i, l) {
			const a = n.get(i);
			a && (a.delete(l), a.size || n.delete(i));
		},
		emit(i, l) {
			const a = n.get(i);
			if (a != null && a.size) for (const d of [...a]) d(l);
		},
		clear() {
			n.clear();
		}
	};
}
function tt(n = {}) {
	const i = n.queueFlush ?? ((m) => nextTick(m)), l = n.overflowQueueFlush ?? i, a = Math.max(1, n.maxTasksPerFlush ?? Number.POSITIVE_INFINITY);
	let d = !1;
	const p = /* @__PURE__ */ new Map();
	function w() {
		d || !p.size || (d = !0, i(x));
	}
	function x() {
		if (d = !1, !p.size) return;
		const m = [];
		for (const [g, I] of p) if (m.push(I), p.delete(g), m.length >= a) break;
		const R = m.map((g) => ({
			task: g,
			value: g.read()
		}));
		for (const g of R) g.value != null && g.task.write(g.value), g.task.done();
		p.size && (l(x), d = !0);
	}
	function D(m, R) {
		p.set(m, R), w();
	}
	function y(m) {
		p.delete(m);
	}
	return {
		schedule: D,
		cancel: y
	};
}
function nt(n) {
	for (let i = 0; i < n.length; i++) n[i];
}
function Fe(n) {
	return n.item;
}
function Q(n, i) {
	return i.get(n) || n;
}
function it(n) {
	const i = {};
	return Object.defineProperties(i, {
		item: {
			enumerable: !0,
			get: () => n.item.item
		},
		itemWithSize: {
			enumerable: !0,
			get: () => n.item
		},
		size: {
			enumerable: !0,
			get: () => n.item.size
		},
		position: {
			enumerable: !0,
			get: () => n.position
		},
		offset: {
			enumerable: !0,
			get: () => n.offset
		},
		id: {
			enumerable: !0,
			get: () => n.nr.id
		},
		index: {
			enumerable: !0,
			get: () => n.nr.index
		},
		used: {
			enumerable: !0,
			get: () => n.nr.used
		},
		key: {
			enumerable: !0,
			get: () => n.nr.key
		},
		type: {
			enumerable: !0,
			get: () => n.nr.type
		}
	}), i;
}
function rt(n) {
	return n._vs_styleStamp ?? 0;
}
function st(n) {
	return n._vs_visibilityStamp ?? 0;
}
var Te = [
	"position",
	"top",
	"left",
	"transform",
	"willChange",
	"visibility",
	"pointerEvents",
	"display"
];
function Se$1(n) {
	const i = {};
	for (const l of Te) i[l] = n.style[l];
	return i;
}
function _e(n, i) {
	for (const l of Te) n.style[l] = i[l] ?? "";
}
function U(n, i, l) {
	n.style[i] !== l && (n.style[i] = l);
}
function ze(n, i, l, a, d, p, w) {
	if (!("view" in i)) {
		_e(n, p);
		return;
	}
	const x = n.tagName === "TR", D = d ? Tn({
		direction: l,
		flowMode: !0
	}) : Tn({
		direction: l,
		disableTransform: a || x
	}), y = En(Q(i.view, w), {
		direction: l,
		mode: D
	});
	U(n, "position", String(y.position ?? "")), U(n, "top", String(y.top ?? "")), U(n, "left", String(y.left ?? "")), U(n, "transform", D === "flow" || x ? "" : String(y.transform ?? "")), U(n, "willChange", String(y.willChange ?? "")), U(n, "visibility", String(y.visibility ?? "")), U(n, "pointerEvents", String(y.pointerEvents ?? "")), U(n, "display", String(y.display ?? ""));
}
function be(n, i) {
	return "view" in n && !i;
}
function we(n, i, l, a, d, p) {
	if ("view" in n) {
		const w = Q(n.view, p);
		return {
			active: w.nr.used && d,
			id: Fe(w).id
		};
	}
	return {
		active: i.active && d,
		id: ut(i.item, l, a, i.index)
	};
}
function lt(n, i, l, a) {
	if (!("view" in n)) return {
		direction: i,
		flowMode: l,
		legacy: !0
	};
	if (l) return {
		direction: i,
		flowMode: l,
		legacy: !1,
		visibilityStamp: st(Q(n.view, a))
	};
	const d = Q(n.view, a);
	return {
		active: d.nr.used,
		direction: i,
		flowMode: l,
		legacy: !1,
		styleStamp: rt(d),
		position: be(n, l) ? d.position : null,
		offset: be(n, l) ? d.offset : null
	};
}
function Re(n, i) {
	if ("view" in n) {
		const l = Q(n.view, i);
		return {
			item: Fe(l).item,
			active: l.nr.used,
			index: l.nr.index,
			watchData: n.watchData ?? !1,
			emitResize: n.emitResize ?? !1,
			sizeDependencies: n.sizeDependencies ?? null,
			onResize: n.onResize
		};
	}
	return {
		watchData: !1,
		emitResize: !1,
		sizeDependencies: null,
		...n
	};
}
function ot(n, i) {
	n.item !== i.item && (n.item = i.item), n.active !== i.active && (n.active = i.active), n.index !== i.index && (n.index = i.index), n.watchData !== i.watchData && (n.watchData = i.watchData), n.sizeDependencies !== i.sizeDependencies && (n.sizeDependencies = i.sizeDependencies), n.emitResize !== i.emitResize && (n.emitResize = i.emitResize), n.onResize !== i.onResize && (n.onResize = i.onResize);
}
function ct(n, i) {
	n.onResize !== i.onResize && (n.onResize = i.onResize);
}
function ut(n, i, l, a) {
	return l ? a ?? null : e(n, a, i);
}
function vt(n) {
	const i = Ut(n);
	let l = 0, a = {};
	const d = et();
	let p = !1, w, x = !1, D = [], y = null, m = null, R = null;
	const g = /* @__PURE__ */ new Set(), I = [], v = reactive({
		active: !0,
		sizes: {},
		keyField: o().keyField,
		simpleArray: !1
	}), C = computed(() => {
		const e = toValue(o().items);
		return nt(e), e;
	}), E = computed(() => o().direction ?? "vertical"), b = computed(() => toValue(o().el)), Me = computed(() => toValue(o().before)), Ae = computed(() => toValue(o().after)), H = /* @__PURE__ */ new Map();
	function o() {
		return i.value;
	}
	const z = computed(() => toValue(o().enabled ?? !0));
	function $(e) {
		let t = -1;
		return t = requestAnimationFrame(() => {
			g.delete(t), e();
		}), g.add(t), t;
	}
	function le() {
		for (const e of g) cancelAnimationFrame(e);
		g.clear();
	}
	const xe = tt({
		maxTasksPerFlush: 6,
		overflowQueueFlush(e) {
			$(e);
		}
	});
	typeof ResizeObserver < "u" && (w = new ResizeObserver((e) => {
		$(() => {
			if (Array.isArray(e)) {
				for (const t of e) if (t.target && t.target.$_vs_onResize) {
					let r, s;
					if (t.borderBoxSize) {
						const u = t.borderBoxSize[0];
						r = u.inlineSize, s = u.blockSize;
					} else r = t.contentRect.width, s = t.contentRect.height;
					t.target.$_vs_onResize(t.target.$_vs_id, r, s);
				}
			}
		});
	}));
	const Z = {
		vscrollData: v,
		resizeObserver: w,
		measureQueue: xe,
		direction: E,
		undefinedMap: a,
		undefinedSizeCount: {
			get value() {
				return l;
			},
			set value(e) {
				l = e;
			}
		},
		onVscrollUpdate(e) {
			const t = (r) => {
				e(r);
			};
			return d.on("vscroll:update", t), () => d.off("vscroll:update", t);
		}
	};
	provide("vscrollData", v), provide("vscrollParent", {
		get $_undefinedSizes() {
			return l;
		},
		set $_undefinedSizes(e) {
			l = e;
		},
		get $_undefinedMap() {
			return a;
		},
		set $_undefinedMap(e) {
			a = e;
		},
		$_events: d,
		direction: E
	}), provide("vscrollResizeObserver", w), provide("vscrollMeasurementContext", Z), provide("vscrollAnchorRegistry", {
		delete(e) {
			H.delete(e);
		},
		set(e, t) {
			H.set(e, t);
		}
	});
	const k = computed(() => {
		const e = C.value;
		return e.length > 0 && typeof e[0] != "object";
	}), oe = shallowRef(0), L = shallowRef(I);
	watchEffect(() => {
		if (!z.value) return;
		const e = m || !b.value ? null : De(b.value.scrollTop, I), r = o().keyField, s = k.value, u = v.sizes, c = C.value, f$1 = c.length;
		let S = I.length !== f$1, h = I.length !== f$1;
		for (let _ = 0; _ < f$1; _++) {
			const M = c[_], K = s ? _ : f(M, _, r);
			let B = u[K];
			typeof B > "u" && !a[K] && (B = 0);
			let P = I[_];
			if (!P) {
				P = shallowReactive({
					item: M,
					id: K,
					size: B
				}), I[_] = P, S = !0, h = !0;
				continue;
			}
			P.item !== M && (P.item = M, S = !0, h = !0), P.id !== K && (P.id = K, S = !0, h = !0), P.size !== B && (P.size = B, S = !0);
		}
		I.length !== f$1 && (I.length = f$1, S = !0, h = !0), S && (y = e, oe.value++, h ? L.value = I.slice() : triggerRef(L));
	});
	function De(e, t) {
		if (!t.length) return null;
		const r = o().minItemSize;
		let s = 0, u = 0, c = t[0].id;
		for (const f of t) {
			const S = f.size || r, h = s + S;
			if (u = s, c = f.id, e < h) return {
				key: f.id,
				offset: e - s
			};
			s = h;
		}
		return {
			key: c,
			offset: Math.max(0, e - u)
		};
	}
	const J = o();
	D = Be(C.value, k.value ? null : J.keyField), J.cache && (v.sizes = zn(J.cache, C.value, k.value ? null : J.keyField));
	function Oe() {
		var e, t;
		(t = (e = o()).onHidden) == null || t.call(e);
	}
	function Pe(e, t, r, s) {
		var u, c;
		(c = (u = o()).onUpdate) == null || c.call(u, e, t, r, s);
	}
	const Ce = reactive({
		get enabled() {
			return z.value;
		},
		get items() {
			return L.value;
		},
		get keyField() {
			return "id";
		},
		get direction() {
			return E.value;
		},
		get itemSize() {
			return null;
		},
		get gridItems() {},
		get itemSecondarySize() {},
		get minItemSize() {
			return o().minItemSize;
		},
		get sizeField() {
			return "size";
		},
		get typeField() {
			return "type";
		},
		get buffer() {
			return o().buffer ?? 200;
		},
		get pageMode() {
			return o().pageMode ?? !1;
		},
		get shift() {
			return !1;
		},
		get cache() {
			return o().cache;
		},
		get prerender() {
			return o().prerender ?? 0;
		},
		get emitUpdate() {
			return o().emitUpdate ?? !1;
		},
		get disableTransform() {
			return o().disableTransform ?? !1;
		},
		get flowMode() {
			return o().flowMode ?? !1;
		},
		get hiddenPosition() {
			return o().hiddenPosition;
		},
		get updateInterval() {
			return o().updateInterval ?? 0;
		},
		get el() {
			return b.value;
		},
		get before() {
			return Me.value;
		},
		get after() {
			return Ae.value;
		},
		get scrollParent() {
			return o().scrollParent;
		},
		get onResize() {
			return ce;
		},
		get onVisible() {
			return ue;
		},
		get onHidden() {
			return Oe;
		},
		get onUpdate() {
			return Pe;
		}
	});
	function ce() {
		var e, t;
		N(), (t = (e = o()).onResize) == null || t.call(e);
	}
	function ue() {
		var e, t;
		d.emit("vscroll:update", { force: !1 }), (t = (e = o()).onVisible) == null || t.call(e);
	}
	const F = Jn(Ce), O = /* @__PURE__ */ new WeakMap(), ae = /* @__PURE__ */ new WeakMap(), ee = shallowRef([]);
	function Ee(e) {
		const t = o();
		return En(Q(e, O), {
			direction: E.value,
			mode: Tn({
				direction: E.value,
				disableTransform: t.disableTransform ?? !1,
				flowMode: t.flowMode ?? !1
			})
		});
	}
	function fe(e) {
		let t = ae.get(e);
		return t || (t = it(e), ae.set(e, t), O.set(t, e)), t;
	}
	watchEffect(() => {
		const e = F.pool.value, t = e.length, r = ee.value;
		let s = r.length !== t;
		for (let u = 0; u < t; u++) {
			const c = fe(e[u]);
			r[u] !== c && (r[u] = c, s = !0);
		}
		r.length !== t && (r.length = t, s = !0), s && triggerRef(ee);
	});
	const Ke = computed(() => F.visiblePool.value.map(fe)), V = /* @__PURE__ */ new WeakMap();
	function te() {
		R != null && (cancelAnimationFrame(R), g.delete(R), R = null);
	}
	function T() {
		te(), m = null;
	}
	function Be$1() {
		m == null || R != null || (R = $(() => {
			R = null, ne();
		}));
	}
	function We() {
		const e = b.value;
		if (!e) return null;
		const t = e.getBoundingClientRect();
		let r = null;
		for (const [s, u] of H.entries()) {
			if (!u.active || getComputedStyle(s).visibility === "hidden") continue;
			const c = s.getBoundingClientRect();
			if (c.bottom <= t.top || c.top >= t.bottom) continue;
			const f = Math.max(c.top, t.top) - t.top;
			(!r || f < r.score) && (r = {
				key: u.id,
				offset: c.top - t.top,
				score: f
			});
		}
		return r;
	}
	function Ue(e) {
		const t = b.value;
		if (!t) {
			T();
			return;
		}
		const r = t.scrollTop, s = Math.min(F.findItemIndex(r), e.length - 1), u = e[s];
		if (u == null) {
			T();
			return;
		}
		const c = We();
		m = {
			logicalKey: u,
			logicalOffset: r - F.getItemOffset(s),
			pendingKeys: /* @__PURE__ */ new Set(),
			stableFrames: 0,
			visualKey: (c == null ? void 0 : c.key) ?? null,
			visualOffset: (c == null ? void 0 : c.offset) ?? 0
		};
	}
	function de(e) {
		const t = b.value;
		return !t || Math.abs(t.scrollTop - e) < .5 ? !1 : (x = !0, t.scrollTop = e, F.updateVisibleItems(!0), t.dispatchEvent(new Event("scroll")), $(() => {
			x = !1;
		}), !0);
	}
	function ne() {
		const e = m, t = b.value;
		if (!e || !t) return;
		const r = L.value.findIndex((f) => f.id === e.logicalKey);
		if (r === -1) {
			T();
			return;
		}
		let s = !1;
		if (s = de(F.getItemOffset(r) + e.logicalOffset) || s, !s && e.visualKey != null) for (const [f, S] of H.entries()) {
			if (!S.active || S.id !== e.visualKey || getComputedStyle(f).visibility === "hidden") continue;
			const h = f.getBoundingClientRect().top - t.getBoundingClientRect().top - e.visualOffset;
			s = de(t.scrollTop + h) || s;
			break;
		}
		let c = !0;
		for (const f of e.pendingKeys) if (!(typeof v.sizes[f] == "number" && v.sizes[f] > 0)) {
			c = !1;
			break;
		}
		if (!s && c) {
			if (e.stableFrames++, e.stableFrames >= 2) {
				T();
				return;
			}
		} else e.stableFrames = 0;
		Be$1();
	}
	function me(e, t, r, s) {
		const u = effectScope(), c = shallowRef(t), f = shallowReactive({ ...r }), S = shallowReactive({ onResize: r.onResize }), h = shallowRef(e), _ = u.run(() => (watch(() => we(c.value, f, o().keyField, v.simpleArray, v.active, O), () => {
			const M = h.value;
			if (M) {
				const K = we(c.value, f, o().keyField, v.simpleArray, v.active, O), B = K.id;
				B != null && H.set(M, {
					active: K.active,
					id: B
				});
			}
		}, { immediate: !0 }), watch(() => lt(c.value, E.value, o().flowMode ?? !1, O), () => {
			const M = h.value;
			M && ze(M, c.value, E.value, o().disableTransform ?? !1, o().flowMode ?? !1, s, O);
		}, { immediate: !0 }), q(f, h, Z, S)));
		_.mount(), V.set(e, {
			binding: c,
			scope: u,
			options: f,
			callbacks: S,
			el: h,
			controller: _,
			restoreStyles: s
		});
	}
	const $e = {
		mounted(e, t) {
			if (!z.value) return;
			const r = Se$1(e);
			me(e, t.value, Re(t.value, O), r);
		},
		updated(e, t) {
			if (!z.value) return;
			const r = V.get(e), s = Re(t.value, O);
			if (!r) {
				const c = Se$1(e);
				me(e, t.value, s, c);
				return;
			}
			const u = r.binding.value !== t.value;
			u && (r.binding.value = t.value), ot(r.options, s), ct(r.callbacks, s), r.el.value !== e && (r.el.value = e), u && ze(e, t.value, E.value, o().disableTransform ?? !1, o().flowMode ?? !1, r.restoreStyles, O);
		},
		unmounted(e) {
			const t = V.get(e);
			t && (t.controller.unmount(), t.scope.stop(), _e(e, t.restoreStyles), H.delete(e), V.delete(e));
		}
	};
	function N(e = !1) {
		z.value && ((e || k.value) && (v.sizes = {}), d.emit("vscroll:update", { force: !0 }));
	}
	function He(e, t) {
		F.scrollToItem(e, t);
	}
	function ve(e) {
		const t = o();
		return v.sizes = zn(e, C.value, k.value ? null : t.keyField), F.restoreCache(e);
	}
	function Le(e$1, t) {
		const r = o(), s = t ?? C.value.indexOf(e$1), u = k.value ? s : e(e$1, s >= 0 ? s : t, r.keyField);
		return v.sizes[u] || 0;
	}
	function Ne() {
		if (!z.value) return;
		const e = b.value;
		e && (p || (p = !0, nextTick(() => {
			e.scrollTop = e.scrollHeight + 5e3;
			const t = () => {
				e.scrollTop = e.scrollHeight + 5e3, $(() => {
					e.scrollTop = e.scrollHeight + 5e3, l === 0 ? p = !1 : $(t);
				});
			};
			$(t);
		})));
	}
	function q$1() {
		m && !x && T();
	}
	return watch(() => C.value.slice(), (e, t) => {
		if (!z.value) return;
		const r = o(), s = k.value ? null : r.keyField, u = Be(e, s);
		if (r.shift) {
			const c = t ? Be(t, s) : D, f = Mn(c, u);
			f > 0 ? (Ue(c), m && (m.pendingKeys = new Set(u.slice(0, f)), m.stableFrames = 0, nextTick(() => {
				m && ne();
			}))) : T();
		} else T();
		D = u, N();
	}, { flush: "sync" }), watch(() => o().cache, (e) => {
		z.value && e && ve(e);
	}), watch(() => o().keyField, (e) => {
		z.value && (v.keyField = e, D = Be(C.value, k.value ? null : e), T(), N(!0));
	}, { flush: "sync" }), watch(k, (e) => {
		v.simpleArray = e;
	}, { immediate: !0 }), watch(() => o().direction, () => {
		z.value && (T(), N(!0));
	}), watch(b, (e, t) => {
		t?.removeEventListener("scroll", q$1), z.value && e?.addEventListener("scroll", q$1);
	}, { immediate: !0 }), watch(z, (e) => {
		const t = b.value;
		e ? (t?.addEventListener("scroll", q$1), N()) : (t?.removeEventListener("scroll", q$1), te(), le(), T());
	}), watch(oe, () => {
		if (!z.value) return;
		const e = b.value;
		if (!e) return;
		if (m) {
			ne();
			return;
		}
		const t = y;
		if (y = null, !t) return;
		const r = L.value.findIndex((c) => c.id === t.key);
		if (r === -1) return;
		const s = F.getItemOffset(r) + t.offset;
		s - e.scrollTop !== 0 && (e.scrollTop = s);
	}, { flush: "post" }), onActivated(() => {
		v.active = !0;
	}), onDeactivated(() => {
		v.active = !1;
	}), onUnmounted(() => {
		var e;
		te(), le(), (e = b.value) == null || e.removeEventListener("scroll", q$1), d.clear();
	}), {
		vscrollData: v,
		itemsWithSize: L,
		resizeObserver: w,
		measurementContext: Z,
		vDynamicScrollerItem: $e,
		...F,
		pool: ee,
		visiblePool: Ke,
		simpleArray: k,
		forceUpdate: N,
		scrollToItem: He,
		restoreCache: ve,
		getItemSize: Le,
		getViewStyle: Ee,
		scrollToBottom: Ne,
		onScrollerResize: ce,
		onScrollerVisible: ue
	};
}
var l = /* @__PURE__ */ new WeakMap();
function z(e) {
	return typeof e == "function" ? {
		callback: e,
		observer: null,
		intersection: void 0,
		visible: null
	} : {
		callback: e.callback,
		observer: null,
		intersection: e.intersection,
		visible: null
	};
}
function u(e, t) {
	b(e);
	const n = z(t.value);
	if (l.set(e, n), typeof IntersectionObserver > "u") {
		const i = e.getBoundingClientRect();
		n.visible = !0, n.callback(!0, { boundingClientRect: i });
		return;
	}
	n.observer = new IntersectionObserver((i) => {
		const r = i[0], s = !!(r != null && r.isIntersecting);
		n.visible !== null && n.visible === s || (n.visible = s, n.callback(s, r));
	}, n.intersection), n.observer.observe(e);
}
function b(e) {
	const t = l.get(e);
	t != null && t.observer && (t.observer.disconnect(), t.observer = null);
}
var B$1 = {
	mounted(e, t) {
		u(e, t);
	},
	updated(e, t) {
		t.value !== t.oldValue && u(e, t);
	},
	unmounted(e) {
		b(e), l.delete(e);
	}
};
var C = /* @__PURE__ */ defineComponent({
	__name: "ItemView",
	props: {
		view: {},
		itemTag: {}
	},
	setup(e) {
		const t = e;
		return (n, i) => (openBlock(), createBlock(resolveDynamicComponent(t.itemTag), { class: "vue-recycle-scroller__item-view" }, {
			default: withCtx(() => [renderSlot(n.$slots, "default", {
				item: t.view.item,
				index: t.view.nr.index,
				active: t.view.nr.used
			})]),
			_: 3
		}));
	}
});
var g = /* @__PURE__ */ defineComponent({
	__name: "ResizeObserver",
	emits: ["notify"],
	setup(e, { emit: t }) {
		const n = t, i = ref();
		let r = null, s = null;
		function a() {
			n("notify");
		}
		return onMounted(() => {
			var c;
			const o = (c = i.value) == null ? void 0 : c.parentElement;
			if (o) {
				if (typeof ResizeObserver < "u") {
					r = new ResizeObserver(() => {
						a();
					}), r.observe(o);
					return;
				}
				s = () => a(), window.addEventListener("resize", s);
			}
		}), onBeforeUnmount(() => {
			r && (r.disconnect(), r = null), s && (window.removeEventListener("resize", s), s = null);
		}), (o, c) => (openBlock(), createElementBlock("div", {
			ref_key: "el",
			ref: i,
			class: "vue-recycle-scroller__resize-observer",
			"aria-hidden": "true"
		}, null, 512));
	}
});
var R = (e, t) => {
	const n = e.__vccOpts || e;
	for (const [i, r] of t) n[i] = r;
	return n;
};
var I = /* @__PURE__ */ R(g, [["__scopeId", "data-v-08cc04ab"]]);
var Se = /* @__PURE__ */ defineComponent({
	__name: "RecycleScroller",
	props: {
		items: {},
		keyField: { default: "id" },
		direction: { default: "vertical" },
		listTag: { default: "div" },
		itemTag: { default: "div" },
		itemSize: { default: null },
		gridItems: { default: void 0 },
		itemSecondarySize: { default: void 0 },
		minItemSize: { default: null },
		sizeField: { default: "size" },
		typeField: { default: "type" },
		buffer: { default: 200 },
		pageMode: {
			type: Boolean,
			default: !1
		},
		scrollParent: { default: void 0 },
		shift: {
			type: Boolean,
			default: !1
		},
		cache: { default: void 0 },
		prerender: { default: 0 },
		emitUpdate: {
			type: Boolean,
			default: !1
		},
		disableTransform: {
			type: Boolean,
			default: !1
		},
		flowMode: {
			type: Boolean,
			default: !1
		},
		hiddenPosition: { default: void 0 },
		updateInterval: { default: 0 },
		itemsLimit: { default: void 0 },
		skipHover: {
			type: Boolean,
			default: !1
		},
		enabled: {
			type: Boolean,
			default: !0
		},
		listClass: { default: "" },
		itemClass: { default: "" }
	},
	emits: [
		"resize",
		"visible",
		"hidden",
		"update",
		"scrollStart",
		"scrollEnd"
	],
	setup($, { expose: w, emit: C$2 }) {
		const e = $, s = C$2, M = B$1, p = ref(), b = ref(), _ = ref(), y = ref(null), B = toRef(e, "items"), { pool: V, visiblePool: R, totalSize: x, startSpacerSize: v, endSpacerSize: S, ready: k, scrollToItem: O, scrollToPosition: L, getScroll: N, findItemIndex: U, getItemOffset: K, getItemSize: W, getViewStyle: D, cacheSnapshot: E, restoreCache: A, updateVisibleItems: j, handleResize: q, handleVisibilityChange: G } = Jn(computed(() => ({
			items: B,
			el: p,
			before: b,
			after: _,
			keyField: e.keyField,
			direction: e.direction,
			itemSize: e.itemSize,
			gridItems: e.gridItems,
			itemSecondarySize: e.itemSecondarySize,
			minItemSize: e.minItemSize,
			sizeField: e.sizeField,
			typeField: e.typeField,
			buffer: e.buffer,
			pageMode: e.pageMode,
			scrollParent: e.scrollParent,
			shift: e.shift,
			cache: e.cache,
			prerender: e.prerender,
			emitUpdate: e.emitUpdate,
			disableTransform: e.disableTransform,
			flowMode: e.flowMode,
			hiddenPosition: e.hiddenPosition,
			updateInterval: e.updateInterval,
			itemsLimit: e.itemsLimit,
			enabled: e.enabled,
			onResize: () => s("resize"),
			onVisible: () => s("visible"),
			onHidden: () => s("hidden"),
			onUpdate: (t, o, l, n) => {
				s("update", t, o, l, n), l <= 0 && s("scrollStart"), n >= e.items.length - 1 && s("scrollEnd");
			}
		}))), g = computed(() => Tn({
			direction: e.direction,
			disableTransform: e.disableTransform,
			flowMode: e.flowMode,
			gridItems: e.gridItems
		}) === "flow"), J = computed(() => ({ height: `${v.value}px` })), Q = computed(() => ({ height: `${S.value}px` }));
		function X(t) {
			y.value = t;
		}
		function Y() {
			y.value = null;
		}
		const Z = computed(() => {
			const t = { [e.direction === "vertical" ? "minHeight" : "minWidth"]: `${x.value}px` }, o = D$1(e.itemSize);
			if (e.gridItems && o != null) {
				const l = (e.itemSecondarySize || o) * e.gridItems;
				t[e.direction === "vertical" ? "minWidth" : "minHeight"] = `${l}px`;
			}
			return t;
		});
		return w({
			el: p,
			visiblePool: R,
			startSpacerSize: v,
			endSpacerSize: S,
			scrollToItem: O,
			scrollToPosition: L,
			getScroll: N,
			findItemIndex: U,
			getItemOffset: K,
			getItemSize: W,
			cacheSnapshot: E,
			restoreCache: A,
			updateVisibleItems: j
		}), (t, o) => withDirectives((openBlock(), createElementBlock("div", {
			ref_key: "el",
			ref: p,
			class: normalizeClass(["vue-recycle-scroller", {
				"grid-mode": e.gridItems,
				"flow-mode": g.value,
				ready: unref(k),
				"page-mode": e.pageMode,
				[`direction-${e.direction}`]: !0
			}])
		}, [
			t.$slots.before ? (openBlock(), createElementBlock("div", {
				key: 0,
				ref_key: "before",
				ref: b,
				class: "vue-recycle-scroller__slot"
			}, [renderSlot(t.$slots, "before")], 512)) : createCommentVNode("", !0),
			(openBlock(), createBlock(resolveDynamicComponent(e.listTag), {
				style: normalizeStyle(Z.value),
				class: normalizeClass(["vue-recycle-scroller__item-wrapper", e.listClass])
			}, {
				default: withCtx(() => [
					g.value && unref(v) > 0 ? (openBlock(), createBlock(resolveDynamicComponent(e.itemTag), {
						key: 0,
						"aria-hidden": "true",
						class: "vue-recycle-scroller__item-spacer",
						style: normalizeStyle(J.value)
					}, null, 8, ["style"])) : createCommentVNode("", !0),
					(openBlock(!0), createElementBlock(Fragment, null, renderList(unref(V), (l) => (openBlock(), createBlock(C, mergeProps({
						key: l.nr.id,
						view: l,
						"item-tag": e.itemTag,
						style: unref(k) ? unref(D)(l) : null,
						class: ["vue-recycle-scroller__item-view", [e.itemClass, { hover: !e.skipHover && y.value === l.nr.key }]]
					}, toHandlers(e.skipHover ? {} : {
						mouseenter: () => {
							X(l.nr.key);
						},
						mouseleave: () => {
							Y();
						}
					})), {
						default: withCtx((n) => [renderSlot(t.$slots, "default", mergeProps({ ref_for: !0 }, n))]),
						_: 2
					}, 1040, [
						"view",
						"item-tag",
						"style",
						"class"
					]))), 128)),
					g.value && unref(S) > 0 ? (openBlock(), createBlock(resolveDynamicComponent(e.itemTag), {
						key: 1,
						"aria-hidden": "true",
						class: "vue-recycle-scroller__item-spacer",
						style: normalizeStyle(Q.value)
					}, null, 8, ["style"])) : createCommentVNode("", !0),
					e.items.length === 0 ? renderSlot(t.$slots, "empty", { key: 2 }) : createCommentVNode("", !0)
				]),
				_: 3
			}, 8, ["style", "class"])),
			t.$slots.after ? (openBlock(), createElementBlock("div", {
				key: 1,
				ref_key: "after",
				ref: _,
				class: "vue-recycle-scroller__slot"
			}, [renderSlot(t.$slots, "after")], 512)) : createCommentVNode("", !0),
			createVNode(I, { onNotify: unref(q) }, null, 8, ["onNotify"])
		], 2)), [[unref(M), unref(G)]]);
	}
});
var W$1 = /* @__PURE__ */ defineComponent({
	inheritAttrs: !1,
	__name: "DynamicScroller",
	props: {
		items: {},
		keyField: { default: "id" },
		direction: { default: "vertical" },
		listTag: { default: "div" },
		itemTag: { default: "div" },
		minItemSize: {},
		shift: {
			type: Boolean,
			default: !1
		},
		cache: { default: void 0 },
		disableTransform: {
			type: Boolean,
			default: !1
		},
		flowMode: {
			type: Boolean,
			default: !1
		},
		hiddenPosition: { default: void 0 },
		enabled: {
			type: Boolean,
			default: !0
		},
		pageMode: {
			type: Boolean,
			default: !1
		},
		scrollParent: { default: void 0 }
	},
	emits: ["resize", "visible"],
	setup(c, { expose: m, emit: f }) {
		const e = c, a = f, r = ref(), p = toRef(e, "items"), u = computed(() => {
			var t;
			const o = (t = r.value) == null ? void 0 : t.el;
			return o && typeof o == "object" && "value" in o ? o.value : o;
		}), { itemsWithSize: g, forceUpdate: y, startSpacerSize: S, endSpacerSize: z, scrollToItem: v, scrollToPosition: P, findItemIndex: k, getItemOffset: B, getItemSize: I, cacheSnapshot: T, restoreCache: M, scrollToBottom: $, onScrollerResize: w, onScrollerVisible: R } = vt(computed(() => ({
			items: p,
			keyField: e.keyField,
			direction: e.direction,
			minItemSize: e.minItemSize,
			shift: e.shift,
			cache: e.cache,
			flowMode: e.flowMode,
			hiddenPosition: e.hiddenPosition,
			enabled: e.enabled,
			pageMode: e.pageMode,
			scrollParent: e.scrollParent,
			el: u.value,
			onResize: () => a("resize"),
			onVisible: () => a("visible")
		})));
		function _(o, t, s) {
			return {
				item: o.item,
				index: t,
				active: s,
				itemWithSize: o
			};
		}
		return m({
			startSpacerSize: S,
			endSpacerSize: z,
			scrollToItem: v,
			scrollToPosition: P,
			findItemIndex: k,
			getItemOffset: B,
			scrollToBottom: $,
			getItemSize: I,
			cacheSnapshot: T,
			restoreCache: M,
			forceUpdate: y
		}), (o, t) => (openBlock(), createBlock(Se, mergeProps({
			ref_key: "scroller",
			ref: r,
			items: unref(g),
			"min-item-size": e.minItemSize,
			direction: e.direction,
			cache: e.cache,
			"disable-transform": e.disableTransform,
			"flow-mode": e.flowMode,
			"hidden-position": e.hiddenPosition,
			enabled: e.enabled,
			"page-mode": e.pageMode,
			"scroll-parent": e.scrollParent,
			"key-field": "id",
			"list-tag": e.listTag,
			"item-tag": e.itemTag
		}, o.$attrs, {
			onResize: unref(w),
			onVisible: unref(R)
		}), createSlots({
			default: withCtx(({ item: s, index: V, active: C }) => [renderSlot(o.$slots, "default", normalizeProps(guardReactiveProps(_(s, V, C))))]),
			empty: withCtx(() => [renderSlot(o.$slots, "empty")]),
			_: 2
		}, [o.$slots.before ? {
			name: "before",
			fn: withCtx(() => [renderSlot(o.$slots, "before")]),
			key: "0"
		} : void 0, o.$slots.after ? {
			name: "after",
			fn: withCtx(() => [renderSlot(o.$slots, "after")]),
			key: "1"
		} : void 0]), 1040, [
			"items",
			"min-item-size",
			"direction",
			"cache",
			"disable-transform",
			"flow-mode",
			"hidden-position",
			"enabled",
			"page-mode",
			"scroll-parent",
			"list-tag",
			"item-tag",
			"onResize",
			"onVisible"
		]));
	}
});
function _(i, A, c) {
	const R = inject("vscrollMeasurementContext"), n = inject("vscrollAnchorRegistry", null), u = computed(() => {
		const e = toValue(i).el;
		return toValue(A ?? e);
	}), p = { onResize: (e) => {
		var o;
		return (o = (c == null ? void 0 : c.onResize) ?? toValue(i).onResize) == null ? void 0 : o(e);
	} }, s = computed(() => toValue(toValue(i).enabled ?? !0)), t = q(i, u, R, p);
	let l = !1;
	function d() {
		l || (t.mount(), l = !0);
	}
	function a() {
		l && (t.unmount(), l = !1);
	}
	return onMounted(() => {
		s.value && d();
	}), watch(s, (e) => {
		if (e) d();
		else {
			const o = u.value;
			n && o && n.delete(o), a();
		}
	}), n && watch([
		t.id,
		t.finalActive,
		u,
		s
	], ([e, o, f, y], [I, g, m]) => {
		m && m !== f && n.delete(m), y && f && n.set(f, {
			active: o,
			id: e
		});
	}, { immediate: !0 }), onBeforeUnmount(() => {
		const e = u.value;
		n && e && n.delete(e), a();
	}), {
		id: t.id,
		size: t.size,
		finalActive: t.finalActive,
		updateSize: t.updateSize
	};
}
var B = /* @__PURE__ */ defineComponent({
	__name: "DynamicScrollerItem",
	props: {
		item: {},
		watchData: {
			type: Boolean,
			default: !1
		},
		active: { type: Boolean },
		index: { default: void 0 },
		sizeDependencies: { default: null },
		emitResize: {
			type: Boolean,
			default: !1
		},
		enabled: {
			type: Boolean,
			default: !0
		},
		tag: { default: "div" }
	},
	emits: ["resize"],
	setup(a, { emit: l }) {
		const t = a, n = l, o = ref();
		return _(t, o, { onResize: (e) => n("resize", e) }), (e, u) => (openBlock(), createBlock(resolveDynamicComponent(t.tag), {
			ref_key: "el",
			ref: o
		}, {
			default: withCtx(() => [renderSlot(e.$slots, "default")]),
			_: 3
		}, 512));
	}
});
/** Shared SDK/app virtual scrolling surface; it never owns selection or data requests. */
var HistoireVirtualList = defineComponent({
	name: "HistoireVirtualList",
	inheritAttrs: false,
	props: {
		/** Caller projections retain their exact keys and arbitrary row metadata. */
		items: {
			type: Array,
			required: true
		},
		/** Known row height uses cheap fixed-size recycling; omitted height is measured. */
		itemSize: {
			type: Number,
			default: void 0
		},
		/** Measured lists reserve an estimated minimum height before discovery. */
		minItemSize: {
			type: Number,
			default: 40
		},
		/** Follow nearest scrolling parent for lists embedded beside other sections. */
		pageMode: {
			type: Boolean,
			default: false
		},
		/** Preserve native list semantics where the calling surface uses them. */
		listTag: {
			type: String,
			default: "div"
		},
		/** Host classes applied to the native list inside the scroller. */
		listClass: {
			type: String,
			default: void 0
		},
		/** Native list item or generic tree presentation wrapper. */
		itemTag: {
			type: String,
			default: "div"
		}
	},
	slots: Object,
	setup(props, { attrs, slots, expose }) {
		const root = ref();
		const scroller = ref();
		let active = true;
		let action = 0;
		let pending;
		/** Mounted-range updates and retirement release the current dynamic row waiter once. */
		function wake() {
			const resolve = pending;
			pending = void 0;
			resolve?.();
		}
		/** New navigation cancels any previous wait before taking ownership. */
		function begin() {
			wake();
			return ++action;
		}
		onBeforeUnmount(() => {
			active = false;
			begin();
		});
		watch(() => props.items, wake, { flush: "post" });
		/** Native scroll events arrive later than Vue ticks; flush the library's public recycler. */
		async function resolveRow(key, request) {
			await nextTick();
			if (!active || request !== action) return;
			const index = props.items.findIndex((item) => item.key === key);
			if (index < 0) return;
			const current = scroller.value;
			current?.scrollToItem(index, { align: "nearest" });
			current?.updateVisibleItems?.(false, true);
			await nextTick();
			for (;;) {
				if (!active || request !== action || !props.items.some((item) => item.key === key)) return;
				const row = Array.from(root.value?.querySelectorAll("[data-virtual-key]") ?? []).find((element) => element.dataset.virtualKey === key);
				if (row || props.itemSize !== void 0) return row;
				await new Promise((resolve) => {
					pending = resolve;
				});
				await nextTick();
			}
		}
		/** Removed or superseded keyboard rows cannot acquire another view's focus. */
		function reveal(key) {
			return resolveRow(key, begin());
		}
		/** Recycled buttons cannot become an unintended target while moving focus. */
		async function focus(key) {
			const request = begin();
			const row = await resolveRow(key, request);
			if (active && request === action) row?.querySelector("button:not(:disabled), [tabindex], a[href]")?.focus({ preventScroll: true });
		}
		/** Page-mode lists have no owned viewport; both native scrollers use their root. */
		function getScrollTop() {
			return props.pageMode ? void 0 : (root.value?.firstElementChild)?.scrollTop;
		}
		/** Keep navigation inside library so measured and fixed lists share behavior. */
		function scrollToTop() {
			scroller.value?.scrollToPosition(0);
		}
		expose({
			reveal,
			focus,
			getScrollTop,
			scrollToTop
		});
		return () => {
			const dynamic = props.itemSize === void 0;
			return h("div", {
				...attrs,
				ref: root,
				class: [
					"histoire-virtual-list",
					attrs.class,
					{ "histoire-virtual-list-page": props.pageMode }
				]
			}, [h(dynamic ? W$1 : Se, {
				ref: scroller,
				items: props.items,
				keyField: "key",
				typeField: "kind",
				itemSize: props.itemSize,
				minItemSize: props.minItemSize,
				pageMode: props.pageMode,
				flowMode: true,
				listTag: props.listTag,
				listClass: props.listClass,
				itemTag: props.itemTag,
				buffer: 160,
				prerender: 12,
				emitUpdate: true,
				onUpdate: wake
			}, { default: (value) => {
				if (!value.active || props.items[value.index]?.key !== value.item.key) return null;
				const row = () => h("div", {
					"key": value.item.key,
					"data-virtual-key": value.item.key,
					"style": { paddingBottom: "var(--histoire-virtual-item-gap, 1px)" }
				}, [slots.default?.(value)]);
				return dynamic ? h(B, {
					item: value.item,
					active: value.active,
					index: value.index
				}, { default: row }) : row();
			} })]);
		};
	}
});
/** Session retains bounded history; this panel preserves current-variant display semantics. */
var HistoireEvents = defineComponent({
	name: "HistoireEvents",
	props: {
		/** Host utilities for documented component parts; package markers remain intact. */
		classes: partClassesProp(),
		/** First-party inspector shows cleaned payload directly in each event card. */
		inlineDetails: {
			type: Boolean,
			default: false
		}
	},
	setup(props) {
		const { session } = useHistoireContext();
		const snapshot = useHistoireSnapshot();
		const list = ref();
		const runtimeId = computed(() => snapshot.value.runtime.runtimeId);
		const storyId = computed(() => snapshot.value.selection?.storyId);
		const variantId = computed(() => snapshot.value.selection?.variantId);
		const history = computed(() => snapshot.value.events.items);
		const droppedCount = computed(() => snapshot.value.events.droppedCount);
		const owner = computed(() => JSON.stringify([
			runtimeId.value,
			storyId.value,
			variantId.value
		]));
		const items = computed((previous) => {
			const next = history.value.filter((event) => event.runtimeId === runtimeId.value && event.target.storyId === storyId.value && event.target.variantId === variantId.value);
			return previous && previous.length === next.length && previous.every((event, index) => event === next[index]) ? previous : next;
		});
		const displayed = computed(() => (props.inlineDetails ? [...items.value].reverse() : items.value).map((event) => ({
			key: JSON.stringify([event.runtimeId, event.sequence]),
			event
		})));
		let afterRender;
		onUpdated(() => afterRender?.());
		watch([
			() => props.inlineDetails,
			owner,
			() => items.value.at(-1)?.sequence
		], async ([inline, target, newest], [wasInline, previousTarget, previous], onCleanup) => {
			if (!inline || !wasInline || target !== previousTarget || newest === void 0 || newest === previous) return;
			const offset = list.value?.getScrollTop();
			if (offset === void 0 || offset > 80) return;
			let cancelled = false;
			let renderedOffset;
			afterRender = () => renderedOffset = list.value?.getScrollTop();
			onCleanup(() => {
				cancelled = true;
				afterRender = void 0;
			});
			await nextTick();
			if (cancelled || !props.inlineDetails || owner.value !== target || items.value.at(-1)?.sequence !== newest) return;
			const current = list.value?.getScrollTop();
			if (current === void 0 || current > 80 && current !== renderedOffset) return;
			list.value?.scrollToTop();
			afterRender = void 0;
		});
		return () => {
			return h("section", {
				"class": mergePartClass("histoire-events", props.classes?.root),
				"aria-label": "Histoire events"
			}, [
				props.inlineDetails ? h("span", { class: mergePartClass("histoire-events-count", props.classes?.count) }, `${items.value.length} events · newest first`) : null,
				h(HstButton, {
					color: "flat",
					type: "button",
					class: props.classes?.loadMore,
					onClick: () => session.events.clear()
				}, { default: () => props.inlineDetails ? "Clear" : "Clear events" }),
				droppedCount.value ? h("output", `${droppedCount.value} dropped`) : null,
				h(HistoireVirtualList, {
					ref: list,
					items: displayed.value,
					minItemSize: 72,
					listTag: "ol",
					itemTag: "li",
					listClass: props.classes?.list
				}, { default: ({ index }) => {
					const event = displayed.value[index].event;
					const payload = event.payload;
					const name = typeof payload?.name === "string" ? payload.name : "Event";
					const argument = payload && Object.hasOwn(payload, "argument") ? payload.argument : event.payload;
					const heading = [name, h("time", {
						class: props.classes?.time,
						datetime: new Date(event.timestamp).toISOString()
					}, props.inlineDetails ? new Date(event.timestamp).toLocaleTimeString(void 0, { hour12: false }) : new Date(event.timestamp).toISOString())];
					if (props.inlineDetails) return h("div", {
						"class": mergePartClass("histoire-event-row", props.classes?.row),
						"data-test-id": "event-item"
					}, [h("div", { class: mergePartClass("histoire-event-heading", props.classes?.heading) }, heading), h("pre", { class: mergePartClass("histoire-event-argument", props.classes?.argument) }, JSON.stringify(argument, null, 2))]);
					return h("div", { class: mergePartClass("histoire-event-row", props.classes?.row) }, h(HistoireDropdown, {
						"placement": "right",
						"data-test-id": "event-item"
					}, {
						default: () => h(HstButton, {
							color: "flat",
							type: "button",
							class: props.classes?.heading
						}, { default: () => heading }),
						popper: () => h("pre", { class: props.classes?.argument }, JSON.stringify(argument, null, 2))
					}));
				} })
			]);
		};
	}
});
/** Shared immutable highlighter; lazy UI-only dependency never enters SDK/protocol. */
var highlighter;
/** Highlighter escapes source text; failures retain plain safe source display. */
async function highlightHistoireSource(body, language, dark) {
	try {
		highlighter ??= globalThis["__vitest_browser_runner__"].wrapDynamicImport(() => __vitePreload(() => import("./dist-DjyOHM1d.js"), __vite__mapDeps([0,1,2,3]))).then((module) => module.createHighlighter({
			themes: ["github-light", "github-dark"],
			langs: [
				"html",
				"pug",
				"vue",
				"svelte",
				"javascript",
				"typescript",
				"jsx",
				"tsx",
				"json",
				"css"
			]
		}));
		const instance = await highlighter;
		const lang = language && instance.getLoadedLanguages().includes(language) ? language : "html";
		return instance.codeToHtml(body, {
			lang,
			theme: dark ? "github-dark" : "github-light"
		});
	} catch {
		highlighter = void 0;
		return null;
	}
}
/** Preserve original text; language hint never imports or evaluates story modules. */
async function prepareHistoireSource(content, dark) {
	const extension = content.relativePath?.split(".").pop();
	const language = content.language ?? {
		js: "javascript",
		ts: "typescript"
	}[extension ?? ""] ?? extension;
	return {
		content,
		html: await highlightHistoireSource(content.body, language, dark)
	};
}
/** Render source safely while letting host classes reach Shiki's generated pre element. */
function renderSourceContent(value, preClass) {
	if (value.html === null) return h("div", { class: "histoire-source-content" }, h("pre", { class: preClass }, value.content.body));
	const escapedClass = preClass?.replace(/[&"<>]/g, (character) => ({
		"&": "&amp;",
		"\"": "&quot;",
		"<": "&lt;",
		">": "&gt;"
	})[character]);
	const html = escapedClass ? value.html.replace(/(<pre\s+class=")/, (prefix) => `${prefix}${escapedClass} `) : value.html;
	return h("div", { class: "histoire-source-content" }, h("div", { innerHTML: html }));
}
/** Explicit raw/dynamic source modes; unavailable dynamic never creates preview or silently switches. */
var HistoireSource = defineComponent({
	name: "HistoireSource",
	props: {
		/** Host utilities for documented component parts; package markers remain intact. */
		classes: partClassesProp(),
		/** Hide built-in mode and copy actions when the host supplies its own. */
		showActions: {
			type: Boolean,
			default: true
		},
		/** Explicit source mode; never silently switches to another generation. */
		mode: {
			type: String,
			default: "raw"
		},
		/** Code surface appearance can differ from surrounding provider. */
		appearance: {
			type: String,
			default: "auto"
		}
	},
	emits: [
		"content",
		"error",
		"status",
		"update:mode"
	],
	setup(props, { emit, expose }) {
		const { session } = useHistoireContext();
		const snapshot = useHistoireSnapshot();
		const providerDark = useHistoireControls().dark;
		const dark = computed(() => props.appearance === "auto" ? providerDark.value : props.appearance === "dark");
		const mode = shallowRef(props.mode);
		const state = shallowRef({
			status: "idle",
			value: null,
			error: null
		});
		const controller = createHistoireContentController(session, () => {
			const value = session.getSnapshot();
			return [
				value.status,
				value.stale,
				value.source?.epoch,
				value.source?.revision,
				value.selection?.storyId,
				dark.value,
				mode.value,
				...mode.value === "dynamic" ? [
					value.selection?.variantId,
					value.runtime.status,
					value.runtime.runtimeId,
					value.state
				] : []
			];
		}, async () => {
			const value = session.getSnapshot();
			if (!value.selection) return null;
			if (mode.value === "dynamic" && value.runtime.status !== "ready") throw new HistoireSdkError("PREVIEW_NOT_READY", "Wait for the variant to finish loading before viewing its source.");
			return prepareHistoireSource(await session.source.get({
				storyId: value.selection.storyId,
				...mode.value === "dynamic" && value.selection.variantId ? { variantId: value.selection.variantId } : {},
				mode: mode.value
			}), dark.value);
		}, (value) => {
			state.value = value;
			emit("status", {
				status: value.status,
				empty: value.value?.content.body === ""
			});
			if (value.status === "ready") emit("content", value.value.content);
			if (value.status === "error") emit("error", value.error);
		});
		useHistoireResource(controller.close);
		expose({ refresh: controller.refresh });
		onMounted(() => void controller.start());
		watch(() => props.mode, (value) => {
			mode.value = value;
			controller.refresh();
		});
		watch(dark, () => void controller.refreshIfChanged());
		/** Panel choice remains explicit and can be controlled by host's mode prop. */
		function choose(value) {
			mode.value = value;
			emit("update:mode", value);
			controller.refresh();
		}
		/** Copy uses current captured text; failures stay panel-local and observed. */
		function copy() {
			const content = state.value.value?.content.body;
			if (content !== void 0) globalThis.navigator?.clipboard?.writeText(content).catch((error) => emit("error", error));
		}
		return () => {
			const value = state.value.value;
			return h("section", {
				"class": mergePartClass("histoire-source", props.classes?.root),
				"aria-label": "Histoire source",
				"aria-busy": state.value.status === "loading"
			}, [
				props.showActions ? h("div", {
					"class": "histoire-content-actions",
					"role": "group",
					"aria-label": "Source mode"
				}, [
					h(HstButton, {
						"color": "flat",
						"type": "button",
						"aria-pressed": mode.value === "raw",
						"disabled": !snapshot.value.capabilities.rawSource.available,
						"onClick": () => choose("raw")
					}, { default: () => "Raw" }),
					h(HstButton, {
						"color": "flat",
						"type": "button",
						"aria-pressed": mode.value === "dynamic",
						"onClick": () => choose("dynamic")
					}, { default: () => "Dynamic" }),
					h(HstButton, {
						color: "flat",
						type: "button",
						disabled: !value,
						onClick: copy
					}, { default: () => "Copy" })
				]) : null,
				state.value.error ? h("p", {
					role: "alert",
					class: props.classes?.alert
				}, state.value.error.message ?? String(state.value.error)) : null,
				value ? renderSourceContent(value, props.classes?.pre) : null
			]);
		};
	}
});
/** Scoped injection keeps neighboring providers and independent searches separate. */
var navigationKey = Symbol("histoire-search-navigation");
/** Story results precede extension actions; one owner activates exactly one item. */
function createHistoireSearchNavigation() {
	const results = shallowRef([]);
	const extensions = shallowRef([]);
	const active = shallowRef(0);
	return {
		setResults(actions) {
			results.value = actions;
			active.value = 0;
		},
		setExtensions(actions) {
			const highlighted = extensions.value[active.value - results.value.length];
			extensions.value = actions;
			if (highlighted) {
				const index = actions.findIndex((action) => action.id === highlighted.id);
				active.value = index < 0 ? -1 : results.value.length + index;
			} else if (active.value >= results.value.length + actions.length) active.value = -1;
		},
		focus(index, extension = false) {
			active.value = index + (extension ? results.value.length : 0);
		},
		isActive(index, extension = false) {
			return active.value === index + (extension ? results.value.length : 0);
		},
		keydown(event) {
			if (event.defaultPrevented || ![
				"ArrowDown",
				"ArrowUp",
				"Enter"
			].includes(event.key)) return;
			const actions = [...results.value, ...extensions.value.map((action) => action.activate)];
			if (!actions.length) {
				if (event.key === "Enter") event.preventDefault();
				return;
			}
			event.preventDefault();
			if (event.key === "Enter") actions[active.value]?.();
			else if (active.value < 0) active.value = event.key === "ArrowDown" ? 0 : actions.length - 1;
			else active.value = (active.value + (event.key === "ArrowDown" ? 1 : -1) + actions.length) % actions.length;
		}
	};
}
/** Independent panels create local navigation, with no global active search. */
function useHistoireSearchNavigation() {
	return inject(navigationKey, void 0) ?? createHistoireSearchNavigation();
}
/** Independent search reuses source Fuse ranking; superseded queries never render or activate. */
var HistoireSearch = defineComponent({
	name: "HistoireSearch",
	emits: [
		"select",
		"query",
		"error"
	],
	setup(_props, { emit, expose }) {
		const context = useHistoireContext();
		const { session } = context;
		let active = true;
		const input = shallowRef(null);
		const query = shallowRef("");
		const navigation = useHistoireSearchNavigation();
		const state = shallowRef({
			status: "idle",
			value: null,
			error: null
		});
		const controller = createHistoireContentController(session, () => {
			const value = session.getSnapshot();
			return [
				query.value,
				value.source?.epoch,
				value.source?.revision,
				value.status,
				value.stale
			];
		}, () => query.value.trim() ? session.catalog.search(query.value) : Promise.resolve(null), (value) => {
			state.value = value;
			navigation.setResults(value.status === "ready" ? (value.value ?? []).map((result) => () => select(result)) : []);
		});
		useHistoireResource(() => {
			active = false;
			controller.close();
		});
		useHistoireSearchShortcut(input);
		onMounted(() => void controller.start());
		watch(query, () => {
			emit("query", query.value);
			controller.refresh();
		}, { flush: "sync" });
		expose({
			focus: () => input.value?.focus(),
			search: (value) => query.value = value
		});
		/** Portable result activates session only; host URLs/titles remain caller-owned. */
		function select(result) {
			const source = session.getSnapshot().source;
			session.selection.select(result.target).then(() => {
				if (!active || !context.panels.showDocs(result, source)) return;
				emit("select", result);
			}).catch((error) => {
				if (active) emit("error", error);
			});
		}
		/** Result navigation remains scoped to this input, preserving unrelated host shortcuts. */
		function keydown(event) {
			if (event.key === "Escape") {
				query.value = "";
				return;
			}
			navigation.keydown(event);
		}
		return () => h("section", {
			"class": "histoire-search",
			"aria-label": "Histoire search",
			"aria-busy": state.value.status === "loading"
		}, [
			h(HstText, {
				"layout": "inline",
				"ref": (value) => {
					input.value = getControlElement(value);
				},
				"type": "search",
				"aria-label": "Search stories and docs",
				"modelValue": query.value,
				"onUpdate:modelValue": (value) => query.value = value,
				"onKeydown": keydown
			}),
			state.value.error ? h("p", { role: "alert" }, state.value.error.message ?? String(state.value.error)) : null,
			state.value.status === "ready" && !state.value.value?.length ? h("output", "No matches") : null,
			h("ul", (state.value.value ?? []).map((result, index) => h("li", { key: JSON.stringify([
				result.target.storyId,
				result.target.variantId,
				result.kind
			]) }, h(HstButton, {
				"color": "flat",
				"type": "button",
				"aria-current": navigation.isActive(index) ? "true" : void 0,
				"onFocus": () => navigation.focus(index),
				"onClick": () => select(result)
			}, { default: () => [result.title, result.excerpt ? h("small", result.excerpt) : null] }))))
		]);
	}
});
/** Delays plugin-provided loading markup once, including host-supplied components. */
var DelayedState = defineComponent({ setup(_props, { slots }) {
	const visible = useLoadingDelay(true);
	return () => visible.value ? h(LoadingDelayBoundary, null, slots.default) : null;
} });
/** Provided component rendering each state kind. */
var STATE_COMPONENTS = {
	empty: "WorkbenchEmptyState",
	loading: "WorkbenchLoadingState",
	error: "WorkbenchErrorState"
};
/**
* Creates the `renderState` of one view, called in the view component's setup. States render
* with the given workbench components, else the ones provided around the view (native), as
* separate Vue roots inside plugin-owned elements that share the view's app context; without
* components they render plain markup.
* @param given Components of the calling workbench.
*/
function createViewStateRenderer(given) {
	const components = given ?? inject(WORKBENCH_COMPONENTS_KEY, null);
	const appContext = getCurrentInstance()?.appContext ?? null;
	const roots = /* @__PURE__ */ new Set();
	const plain = /* @__PURE__ */ new Set();
	let released = false;
	/**
	* Unmounts the Vue root in `container`, if any.
	* @param container Plugin-owned element.
	*/
	function unmountRoot(container) {
		if (roots.delete(container)) render(null, container);
	}
	return {
		renderState(container, state) {
			if (released) return;
			const component = state && components?.[STATE_COMPONENTS[state.kind]];
			if (!state || !component) {
				unmountRoot(container);
				plain.add(container);
				renderPlainWorkbenchState(container, state);
				return;
			}
			const { kind, detail, ...props } = state;
			cancelPlainLoadingState(container);
			plain.delete(container);
			const stateNode = () => h(component, props, detail ? { default: () => detail } : void 0);
			const vnode = kind === "loading" ? h(DelayedState, null, stateNode) : stateNode();
			vnode.appContext = appContext;
			if (!roots.has(container)) container.replaceChildren();
			render(vnode, container);
			roots.add(container);
		},
		release() {
			released = true;
			for (const container of [...roots]) unmountRoot(container);
			for (const container of plain) cancelPlainLoadingState(container);
			plain.clear();
		}
	};
}
/**
* Lifecycle of one contribution view, shared by the standalone workbench and native providers:
* provides the `WorkbenchViewBinding` (live context + view host), keeps Vue view errors local and
* attributed, mounts DOM views through the host's mount manager (which owns update ordering and
* late disposal), pushes context snapshots without remounting, and releases everything on unmount.
* Callers render the states (failure, pending, component, container) with their own components.
* @param options Host, contribution, context source and overlay placement.
*/
function useExtensionView(options) {
	const { host, contribution } = options;
	const { id } = contribution;
	const view = contribution;
	const current = shallowRef(options.context());
	const failure = shallowRef();
	const pending = shallowRef(!view.component);
	const container = shallowRef();
	const controller = new AbortController();
	let overlayRoot;
	let attached = false;
	let mounted;
	let componentMounted = false;
	const states = createViewStateRenderer(options.components);
	/** Appends the overlay root to its parent once that parent is known. */
	function attachOverlayRoot() {
		const parent = overlayRoot && !attached ? options.overlayParent() : void 0;
		if (!parent || !overlayRoot) return;
		parent.append(overlayRoot);
		attached = true;
	}
	/** Per-view overlay element, created on first use so views without popovers add nothing. */
	function ensureOverlayRoot() {
		if (!overlayRoot) {
			overlayRoot = document.createElement("div");
			overlayRoot.className = "histoire-extension-overlay-root";
			overlayRoot.setAttribute("data-histoire-contribution", id);
			attachOverlayRoot();
		}
		return overlayRoot;
	}
	const viewHost = {
		signal: controller.signal,
		get overlayRoot() {
			return ensureOverlayRoot();
		},
		reportError: (error) => {
			if (!controller.signal.aborted) host.reportViewError(id, error, "report");
		},
		renderState: states.renderState
	};
	provide(WORKBENCH_VIEW_KEY, {
		get context() {
			return current.value;
		},
		host: viewHost
	});
	/**
	* Shows the error state of this view only.
	* @param error View failure.
	*/
	function fail(error) {
		failure.value = { error };
		pending.value = false;
	}
	onErrorCaptured((error) => {
		if (failure.value) return false;
		const phase = componentMounted ? "update" : "mount";
		host.reportViewError(id, error, phase);
		fail(error);
		return false;
	});
	onMounted(() => {
		attachOverlayRoot();
		if (view.component || !container.value) return;
		mounted = host.mount(id, container.value, current.value, {
			overlayRoot: ensureOverlayRoot(),
			onError: fail,
			renderState: states.renderState
		});
		mounted.ready.then(() => {
			pending.value = false;
		}, () => {});
	});
	watch(options.context, (context) => {
		current.value = context;
		mounted?.update(context);
	});
	onBeforeUnmount(() => {
		controller.abort();
		states.release();
		mounted?.dispose();
		overlayRoot?.remove();
	});
	return {
		name: view.label ?? view.title,
		component: view.component,
		current,
		failure,
		pending,
		container,
		onComponentMounted: () => {
			componentMounted = true;
		}
	};
}
/** Native primary panel action matching host control height and theme. */
var NativeWorkbenchPanelAction = defineComponent({
	name: "NativeWorkbenchPanelAction",
	props: {
		/** Offline Carbon glyph name. */
		icon: {
			type: String,
			required: true
		},
		/** Visible action label. */
		label: {
			type: String,
			required: true
		},
		/** Whether activation is disabled. */
		disabled: Boolean
	},
	emits: { 
	/** Main action activated. */
click: (_event) => true },
	setup: (props, { emit }) => () => h(HstButton, {
		color: "primary",
		disabled: props.disabled,
		onClick: (event) => emit("click", event)
	}, () => [h(BuiltinIcon, {
		icon: props.icon,
		size: 16
	}), props.label])
});
/**
* Shared state layout: visual, headline, optional detail and actions.
* @param attributes Root attributes (role, state kind).
* @param visual Icon badge or busy disc.
* @param title Headline.
* @param slots Detail and actions slots.
* @param slots.default Detail slot.
* @param slots.actions Actions slot.
*/
function state(attributes, visual, title, slots) {
	return h("div", {
		class: "histoire-state",
		...attributes
	}, [
		h("span", {
			"class": "histoire-state-visual",
			"aria-hidden": "true"
		}, visual),
		h("strong", title),
		slots.default ? h("p", slots.default()) : null,
		slots.actions ? h("div", { class: "histoire-state-actions" }, slots.actions()) : null
	]);
}
/** Native empty state. */
var EmptyState = defineComponent({
	name: "HistoireWorkbenchEmptyState",
	props: {
		icon: {
			type: String,
			required: true
		},
		title: {
			type: String,
			required: true
		}
	},
	slots: Object,
	setup: (props, { slots }) => () => state({
		"role": "status",
		"data-state": "empty"
	}, h(BuiltinIcon, {
		icon: props.icon,
		size: 20
	}), props.title, slots)
});
/** Native loading state. */
var LoadingState = defineComponent({
	name: "HistoireWorkbenchLoadingState",
	props: { title: {
		type: String,
		required: true
	} },
	slots: Object,
	setup(props, { slots }) {
		const visible = useLoadingDelay(true);
		return () => visible.value ? state({
			"role": "status",
			"aria-atomic": "true",
			"data-state": "loading"
		}, h(HstPulsatingDisc, {
			size: 24,
			immediate: true
		}), props.title, { default: slots.default }) : null;
	}
});
/** Native error state, announced as an alert. */
var ErrorState = defineComponent({
	name: "HistoireWorkbenchErrorState",
	props: {
		icon: {
			type: String,
			default: "error-filled"
		},
		title: {
			type: String,
			required: true
		}
	},
	slots: Object,
	setup: (props, { slots }) => () => state({
		"role": "alert",
		"aria-atomic": "true",
		"data-state": "error"
	}, h(BuiltinIcon, {
		icon: props.icon,
		size: 20
	}), props.title, slots)
});
/** Native pane header. */
var PaneHeader = defineComponent({
	name: "HistoireWorkbenchPaneHeader",
	props: { title: {
		type: String,
		required: true
	} },
	slots: Object,
	setup: (props, { slots }) => () => h("header", { class: "histoire-pane-header" }, [h("h2", props.title), slots.default?.()])
});
/** Native pane toolbar row. */
var PaneToolbar = defineComponent({
	name: "HistoireWorkbenchPaneToolbar",
	slots: Object,
	setup: (_props, { slots }) => () => h("div", { class: "histoire-pane-toolbar" }, slots.default?.())
});
/** Native pane list body. */
var PaneList = defineComponent({
	name: "HistoireWorkbenchPaneList",
	slots: Object,
	setup: (_props, { slots }) => () => h("div", { class: "histoire-pane-list" }, slots.default?.())
});
/** Components native providers hand to plugin views. */
var histoireWorkbenchComponents = Object.freeze({
	WorkbenchEmptyState: EmptyState,
	WorkbenchLoadingState: LoadingState,
	WorkbenchErrorState: ErrorState,
	WorkbenchPanelAction: NativeWorkbenchPanelAction,
	WorkbenchPaneHeader: PaneHeader,
	WorkbenchPaneToolbar: PaneToolbar,
	WorkbenchPaneList: PaneList
});
/**
* Provides the native components unless an enclosing workbench (the standalone app, or an
* outer provider) already did, so nested selected-frame providers keep the outer look.
*/
function provideNativeWorkbenchComponents() {
	if (!inject(WORKBENCH_COMPONENTS_KEY, null)) provide(WORKBENCH_COMPONENTS_KEY, histoireWorkbenchComponents);
}
/**
* Renders one contribution's view in a native provider: Vue `component` views through the
* caller's Vue app (same instance as the plugin when the host imported it), DOM `mount` views
* through the caller-owned extension host. Context snapshots update the view without remounting.
* Failures stay local to this view and are recorded as diagnostics of the contribution's plugin.
* Pending and failed views render the workbench state components plugin views also receive
* (an enclosing workbench's, else the native ones).
*/
var HistoireExtensionView = defineComponent({
	name: "HistoireExtensionView",
	props: {
		/** Host utilities for documented component parts; package markers remain intact. */
		classes: partClassesProp(),
		/** Explicit false makes the view inert; omission preserves host pointer behavior. */
		interactive: {
			type: Boolean,
			default: void 0
		},
		/** Fixed for the component lifetime; key the component by contribution object. */
		contribution: {
			type: Object,
			required: true
		},
		/** Surface context snapshot. */
		context: {
			type: Object,
			required: true
		}
	},
	setup(props) {
		const provider = useHistoireContext();
		const { id } = props.contribution;
		const framed = "degradedVisualIntegration" in props.contribution && props.contribution.degradedVisualIntegration === true;
		const view = useExtensionView({
			host: provider.extensions.host,
			contribution: props.contribution,
			context: () => props.context,
			overlayParent: () => provider.overlay.value ?? provider.root.value ?? document.body
		});
		const { name } = view;
		const loadingVisible = useLoadingDelay(() => view.pending.value && !view.failure.value && !view.component);
		const components = inject(WORKBENCH_COMPONENTS_KEY, null);
		const ErrorState = components?.WorkbenchErrorState ?? histoireWorkbenchComponents.WorkbenchErrorState;
		const LoadingState = components?.WorkbenchLoadingState ?? histoireWorkbenchComponents.WorkbenchLoadingState;
		return () => {
			const error = view.failure.value?.error;
			return h("div", {
				"class": mergePartClass("histoire-extension-view", props.classes?.root),
				"inert": props.interactive === false ? true : void 0,
				"style": props.interactive === false ? { pointerEvents: "none" } : void 0,
				"data-histoire-interactive": props.interactive,
				"data-histoire-contribution": id
			}, [view.failure.value ? h(ErrorState, { title: name ? `${name} failed` : "Extension failed" }, () => error instanceof Error ? error.message : String(error ?? "")) : view.component ? framed ? h("div", { class: "histoire-extension-degraded" }, [h(view.component, {
				context: view.current.value,
				onVnodeMounted: view.onComponentMounted
			})]) : h(view.component, {
				context: view.current.value,
				onVnodeMounted: view.onComponentMounted
			}) : loadingVisible.value ? h(LoadingDelayBoundary, null, () => h(LoadingState, { title: name ? `Loading ${name}` : "Loading extension" })) : null, view.component ? null : h("div", {
				ref: view.container,
				class: [mergePartClass("histoire-extension-mount", props.classes?.mount), framed && "histoire-extension-degraded"],
				hidden: !!view.failure.value
			})]);
		};
	}
});
/**
* Native toolbar groups receiving plugin items, in toolbar order. Each has the same name as its
* standalone workbench counterpart:
* - `viewport`: after Viewport width, height, Rotate and Viewport preset.
* - `background`: after Background and Checkerboard.
* - `ui`: after Appearance (where it would be when the color scheme switch is hidden).
* - `plugins`: trailing group after Open in editor.
* Groups without a native counterpart (`search`, `tools`, `arrange`, `zoom`, `screenshot`,
* `embed`, `inspector`) and unknown names fall back to `plugins`.
*/
var NATIVE_TOOLBAR_GROUPS = [
	"viewport",
	"background",
	"ui",
	"plugins"
];
/**
* Native group rendering items of `group`.
* @param group Contribution group.
*/
function nativeToolbarGroup(group) {
	return NATIVE_TOOLBAR_GROUPS.includes(group) ? group : "plugins";
}
/**
* Plugin toolbar items of one native toolbar group (see `NATIVE_TOOLBAR_GROUPS`), in registry
* order, from the provider's extension host. Items naming a group without a native counterpart
* render in the trailing `plugins` group.
* Actions run once at a time against the root context; toggles re-read `pressed` after each run
* and on host notifications; popovers and custom items render their views.
*/
var ToolbarExtensions = defineComponent({
	name: "HistoireToolbarExtensions",
	props: { 
	/** Native group whose items render here. */
group: {
		type: String,
		required: true
	} },
	emits: ["error"],
	setup(props, { emit }) {
		const { extensions } = useHistoireContext();
		const running = shallowReactive(/* @__PURE__ */ new Set());
		const failedToggles = /* @__PURE__ */ new WeakSet();
		const runs = shallowRef(0);
		const keyOf = createContributionKeys();
		/** Runs one action item; failures reach the toolbar's error event. */
		function run(item, context) {
			if (running.has(item.id)) return;
			running.add(item.id);
			extensions.run(item.id, context).catch((error) => emit("error", error)).finally(() => {
				running.delete(item.id);
				runs.value++;
			});
		}
		/** Toggle state; a throwing `pressed` is reported once and reads as unpressed. */
		function pressed(item, context) {
			if (item.type !== "toggle" || failedToggles.has(item)) return false;
			try {
				return item.pressed(context);
			} catch (error) {
				failedToggles.add(item);
				extensions.host?.reportViewError(item.id, error, "report");
				return false;
			}
		}
		/** Renders one item by type. */
		function render(item, context) {
			if (item.type === "custom") return h(HistoireExtensionView, {
				key: keyOf(item),
				contribution: item,
				context
			});
			if (item.type === "popover") return h(HistoireDropdown, {
				key: keyOf(item),
				placement: "bottom"
			}, {
				default: () => h(HstButton, {
					"color": "flat",
					"type": "button",
					"aria-haspopup": "dialog"
				}, { default: () => item.label }),
				popper: () => h(HistoireExtensionView, {
					contribution: item,
					context
				})
			});
			return h(HstButton, {
				"key": keyOf(item),
				"color": "flat",
				"type": "button",
				"disabled": running.has(item.id),
				"aria-pressed": item.type === "toggle" ? pressed(item, context) : void 0,
				"onClick": () => run(item, context)
			}, { default: () => item.label });
		}
		return () => {
			runs.value;
			const context = extensions.context;
			if (!context) return null;
			return extensions.available("toolbar.item", context).filter((item) => nativeToolbarGroup(item.group) === props.group).map((item) => render(item, context));
		};
	}
});
/** Scoped preferences work without primary; runtime receives current settings when explicitly mounted. */
var HistoireToolbar = defineComponent({
	name: "HistoireToolbar",
	emits: ["error"],
	setup(_props, { emit }) {
		const { session } = useHistoireContext();
		const snapshot = useHistoireSnapshot();
		const width = ref(String(snapshot.value.settings.responsiveWidth));
		const height = ref(snapshot.value.settings.responsiveHeight == null ? "" : String(snapshot.value.settings.responsiveHeight));
		watch(() => snapshot.value.settings.responsiveWidth, (value) => width.value = String(value));
		watch(() => snapshot.value.settings.responsiveHeight, (value) => height.value = value == null ? "" : String(value));
		/** Every complete patch is validated atomically by session; failures remain visible to host. */
		function update(patch) {
			session.settings.update(patch).catch((error) => emit("error", error));
		}
		/** First-party finite editor action names only collected story target. */
		function editor() {
			const target = snapshot.value.selection;
			if (target && canOpenHistoireTargetInEditor(snapshot.value, target)) requestHistoireOpenInEditor(session, target).catch((error) => emit("error", error));
		}
		/** Plugin items of one native group, after that group's built-ins. */
		function plugins(group) {
			return h(ToolbarExtensions, {
				group,
				onError: (error) => emit("error", error)
			});
		}
		return () => {
			const settings = snapshot.value.settings;
			let config;
			try {
				config = getHistoireSessionDescriptor(session).config;
			} catch {}
			const selection = snapshot.value.selection;
			const selectedStory = snapshot.value.catalog.stories.find((story) => story.id === selection?.storyId);
			const showEditor = !selection || !!selectedStory && isHistoireProjectFileOrigin(selectedStory.fileOrigin);
			return h("section", {
				"class": "histoire-toolbar",
				"aria-label": "Histoire toolbar"
			}, [
				h(HstText, {
					"layout": "inline",
					"aria-label": "Viewport width",
					"type": "number",
					"min": 1,
					"modelValue": width.value,
					"onUpdate:modelValue": (value) => width.value = value,
					"onChange": () => update({ responsiveWidth: Number(width.value) })
				}),
				h(HstText, {
					"layout": "inline",
					"aria-label": "Viewport height",
					"type": "number",
					"min": 1,
					"modelValue": height.value,
					"onUpdate:modelValue": (value) => height.value = value,
					"onChange": () => update({ responsiveHeight: height.value ? Number(height.value) : null })
				}),
				h(HstButton, {
					"color": "flat",
					"type": "button",
					"aria-pressed": settings.rotate,
					"onClick": () => update({ rotate: !settings.rotate })
				}, { default: () => "Rotate" }),
				h(HstSelect, {
					"layout": "inline",
					"aria-label": "Viewport preset",
					"placeholder": "Viewport",
					"options": (config?.responsivePresets ?? []).map((preset, index) => ({
						value: index,
						label: preset.label
					})),
					"onUpdate:modelValue": (index) => {
						const preset = config?.responsivePresets[index];
						if (preset) update({
							responsiveWidth: preset.width,
							responsiveHeight: preset.height ?? null
						});
					}
				}),
				plugins("viewport"),
				h(HstSelect, {
					"layout": "inline",
					"aria-label": "Background",
					"modelValue": settings.backgroundColor,
					"options": [...config?.backgroundPresets.some((preset) => preset.color === "transparent") ? [] : [{
						value: "transparent",
						label: "Transparent"
					}], ...(config?.backgroundPresets ?? []).map((preset) => ({
						value: preset.color,
						label: preset.label
					}))],
					"onUpdate:modelValue": (value) => update({ backgroundColor: value })
				}),
				h(HstSwitch, {
					"title": "Checkerboard",
					"modelValue": settings.checkerboard,
					"onUpdate:modelValue": (value) => update({ checkerboard: value })
				}),
				plugins("background"),
				h(HstSelect, {
					"layout": "inline",
					"aria-label": "Direction",
					"modelValue": settings.textDirection,
					"options": [{
						value: "ltr",
						label: "LTR"
					}, {
						value: "rtl",
						label: "RTL"
					}],
					"onUpdate:modelValue": (value) => update({ textDirection: value })
				}),
				config?.theme.hideColorSchemeSwitch ? null : h(HstSelect, {
					"layout": "inline",
					"aria-label": "Appearance",
					"modelValue": settings.colorScheme,
					"options": [
						"auto",
						"light",
						"dark"
					],
					"onUpdate:modelValue": (value) => update({ colorScheme: value })
				}),
				plugins("ui"),
				showEditor ? h(HstButton, {
					color: "flat",
					type: "button",
					disabled: !canOpenHistoireTargetInEditor(snapshot.value, selection),
					onClick: editor
				}, { default: () => "Open in editor" }) : null,
				plugins("plugins")
			]);
		};
	}
});
/** Catalog navigation consumes exact IDs and remembers variants through session selection. */
var HistoireStoryTree = defineComponent({
	name: "HistoireStoryTree",
	props: {
		showVariants: {
			type: Boolean,
			default: true
		},
		foldersInitiallyOpen: {
			type: Boolean,
			default: true
		},
		expandedPaths: {
			type: Array,
			default: void 0
		}
	},
	emits: [
		"select",
		"folder",
		"error"
	],
	setup(props, { emit }) {
		const { session } = useHistoireContext();
		const snapshot = useHistoireSnapshot();
		const folders = shallowRef(/* @__PURE__ */ new Map());
		/** Caller owns routing; successful activation reports canonical resolved target. */
		function select(target) {
			session.selection.select(target).then(() => emit("select", session.getSnapshot().selection)).catch((error) => emit("error", error));
		}
		/** Recursive catalog tree keeps source group ordering, without array-offset story identities. */
		function rows(nodes, path = []) {
			return nodes.map((node) => {
				if (node.kind === "group") return h("li", { key: node.id ?? node.title }, [h("div", node.title), h("ul", rows(node.children, path))]);
				if (node.kind === "folder") {
					const full = [...path, node.title];
					const key = JSON.stringify(full);
					const open = props.expandedPaths ? props.expandedPaths.some((value) => JSON.stringify(value) === key) : folders.value.get(key) ?? props.foldersInitiallyOpen;
					return h("li", {
						"key": key,
						"data-test-id": "story-list-folder"
					}, h("details", {
						open,
						onToggle: (event) => {
							const value = event.currentTarget.open;
							if (value === open) return;
							folders.value = new Map(folders.value).set(key, value);
							emit("folder", {
								path: full,
								open: value
							});
						}
					}, [h("summary", node.title), open ? h("ul", rows(node.children, full)) : null]));
				}
				if (node.kind !== "story") return h("li");
				const matches = snapshot.value.catalog.stories.filter((story) => story.id === node.storyId);
				const story = matches.length === 1 ? matches[0] : void 0;
				const active = snapshot.value.selection;
				return h("li", { key: node.storyId }, [h(HstButton, {
					"color": "flat",
					"type": "button",
					"data-test-id": "story-list-item",
					"aria-label": story?.title ?? node.title,
					"aria-current": active?.storyId === node.storyId ? "true" : void 0,
					"disabled": !story,
					"onClick": () => select({ storyId: node.storyId })
				}, { default: () => [node.title, story && !story.docsOnly ? h("span", { class: "histoire-story-variant-count" }, ` ${story.variants.length}`) : null] }), props.showVariants && story && !story.docsOnly ? h("ul", story.variants.map((variant) => h("li", { key: variant.id }, h(HstButton, {
					"color": "flat",
					"type": "button",
					"aria-label": `${story.title} / ${variant.title}`,
					"aria-current": active?.storyId === story.id && active.variantId === variant.id ? "true" : void 0,
					"onClick": () => select({
						storyId: story.id,
						variantId: variant.id
					})
				}, { default: () => variant.title })))) : null]);
			});
		}
		return () => h("nav", {
			"class": "histoire-tree",
			"aria-label": "Histoire stories"
		}, [snapshot.value.status === "failed" || snapshot.value.source && !snapshot.value.capabilities.catalog.available ? h("p", { role: "alert" }, "Catalog unavailable") : null, h("ul", rows(snapshot.value.catalog.tree))]);
	}
});
/** Shared catalog navigation; standalone adapter may add its header through slot. */
var ExplorerNavigation = defineComponent({
	name: "HistoireExplorerNavigation",
	props: { showSearch: {
		type: Boolean,
		default: true
	} },
	emits: ["select", "error"],
	setup(props, { emit }) {
		return () => h("aside", { class: "histoire-explorer-navigation" }, [props.showSearch ? h(HistoireSearch, {
			onSelect: (value) => emit("select", value),
			onError: (error) => emit("error", error)
		}) : null, h(HistoireStoryTree, {
			onSelect: (value) => emit("select", value),
			onError: (error) => emit("error", error)
		})]);
	}
});
/** Panel owns operation cancellation and observer only; provider never owns caller's session. */
function createHistoireTestsController(session, publish) {
	let state = {
		status: "idle",
		collection: null,
		summary: null,
		error: null
	};
	let active = true;
	let generation = 0;
	let abort;
	/** Capture exact selection/source/document without parsing concatenated IDs. */
	function identity() {
		const value = session.getSnapshot();
		return JSON.stringify([
			value.status,
			value.stale,
			value.source?.sourceId,
			value.source?.epoch,
			value.source?.revision,
			value.selection,
			value.runtime.status,
			value.runtime.runtimeId
		]);
	}
	let owner = identity();
	/** Publish only current operation; late cancelled completions stay observed. */
	function update(patch) {
		state = {
			...state,
			...patch
		};
		if (active) publish(state);
	}
	/** Cancel publication immediately; engine retains actual teardown ownership. */
	function cancel() {
		generation++;
		const previous = abort;
		abort = void 0;
		update({
			status: "cancelled",
			summary: null
		});
		previous?.abort(new HistoireSdkError("CANCELLED", "Test panel cancelled"));
	}
	const unsubscribe = session.subscribe(() => {
		const current = identity();
		if (owner === current) return;
		owner = current;
		cancel();
		update({
			status: "idle",
			collection: null,
			summary: null,
			error: null,
			target: null,
			source: null
		});
	});
	/** One explicit panel operation; no automatic preview-to-server retry. */
	async function perform(mode) {
		if (!active) throw new HistoireSdkError("DISPOSED", "Tests panel closed");
		if (abort) throw new HistoireSdkError("RUNTIME_IN_USE", "Tests panel already running");
		const current = ++generation;
		abort = new AbortController();
		const snapshot = session.getSnapshot();
		update({
			status: mode ? "running" : "collecting",
			error: null,
			summary: null,
			target: snapshot.selection,
			source: snapshot.source
		});
		try {
			const result = mode ? await session.tests.run({
				mode,
				signal: abort.signal
			}) : await session.tests.collect();
			if (active && current === generation) update(mode ? {
				summary: result,
				status: "completed"
			} : {
				collection: result,
				status: "idle"
			});
			return result;
		} catch (error) {
			if (active && current === generation) update({
				error,
				status: error.code === "CANCELLED" ? "cancelled" : "failed"
			});
			throw error;
		} finally {
			if (current === generation) abort = void 0;
		}
	}
	return {
		/** Explicit collection requires ready preview. */
		collect: () => perform(),
		/** Explicit engine selected by caller. */
		run: (mode) => perform(mode),
		cancel,
		/** Stops only panel observations and operations. */
		close() {
			if (!active) return;
			cancel();
			active = false;
			unsubscribe();
		}
	};
}
/** Local Vue injection remains scoped to exact explicitly provided session. */
var key = Symbol("Histoire standalone tests");
/** Caller explicitly owns model lifecycle; creating model executes no story/tests. */
function createHistoireTestsModel(session) {
	const state = shallowRef({
		status: "idle",
		collection: null,
		summary: null,
		error: null
	});
	return {
		session,
		state,
		controller: createHistoireTestsController(session, (value) => state.value = value)
	};
}
/** First-party standalone shares one controller between badge and independent panel. */
function provideHistoireTestsModel(model) {
	provide(key, model);
}
/** Native public components default to their own explicitly operated controller. */
function useProvidedHistoireTestsModel(session) {
	const model = inject(key, void 0);
	return model?.session === session ? model : void 0;
}
/** Kinds whose views receive the selected variant's inspector context by default. */
var FRAME_SCOPED = ["inspector.tab", "inspector.section"];
/**
* Renders the available contributions of one surface kind from the provider's extension host,
* in registry order. Without `context`, inspector kinds use the selected variant's context and
* every other kind the provider's root context. Renders nothing without a host, without a
* context (no selected variant for inspector kinds) or for contributions unavailable there.
*/
var HistoireExtensionOutlet = defineComponent({
	name: "HistoireExtensionOutlet",
	props: {
		/** Contribution kind placed here. */
		kind: {
			type: String,
			required: true
		},
		/** Surface context; decides availability and is pushed to every view. */
		context: {
			type: Object,
			default: void 0
		},
		/** Narrows the placement, e.g. inspector sections of one tab and position. */
		filter: {
			type: Function,
			default: void 0
		}
	},
	setup(props) {
		const { extensions } = useHistoireContext();
		const keyOf = createContributionKeys();
		return () => {
			const context = props.context ?? (FRAME_SCOPED.includes(props.kind) ? extensions.frame : extensions.context);
			if (!context) return null;
			const available = extensions.available(props.kind, context);
			return (props.filter ? available.filter(props.filter) : available).map((contribution) => h(HistoireExtensionView, {
				key: keyOf(contribution),
				contribution,
				context
			}));
		};
	}
});
/** Icon and accessible label for each displayed state. */
var STATES = {
	passed: {
		icon: "checkmark-filled",
		label: "Passed"
	},
	failed: {
		icon: "error-filled",
		label: "Failed"
	},
	skipped: {
		icon: "skip-forward",
		label: "Skipped",
		disc: true
	},
	idle: {
		icon: "circle-dash",
		label: "Not run"
	},
	running: { label: "Running" }
};
/** Results take precedence; definitions fall back to skipped, running or not run. */
function projectTestRows(summary, definitions, busy) {
	if (summary?.tests.length) return summary.tests.map((test) => ({
		key: test.id,
		test,
		state: test.state
	}));
	return definitions.map((test) => ({
		key: test.id,
		test,
		state: test.mode === "skip" || test.mode === "todo" ? "skipped" : busy ? "running" : "idle"
	}));
}
/** Non-zero result counts, e.g. `2 passed · 1 failed`, each tinted by its state. */
function renderTestCounts(summary) {
	const parts = [
		["passed", summary.passed],
		["failed", summary.failed],
		["skipped", summary.skipped]
	].filter(([, count]) => count > 0);
	if (!parts.length) return "No tests run";
	return parts.flatMap(([state, count], index) => {
		const label = h("span", {
			"key": state,
			"data-state": state
		}, `${count} ${state}`);
		return index ? [" · ", label] : [label];
	});
}
/**
* Status glyph exposed as an image with its state name; running uses the standard loader.
* Carbon has no filled skip glyph, so `disc` states draw the outline glyph inside a filled
* disc sized like Carbon's `*-filled` circles (14px within the 16px slot).
*/
function renderTestStateIcon(state) {
	const { icon, label, disc } = STATES[state];
	const glyph = !icon ? h(HstPulsatingDisc, { size: 14 }) : disc ? h("span", { class: "histoire-test-state-disc" }, h(BuiltinIcon, {
		"icon": icon,
		"size": 10,
		"aria-hidden": "true"
	})) : h(BuiltinIcon, {
		"icon": icon,
		"size": 16,
		"aria-hidden": "true"
	});
	return h("span", {
		"class": "histoire-test-state",
		"data-state": state,
		"role": "img",
		"aria-label": label,
		"title": label
	}, glyph);
}
/**
* Splits suite path from test's own name. Server results repeat the
* suite-qualified name in `name`, so `fullName` is the only reliable source.
*/
function splitSuite(fullName) {
	const parts = fullName.split(" > ");
	return {
		suite: parts.slice(0, -1),
		name: parts.at(-1) ?? fullName
	};
}
/** Diff lines tinted by their `+`/`-` marker; text content stays identical. */
function renderDiff(diff) {
	const lines = diff.split("\n");
	return h("pre", {
		"class": "histoire-test-error-diff",
		"aria-label": "Assertion difference"
	}, lines.flatMap((line, index) => [h("span", { "data-diff": line.startsWith("+") ? "added" : line.startsWith("-") ? "removed" : void 0 }, line), index < lines.length - 1 ? "\n" : null]));
}
/** Serialized assertion details remain text; source excerpts in stacks are never executed. */
function renderTestError(error, index) {
	if (typeof error === "string") return h("div", {
		key: index,
		class: "histoire-test-error"
	}, h("p", { class: "histoire-test-error-message" }, error));
	return h("div", {
		key: index,
		class: "histoire-test-error"
	}, [
		h("p", { class: "histoire-test-error-message" }, error.name && !error.message.startsWith(error.name) ? `${error.name}: ${error.message}` : error.message),
		error.diff ? renderDiff(error.diff) : null,
		error.stack ? h("details", { class: "histoire-test-error-stack" }, [h("summary", "Stack trace"), h("pre", { "aria-label": "Error stack and source excerpt" }, error.stack)]) : null
	]);
}
/** One test line with status, muted suite path and inline failure details. */
function renderTestRow(row) {
	const { test, state } = row;
	const { suite, name } = splitSuite(test.fullName || test.name);
	const errors = "errors" in test ? test.errors : [];
	return h("div", {
		"class": "histoire-test-row",
		"data-state": state
	}, [h("div", { class: "histoire-test-row-main" }, [renderTestStateIcon(state), h("span", { class: "histoire-test-name" }, [suite.length ? h("span", { class: "histoire-test-suite" }, `${suite.join(" › ")} › `) : null, name])]), errors.length ? h("div", { class: "histoire-test-errors" }, errors.map(renderTestError)) : null]);
}
/**
* Split result bar with one segment per non-empty state, sized by its count;
* indeterminate while running. Empty states render nothing so the bar shows no stray gaps.
*/
function renderTestProgress(summary, busy) {
	if (busy) return h("div", {
		"class": "histoire-tests-progress",
		"data-running": "",
		"aria-hidden": "true"
	}, h("span"));
	if (!summary?.total) return null;
	const segments = [
		["passed", summary.passed],
		["failed", summary.failed],
		["skipped", summary.skipped]
	].filter(([, count]) => count > 0);
	return h("div", {
		"class": "histoire-tests-progress",
		"aria-hidden": "true"
	}, segments.map(([state, count]) => h("span", {
		"key": state,
		"data-state": state,
		"style": { flexGrow: count }
	})));
}
/** Split Run command with secondary actions menu and local cancellation. */
var HistoireTestsRunActions = defineComponent({
	name: "HistoireTestsRunActions",
	props: {
		/** Any execution, local or host-owned, blocks new commands. */
		busy: {
			type: Boolean,
			required: true
		},
		/** Only a local operation can be cancelled from this panel. */
		cancellable: {
			type: Boolean,
			required: true
		},
		/** Ready runtime with in-canvas test capability. */
		canvasAvailable: {
			type: Boolean,
			required: true
		},
		/** Dev source with server test capability and selected variant. */
		serverAvailable: {
			type: Boolean,
			required: true
		}
	},
	emits: {
		/** Omitted mode refreshes definitions without running assertions. */
		perform: (_mode) => true,
		cancel: () => true
	},
	setup(props, { emit }) {
		const trigger = shallowRef(null);
		const menu = shallowRef(null);
		const open = shallowRef(false);
		let active = true;
		let focusVersion = 0;
		let openLast = false;
		useHistoireResource(() => {
			active = false;
			focusVersion++;
		});
		/** Enabled menu items in DOM order. */
		function items() {
			return Array.from(menu.value?.querySelectorAll("[role=\"menuitem\"]:not(:disabled)") ?? []);
		}
		/** Focuses menu's requested edge only after provider-local dropdown mounts. */
		async function focusItems(last = openLast) {
			const version = ++focusVersion;
			await nextTick();
			if (!active || !open.value || version !== focusVersion) return;
			const list = items();
			list[last ? list.length - 1 : 0]?.focus();
		}
		/** Closes menu; explicit keyboard dismissal returns focus to its trigger. */
		function close(restore = false) {
			const wasOpen = open.value;
			open.value = false;
			focusVersion++;
			if (restore && wasOpen && trigger.value?.isConnected) trigger.value.focus();
		}
		/** Opens menu and chooses first or last available command for arrow keys. */
		function show(last = false) {
			openLast = last;
			open.value = true;
			focusItems(last);
		}
		/** Starts selected command after dismissing menu that contained it. */
		function select(mode) {
			close();
			emit("perform", mode);
		}
		/** Implements expected menu traversal without leaking keys to host shortcuts. */
		function onMenuKeydown(event) {
			if (event.key === "Tab") {
				event.preventDefault();
				event.stopPropagation();
				close();
				restoreControlsFocus(trigger.value, {
					restoreFocus: true,
					focusDirection: event.shiftKey ? "previous" : "next"
				});
				return;
			}
			const list = items();
			const index = list.indexOf(menu.value?.ownerDocument.activeElement);
			const next = event.key === "ArrowDown" ? (index + 1) % list.length : event.key === "ArrowUp" ? (index - 1 + list.length) % list.length : event.key === "Home" ? 0 : event.key === "End" ? list.length - 1 : void 0;
			if (next === void 0 || !list.length) return;
			event.preventDefault();
			event.stopPropagation();
			list[next]?.focus();
		}
		/** Arrow keys on trigger open menu at matching edge. */
		function onTriggerKeydown(event) {
			if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
			event.preventDefault();
			event.stopPropagation();
			show(event.key === "ArrowUp");
		}
		return () => h("div", { class: "histoire-tests-actions" }, [h("div", {
			"class": "histoire-tests-run-group",
			"role": "group",
			"aria-label": "Test actions"
		}, [h(HstButton, {
			"color": "flat",
			"type": "button",
			"class": "histoire-tests-run",
			"aria-label": "Run tests",
			"disabled": props.busy || !props.canvasAvailable,
			"onClick": () => emit("perform", "preview")
		}, { default: () => [h(BuiltinIcon, {
			"icon": "play-filled-alt",
			"size": 14,
			"aria-hidden": "true"
		}), "Run"] }), h(HistoireDropdown, {
			class: "histoire-tests-run-dropdown",
			placement: "bottom-end",
			distance: 6,
			triggers: [],
			shown: open.value,
			noAutoFocus: true,
			autoBoundaryMaxSize: true,
			onApplyShow: () => {
				focusItems();
			},
			onHide: () => close()
		}, {
			default: () => h(HstButton, {
				"color": "flat",
				"ref": (value) => {
					trigger.value = getControlElement(value);
				},
				"type": "button",
				"class": "histoire-tests-run-trigger",
				"iconOnly": true,
				"aria-label": "More test actions",
				"aria-haspopup": "menu",
				"aria-expanded": open.value,
				"disabled": props.busy,
				"onClick": () => open.value ? close(true) : show(),
				"onKeydown": onTriggerKeydown
			}, { default: () => h(BuiltinIcon, {
				"icon": "chevron-down",
				"size": 14,
				"aria-hidden": "true"
			}) }),
			popper: () => h("div", {
				"ref": menu,
				"class": "histoire-tests-run-menu histoire-control-popover",
				"role": "menu",
				"aria-label": "Test actions",
				"onKeydown": onMenuKeydown
			}, [h(HstButton, {
				color: "flat",
				type: "button",
				role: "menuitem",
				tabindex: -1,
				disabled: props.busy || !props.serverAvailable,
				onClick: () => select("server")
			}, { default: () => "Run on server" }), h(HstButton, {
				color: "flat",
				type: "button",
				role: "menuitem",
				tabindex: -1,
				disabled: props.busy || !props.canvasAvailable,
				onClick: () => select()
			}, { default: () => "Force refresh" })])
		})]), props.cancellable ? h(HstButton, {
			color: "flat",
			type: "button",
			class: "histoire-tests-cancel",
			onClick: () => emit("cancel")
		}, { default: () => [h(BuiltinIcon, {
			"icon": "stop-filled-alt",
			"size": 14,
			"aria-hidden": "true"
		}), "Cancel"] }) : null]);
	}
});
/** Status line shown when neither results nor definitions exist. */
var STATUS_LABELS = {
	idle: "Not run",
	collecting: "Collecting…",
	running: "Running…",
	cancelled: "Cancelled",
	completed: "Not run",
	failed: "Failed"
};
/** Independent native tests panel; mounting executes no story or test module. */
var HistoireTests = defineComponent({
	name: "HistoireTests",
	props: {
		/** Host utilities for documented component parts; package markers remain intact. */
		classes: partClassesProp(),
		/** Host may display an attributable cached result without replaying its run. */
		summary: {
			type: Object,
			default: void 0
		},
		/** Host may display collected definitions without replaying collection in preview. */
		collection: {
			type: Object,
			default: void 0
		},
		/** Exact externally owned target execution blocks duplicate local actions. */
		running: {
			type: Boolean,
			default: false
		}
	},
	emits: ["completed", "error"],
	slots: Object,
	setup(props, { emit, expose, slots }) {
		const { session } = useHistoireContext();
		const snapshot = useHistoireSnapshot();
		const provided = useProvidedHistoireTestsModel(session);
		const { state, controller } = provided ?? createHistoireTestsModel(session);
		useHistoireResource(() => {
			if (!provided) controller.close();
		});
		expose(controller);
		const busyVisible = useLoadingDelay(() => props.running || ["running", "collecting"].includes(state.value.status));
		let operated = false;
		let cachedSummaryAtRun = props.summary;
		let cachedCollectionAtRun = props.collection;
		watch(() => state.value.status, (status) => {
			if (status !== "running" && status !== "collecting") {
				if (status === "idle" && !state.value.collection && !state.value.summary) operated = false;
				return;
			}
			operated = true;
			cachedSummaryAtRun = props.summary;
			cachedCollectionAtRun = props.collection;
		}, { flush: "sync" });
		/** UI always observes errors; failed assertions still emit completed summary. */
		function perform(mode) {
			(mode ? controller.run(mode) : controller.collect()).then((result) => {
				if (mode && state.value.summary === result) emit("completed", result);
			}).catch((error) => {
				if (state.value.error === error) emit("error", error);
			});
		}
		return () => {
			const localBusy = ["running", "collecting"].includes(state.value.status);
			const busy = props.running || localBusy;
			const preview = snapshot.value.runtime.status === "ready" && snapshot.value.capabilities.previewTests.available;
			const server = snapshot.value.source?.mode === "dev" && snapshot.value.capabilities.serverTests.available && !!snapshot.value.selection?.variantId;
			const summary = localBusy || operated && state.value.status === "completed" && props.summary === cachedSummaryAtRun ? state.value.summary : props.summary ?? state.value.summary;
			const collection = operated && state.value.collection && props.collection === cachedCollectionAtRun ? state.value.collection : props.collection ?? state.value.collection;
			const definitions = collection?.definitions ?? [];
			const rows = projectTestRows(summary, definitions, busy);
			const cacheChanged = props.summary && props.summary !== cachedSummaryAtRun || props.collection && props.collection !== cachedCollectionAtRun;
			const error = !localBusy && (cacheChanged || !operated && (props.summary || props.collection)) ? null : state.value.error;
			const status = busy ? !busyVisible.value ? "" : state.value.status === "collecting" ? "Collecting…" : "Running…" : summary ? renderTestCounts(summary) : collection ? `${definitions.length} ${definitions.length === 1 ? "test" : "tests"}` : STATUS_LABELS[state.value.status];
			return h("section", {
				"class": mergePartClass("histoire-tests", props.classes?.root),
				"aria-label": "Histoire tests",
				"aria-busy": busy || void 0
			}, [
				h("header", { class: "histoire-tests-header" }, [h(HistoireTestsRunActions, {
					busy,
					cancellable: localBusy,
					canvasAvailable: preview,
					serverAvailable: server,
					onPerform: perform,
					onCancel: controller.cancel
				}), h("output", {
					"class": "histoire-tests-status",
					"aria-live": "polite"
				}, status)]),
				busy && !busyVisible.value ? null : renderTestProgress(summary, busy),
				error ? h("p", {
					class: "histoire-tests-alert",
					role: "alert"
				}, error.message ?? String(error)) : null,
				rows.length ? h(HistoireVirtualList, {
					class: "histoire-tests-list",
					items: rows,
					minItemSize: 36,
					listTag: "ul",
					itemTag: "li"
				}, { default: ({ index }) => renderTestRow(rows[index]) }) : busy ? busyVisible.value ? h(LoadingDelayBoundary, null, () => renderPartState(slots.loading?.({ collecting: state.value.status === "collecting" }), props.classes?.state)) : null : renderPartState(slots.empty?.({ collected: !!collection }) ?? h("p", { class: "histoire-tests-empty" }, collection ? "No tests" : "Tests not collected"), props.classes?.state)
			]);
		};
	}
});
/** Native bodies by shared legacy value. */
var BODIES = {
	"": HistoireControls,
	"docs": HistoireDocs,
	"events": HistoireEvents,
	"tests": HistoireTests
};
/** Built-in explorer panels in shared descriptor order; plugin tabs follow them. */
var NATIVE_BUILTIN_PANELS = BUILTIN_INSPECTOR_TABS.map((descriptor) => ({
	descriptor,
	key: descriptor.value || "controls",
	label: descriptor.value ? descriptor.label : "Controls",
	component: BODIES[descriptor.value]
}));
/**
* Native panel key of a navigation id: `builtin:` ids map to built-in keys, plugin ids stay.
* @param id Qualified tab id.
*/
function getNativePanelKey(id) {
	return NATIVE_BUILTIN_PANELS.find((panel) => panel.descriptor.id === id)?.key ?? id;
}
/**
* Resolves the requested panel. A plugin id waits while plugins set up, so deep links survive
* startup; afterwards a missing tab falls back to Controls.
* @param requested Requested native key or plugin id.
* @param tabs Plugin tabs available now.
* @param extensions Provider plugin state.
*/
function resolvePanel(requested, tabs, extensions) {
	const builtin = NATIVE_BUILTIN_PANELS.find((panel) => panel.key === requested);
	if (builtin) return {
		type: "builtin",
		panel: builtin
	};
	const tab = tabs.find((entry) => entry.id === requested);
	if (tab) return {
		type: "plugin",
		tab
	};
	if (extensions.host && !extensions.ready && requested.includes(":")) return { type: "pending" };
	return {
		type: "builtin",
		panel: NATIVE_BUILTIN_PANELS[0]
	};
}
/**
* Plugin badge text; a throwing badge is hidden for good and reported once.
* @param tab Plugin tab.
* @param context Inspector context.
* @param extensions Provider plugin state.
* @param failed Tabs whose badge already failed.
*/
function readPluginBadge(tab, context, extensions, failed) {
	if (!tab.badge || failed.has(tab)) return void 0;
	try {
		return tab.badge(context);
	} catch (error) {
		failed.add(tab);
		extensions.host?.reportViewError(tab.id, error, "report");
		return;
	}
}
/**
* Shared independent panels; standalone controls active tab through routing adapter.
* Built-in tabs come from the descriptors the standalone inspector uses; plugin tabs and
* sections from the provider's extension host follow them.
*/
var ExplorerPanels = defineComponent({
	name: "HistoireExplorerPanels",
	props: {
		activePanel: {
			type: String,
			default: void 0
		},
		docsAnchor: {
			type: String,
			default: ""
		},
		sourceMode: {
			type: String,
			default: "raw"
		}
	},
	emits: ["panel", "error"],
	setup(props, { emit }) {
		const snapshot = useHistoireSnapshot();
		const context = useHistoireContext();
		const { extensions } = context;
		const tests = useProvidedHistoireTestsModel(context.session);
		const selected = shallowRef("controls");
		const failedBadges = /* @__PURE__ */ new WeakSet();
		const keyOf = createContributionKeys();
		watch(() => context.panels.docs.value, (intent) => {
			if (intent) selected.value = "docs";
		}, {
			immediate: true,
			flush: "sync"
		});
		watch(() => context.panels.tab.value, (intent) => {
			if (intent) select(getNativePanelKey(intent.id));
		}, { flush: "sync" });
		/** External route owns requested tab; embedded explorer keeps local memory only. */
		function select(value) {
			selected.value = value;
			context.panels.clear();
			emit("panel", value);
		}
		/** Inspector sections of one tab and position, or the footer. */
		function sections(tab, position) {
			return h(HistoireExtensionOutlet, {
				kind: "inspector.section",
				filter: (section) => {
					const value = section;
					return value.tab === tab && (position === void 0 || value.position === position);
				}
			});
		}
		/** One tab button. */
		function tabButton(key, active, label) {
			return h(HstButton, {
				"color": "flat",
				"type": "button",
				"role": "tab",
				"aria-selected": active,
				"onClick": () => select(key)
			}, { default: () => label });
		}
		return () => {
			const frame = extensions.frame;
			const pluginTabs = extensions.available("inspector.tab", frame);
			const requested = props.activePanel ?? selected.value;
			const active = resolvePanel(requested, pluginTabs, extensions);
			const activeKey = active.type === "builtin" ? active.panel.key : active.type === "plugin" ? active.tab.id : requested;
			const activeId = active.type === "builtin" ? active.panel.descriptor.id : activeKey;
			const story = snapshot.value.catalog.stories.find((story) => story.id === snapshot.value.selection?.storyId);
			const body = active.type === "builtin" ? h(active.panel.component, {
				anchor: props.docsAnchor,
				onError: (error) => emit("error", error)
			}) : active.type === "plugin" && frame ? h(HistoireExtensionView, {
				key: keyOf(active.tab),
				contribution: active.tab,
				context: frame
			}) : h("div", {
				"aria-busy": "true",
				"aria-label": "Loading panel"
			}, h(HstPulsatingDisc, { size: 16 }));
			return h("aside", {
				"class": "histoire-explorer-panels",
				"aria-label": "Histoire panels"
			}, [
				h("div", {
					class: "histoire-explorer-tabs",
					role: "tablist"
				}, [...NATIVE_BUILTIN_PANELS.map((panel) => tabButton(panel.key, activeKey === panel.key, [panel.label, panel.key === "tests" && tests?.state.value.collection ? h("span", { "aria-label": "Collected tests" }, ` ${tests.state.value.collection.definitions.length}`) : null])), ...pluginTabs.map((tab) => {
					const badge = frame && readPluginBadge(tab, frame, extensions, failedBadges);
					return tabButton(tab.id, activeKey === tab.id, [tab.label, badge != null && badge !== "" ? h("span", null, ` ${badge}`) : null]);
				})]),
				h("div", { class: "histoire-explorer-panel" }, [
					sections(activeId, "before"),
					body,
					sections(activeId, "after")
				]),
				sections("footer"),
				story?.content.rawSource ? h(HistoireSource, {
					mode: props.sourceMode === "dynamic" ? "dynamic" : "raw",
					onError: (error) => emit("error", error)
				}) : null
			]);
		};
	}
});
/** Attribute naming the native focus area (`canvas`, `frame`) an element belongs to. */
var HISTOIRE_SHORTCUT_SCOPE_ATTRIBUTE = "data-histoire-shortcut-scope";
/**
* Shortcut scopes native hosts route keys to: `canvas` is the explorer canvas
* (`ExplorerPreview`), `frame` its single-variant frame. `comment` has no native surface:
* shortcuts in it are disabled with a diagnostic at registration.
*/
var NATIVE_SHORTCUT_SCOPES = Object.freeze([
	"global",
	"canvas",
	"frame"
]);
/**
* Scopes containing `target`, innermost first (frame, canvas, then global), like the standalone
* workbench. Focus areas outside `root` (a host page wrapping the provider) do not count.
* @param target Key event target.
* @param root Provider root.
*/
function eventScopes(target, root) {
	const scopes = [];
	for (const scope of ["frame", "canvas"]) {
		const area = target.closest(`[${HISTOIRE_SHORTCUT_SCOPE_ATTRIBUTE}="${scope}"]`);
		if (area && root.contains(area)) scopes.push(scope);
	}
	scopes.push("global");
	return scopes;
}
/**
* Binds plugin `shortcut` contributions to one provider root. Bindings are checked when they are
* committed (shared plugin-kit rules: built-ins win, earlier bindings win, scopes without a native
* surface are rejected), each rejection recorded once as a diagnostic; commands stay available.
* Events from nested providers, text inputs or already handled keys are ignored.
* @param root Provider root element.
* @param extensions Provider plugin state; only a provider owning its host binds keys.
* @param reportError Receives command failures.
* @returns Removes the listener and stops observing the host.
*/
function bindPluginShortcuts(root, extensions, reportError) {
	let bindings;
	const stopHost = watch(() => extensions.owned ? extensions.host : void 0, (host, _previous, onCleanup) => {
		if (!host) return;
		bindings = createPluginShortcutBindings(host, NATIVE_SHORTCUT_SCOPES);
		const current = bindings;
		onCleanup(() => {
			current.dispose();
			if (bindings === current) bindings = void 0;
		});
	}, {
		immediate: true,
		flush: "sync"
	});
	/** Runs the command of the first matching available shortcut, innermost scope first. */
	function keydown(event) {
		const context = extensions.context;
		const target = event.target;
		if (!bindings || !context || !target?.closest || event.defaultPrevented || event.repeat || isEditableTarget(target)) return;
		if (target.closest(".histoire-provider") !== root) return;
		const shortcuts = extensions.available("shortcut", context);
		const commands = extensions.available("command", context);
		const shortcut = bindings.match(event, eventScopes(target, root), (candidate) => shortcuts.includes(candidate) && commands.some((command) => command.id === candidate.command));
		if (!shortcut) return;
		event.preventDefault();
		event.stopPropagation();
		extensions.run(shortcut.command, context).catch(reportError);
	}
	root.addEventListener("keydown", keydown);
	return () => {
		root.removeEventListener("keydown", keydown);
		stopHost();
	};
}
/** Explorer primary runtime returns only after owned runtime teardown finishes. */
var ExplorerPreview = defineComponent({
	name: "HistoireExplorerPreview",
	props: {
		active: {
			type: Boolean,
			default: true
		},
		docsAnchor: {
			type: String,
			default: ""
		}
	},
	emits: ["ready", "error"],
	setup(props, { emit, slots }) {
		const { session } = useHistoireContext();
		const snapshot = useHistoireSnapshot();
		const mode = shallowRef("empty");
		const switching = shallowRef(false);
		const primary = shallowRef(null);
		let generation = 0;
		let active = true;
		let closing = Promise.resolve();
		/** Preserve primary slot ownership until old transport actually closes. */
		async function select(value, automatic = false) {
			const token = ++generation;
			if (!switching.value && mode.value === value) return;
			if (!switching.value && props.active) {
				mode.value = value;
				return;
			}
			if (automatic && props.active && primary.value) {
				await waitForHistoireSelection(session);
				if (!active || token !== generation) return;
			}
			const owned = primary.value;
			switching.value = true;
			try {
				if (owned) closing = owned.unmount();
				await closing;
				if (!active || token !== generation) return;
				await nextTick();
				if (!active || token !== generation) return;
				mode.value = value;
				switching.value = false;
			} catch (error) {
				if (active && token === generation) emit("error", error);
			}
		}
		watch([
			() => snapshot.value.selection?.storyId,
			() => props.active,
			() => snapshot.value.catalog.stories.find((story) => story.id === snapshot.value.selection?.storyId)?.docsOnly
		], () => {
			const story = snapshot.value.catalog.stories.find((story) => story.id === snapshot.value.selection?.storyId);
			select(!props.active || !story ? "empty" : story.docsOnly ? "docs" : "preview", true);
		}, { immediate: true });
		/** Catalog variant choice changes canonical target, retaining owned primary transport. */
		function selectVariant(variantId) {
			const storyId = snapshot.value.selection?.storyId;
			if (!active || !storyId) return;
			session.selection.select({
				storyId,
				variantId
			}).catch((error) => {
				if (active) emit("error", error);
			});
		}
		useHistoireResource(() => {
			active = false;
			generation++;
			return primary.value?.unmount() ?? closing;
		});
		return () => {
			const story = snapshot.value.catalog.stories.find((story) => story.id === snapshot.value.selection?.storyId);
			const showingRuntime = mode.value === "preview";
			return h("main", {
				"class": "histoire-explorer-preview",
				"aria-label": "Histoire canvas",
				[HISTOIRE_SHORTCUT_SCOPE_ATTRIBUTE]: "canvas"
			}, [
				mode.value === "docs" ? h(HistoireDocs, {
					key: "docs",
					anchor: props.docsAnchor,
					onError: (error) => emit("error", error)
				}) : mode.value === "empty" ? slots.empty?.() : null,
				showingRuntime && snapshot.value.selection?.variantId && story ? h("div", { class: "histoire-explorer-layout" }, [h(HstSelect, {
					"layout": "inline",
					"aria-label": "Variant",
					"modelValue": snapshot.value.selection.variantId,
					"onUpdate:modelValue": selectVariant,
					"options": story.variants.map((variant) => ({
						value: variant.id,
						label: variant.title
					}))
				})]) : null,
				showingRuntime && !snapshot.value.selection?.variantId && story ? h("div", {
					"role": "group",
					"aria-label": "Choose variant"
				}, story.variants.map((variant) => h(HstButton, {
					"color": "flat",
					"type": "button",
					"data-test-id": "story-variant-list-item",
					"onClick": () => void session.selection.select({
						storyId: story.id,
						variantId: variant.id
					}).catch((error) => emit("error", error))
				}, { default: () => variant.title }))) : null,
				props.active && !switching.value ? h(HistoirePreview, {
					"key": "runtime",
					"ref": primary,
					[HISTOIRE_SHORTCUT_SCOPE_ATTRIBUTE]: showingRuntime && snapshot.value.selection?.variantId ? "frame" : void 0,
					"style": showingRuntime ? void 0 : {
						position: "absolute",
						inset: "0",
						visibility: "hidden",
						pointerEvents: "none"
					},
					"aria-hidden": !showingRuntime,
					"onReady": () => emit("ready"),
					"onError": (error) => emit("error", error)
				}) : null
			]);
		};
	}
});
/** Reusable composition consumes explicit provider; host owns URL/title and session. */
var HistoireExplorer = defineComponent({
	name: "HistoireExplorer",
	props: {
		showNavigation: {
			type: Boolean,
			default: true
		},
		showSearch: {
			type: Boolean,
			default: true
		},
		showToolbar: {
			type: Boolean,
			default: true
		},
		showPanels: {
			type: Boolean,
			default: true
		}
	},
	emits: ["ready", "error"],
	setup(props, { slots, emit }) {
		const { session } = useHistoireContext();
		const snapshot = useHistoireSnapshot();
		/** Parts retain own scoped errors; explorer adds one composition observation. */
		function error(value) {
			emit("error", value);
		}
		return () => {
			const context = {
				session,
				snapshot: snapshot.value
			};
			return h("div", { class: "histoire-explorer" }, [props.showNavigation ? slots.navigation?.(context) ?? h(ExplorerNavigation, {
				showSearch: props.showSearch,
				onError: error
			}) : null, h("div", { class: "histoire-explorer-main" }, [
				!props.showNavigation && props.showSearch ? h(HistoireSearch, { onError: error }) : null,
				props.showToolbar ? slots.toolbar?.(context) ?? h(HistoireToolbar, { onError: error }) : null,
				h("div", { class: "histoire-explorer-workspace" }, [slots.preview?.(context) ?? h(ExplorerPreview, {
					onReady: () => emit("ready"),
					onError: error
				}), props.showPanels ? slots.panels?.(context) ?? h(ExplorerPanels, { onError: error }) : null])
			])]);
		};
	}
});
/** Injection key of the inherited extension host (nested selected-frame providers reuse it). */
var histoireExtensionsKey = Symbol("HistoireExtensions");
/**
* Hands a caller-owned host to descendant providers without an `extensions` prop. First-party
* workbenches that create their host below their root provider call this.
* @param host Host, or a getter of the current host.
*/
function provideHistoireExtensions(host) {
	const read = typeof host === "function" ? host : () => host;
	provide(histoireExtensionsKey, { get host() {
		return read();
	} });
}
/**
* Builds a native navigation: stories through the session, inspector tabs through this
* provider's explorer panels; panes, settings and canvas views do not exist in native hosts
* and are ignored, so plugins never change host-owned URLs.
*/
function createNativeNavigation(session, panels) {
	return Object.freeze({
		...createSessionNavigation(session),
		openInspectorTab: (id) => panels.requestTab(id)
	});
}
/**
* Plugin wiring of one provider. Surface contexts are rebuilt per session generation (session
* replacement closes the old one; its views unmount with the provider content); the host is
* caller-owned and only observed, never disposed.
* @param options Host sources, session and panel navigation.
*/
function createProviderExtensions(options) {
	const host = computed(() => options.own() ?? options.inherited?.host);
	const revision = shallowRef(0);
	const ready = shallowRef(false);
	const generation = shallowRef(0);
	const selection = shallowRef(options.session().getSnapshot().selection);
	let session;
	/** Creates the surface context of the current session, with frames when the session has them. */
	function open() {
		const current = options.session();
		const plugins = current.plugins;
		const created = createSessionContext({
			session: current,
			navigation: createNativeNavigation(current, options.panels),
			frames: plugins ? createSessionFrameService(plugins) : void 0
		});
		created.context.subscribe(() => revision.value++);
		return created;
	}
	const stopHost = watch(host, (value, _previous, onCleanup) => {
		ready.value = false;
		revision.value++;
		generation.value++;
		if (!value) return;
		let active = true;
		const stop = value.subscribe(() => revision.value++);
		value.ready.then(() => {
			if (active) ready.value = true;
		});
		onCleanup(() => {
			active = false;
			stop();
		});
	}, {
		immediate: true,
		flush: "sync"
	});
	/** Surface context, created on first use so providers without plugins subscribe nothing. */
	function root() {
		if (!host.value) return void 0;
		return session ??= open();
	}
	const targetKey = computed(() => selection.value?.variantId ? getHistoireTargetKey(selection.value) : "");
	const frame = computed(() => {
		generation.value;
		const context = root()?.context;
		const target = selection.value;
		if (!context || !targetKey.value || !target?.variantId) return void 0;
		const current = options.session();
		const frameTarget = Object.freeze({
			storyId: target.storyId,
			variantId: target.variantId
		});
		return Object.freeze({
			...context,
			selection: context.selection,
			frame: Object.freeze({
				key: targetKey.value,
				target: frameTarget
			}),
			runtime: Object.freeze({
				getSnapshot: () => current.getSnapshot(),
				subscribe: (listener) => current.subscribe(listener)
			})
		});
	});
	return {
		state: {
			get host() {
				return host.value;
			},
			get owned() {
				return !!options.own();
			},
			get ready() {
				return ready.value;
			},
			get context() {
				generation.value;
				return root()?.context;
			},
			get frame() {
				return frame.value;
			},
			available(kind, context) {
				revision.value;
				const value = host.value;
				return value && context ? value.available(kind, context) : [];
			},
			run(contributionId, context) {
				const value = host.value;
				if (!value) return Promise.reject(/* @__PURE__ */ new Error("[histoire] no extension host"));
				return value.run(contributionId, context, { signal: root()?.selectionSignal() });
			}
		},
		/** Publishes the provider's latest snapshot selection. */
		synchronize(value) {
			selection.value = value.selection;
		},
		/** Session replacement: retire the old surface context; the host stays. */
		replace() {
			session?.close();
			session = void 0;
			selection.value = options.session().getSnapshot().selection;
			revision.value++;
			generation.value++;
		},
		/** Provider teardown: stop observing; never dispose the caller's host. */
		close() {
			stopHost();
			session?.close();
			session = void 0;
		}
	};
}
//#endregion
export { useExtensionView as A, createSessionContext as B, histoireExtensionsKey as C, provideNativeWorkbenchComponents as D, provideHistoireTestsModel as E, BUILTIN_SHORTCUTS as F, createScope as G, cancelPlainLoadingState as H, findPluginShortcutConflict as I, BUILTIN_INSPECTOR_TABS as K, isEditableTarget as L, useHistoireResource as M, useHistoireSnapshot as N, requestHistoireUiShow as O, useProvidedHistoireTestsModel as P, matchesShortcut as R, histoireContextKey as S, provideHistoireExtensions as T, renderPlainWorkbenchState as U, WORKBENCH_COMPONENTS_KEY as V, createPluginFrames as W, StatePresets as _, HistoireControls as a, createProviderExtensions as b, HistoireEvents as c, HistoireSearch as d, HistoireSource as f, HistoireVirtualList as g, HistoireToolbar as h, HISTOIRE_TOGGLE_UI as i, useHistoireContext as j, requestHistoireUiToggle as k, HistoireExplorer as l, HistoireTests as m, HISTOIRE_SEARCH_FOCUS as n, HistoireControlsOverlayHost as o, HistoireStoryTree as p, HISTOIRE_SHOW_UI as r, HistoireDocs as s, GenericControls as t, HistoirePreview as u, bindPluginShortcuts as v, mergePartClass as w, focusHistoireSearch as x, createHistoireTestsModel as y, shortcutBindingsOverlap as z };
