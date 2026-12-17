const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/tests-view-C874iurL-BQvV3bea.js","assets/vendor-Dus3wX5f.js","assets/rolldown-runtime-D7D4PA-g.js","assets/extensions-D4ZHok30-y7eVFxLk.js","assets/controls-DpdwHd4q-B-vQPCyU.js","assets/preload-helper-C-oUlkXR.js","assets/keys-DWIOS_k-.js","assets/src-BC3l2JoZ-BAfEMnCh.js","assets/internal-BOzwU0KU-DANgfuqx.js","assets/controls-view-Bb8NILms-DHc7zK-j.js","assets/sandbox-urls-CuQBgEaX-Djm6CBVG.js","assets/color-scheme-ObabOKRB-CTddHrox.js","assets/content-view-Bt49IYEM-B-Dm9NHP.js","assets/navigation-view-CUcmiKMz-B3ElFeIF.js","assets/explorer-view-C1uuJQpX-Ck5qqo8y.js","assets/__resolved__virtual__histoire-workbench-plugins-DktT1yf3.js","assets/ids-DwcfmkbI.js","assets/local-mount-CQ14I_16-D9i8sYrn.js"])))=>i.map(i=>d[i]);
import { c as HstPulsatingDisc } from "./controls-DpdwHd4q-B-vQPCyU.js";
import { Al as mapRuntimeViewport, Dl as isHistoirePluginNotice, Fl as resolveEmbedOrigins, Gl as validateHistoireSourceDescriptor, Gn as isAcceptedHistoireSourceDescriptor, Hl as validateBridgePayload, Hn as getAcceptedHistoireSessionDescriptor, Ir as useTimeoutFn, Jl as validateHistoireViewports, Kl as validateHistoireStateSnapshot, Pn as entry_default, Pr as useEventListener, Ql as validatePluginChannelPayload, Rn as createHistoireSessionWithAdapters, Sl as getHistoireTargetKey, Uc as HISTOIRE_ERROR_CODES, Ul as validateBridgeResult, Vn as delegateHistoireStoryLinks, Xl as validateHostChannelPayload, Zl as validateInspectionCapabilities, eu as validateWireValue, fl as createHostChannelRateLimiter, nr as subscribeHistoireMountEvents, pl as createPluginChannelLimiters, qc as HistoireSdkError, ql as validateHistoireTarget } from "./vendor-Dus3wX5f.js";import { RUNTIME_REQUEST, createFailedRunSummary, PREVIEW_SETTINGS_SYNC, COLLECT_TESTS, PREVIEW_SYNC, mergeHistoireTestSummaries, RUN_TEST_CASE, RUN_TESTS } from "./dist-AS4Ta3cT.js";import { readonly, defineComponent, provide, watch, openBlock, effectScope, ref, normalizeStyle, onBeforeUnmount, computed, inject, shallowReactive, createElementBlock, createCommentVNode, unref, shallowRef, createElementVNode as createBaseVNode, onMounted, createVNode, reactive } from "./b-vue--8DWN1iH.js";
import { t as __vitePreload } from "./preload-helper-C-oUlkXR.js";
import { o as createClientId } from "./sandbox-shared-BFBQn1_a-DmP_8bLs.js";
import { N as useHistoireSnapshot, O as requestHistoireUiShow, j as useHistoireContext, k as requestHistoireUiToggle, x as focusHistoireSearch } from "./extensions-D4ZHok30-y7eVFxLk.js";
import { r as useHistoireSession } from "./src-BC3l2JoZ-BAfEMnCh.js";
import { n as isContextMenuShortcut } from "./context-menu-Cw2xQKsM-DgQw5A2B.js";
import { n as getBackgroundContrastColor } from "./background-CUUIkZVL-DbtEB8gi.js";
import { f as useMatrixStore, o as getCanvasTargetGeneration } from "./matrix-BPPIGW-q-9ZrIs1Rh.js";
import { r as usePresetConfigStore } from "./presets-config-CfdpjV2k-iCib2UXI.js";
import { n as registerEmbedSurface, t as mountLocalHistoireSurface } from "./local-mount-CQ14I_16-D9i8sYrn.js";
import { a as createTestWorkerUrl, i as createRuntimeFrameUrl, n as createRuntimeDocumentId, r as createRuntimeDocumentOwner } from "./sandbox-urls-CuQBgEaX-Djm6CBVG.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/canvas-settings-DyNMVmoB.js
/** Registry is independent per mounted canvas, including multiple native hosts. */
function createCanvasFrames(store) {
	const frames = shallowReactive(/* @__PURE__ */ new Map());
	/** Finite additive preview requests stay pinned to current same-origin document. */
	function postToFrame(id, payload) {
		const frame = frames.get(id);
		if (!frame?.iframe?.contentWindow || !frame.documentId) return false;
		const window = frame.iframe.ownerDocument.defaultView;
		if (!window) return false;
		frame.iframe.contentWindow.postMessage({
			...payload,
			__histoire: true,
			documentId: frame.documentId
		}, window.location.origin);
		return true;
	}
	/** Replay the rendered variant's mount lifecycle without reloading its document. */
	function remountFrame(id) {
		const frame = frames.get(id);
		if (!frame || !postToFrame(id, {
			type: "__histoire:story-remount",
			storyId: frame.storyId,
			variantId: frame.variantId
		})) return false;
		frame.remounts = (frame.remounts ?? 0) + 1;
		return true;
	}
	return {
		frames,
		postToFrame,
		remountFrame,
		/** Replacement cleanup cannot remove its successor registration. */
		registerFrame(frame) {
			const record = shallowReactive(frame);
			frames.set(frame.id, record);
			return () => {
				if (frames.get(frame.id) === record) frames.delete(frame.id);
			};
		},
		/** Read current frame including budget placeholders. */
		getFrame(id) {
			return frames.get(id) ?? null;
		},
		/** Convert browser pointer to preview document CSS pixels using actual frame bounds. */
		clientToFrame(id, point) {
			const frame = frames.get(id);
			const rect = frame?.iframe?.getBoundingClientRect();
			if (!frame || !rect?.width || !rect.height) return null;
			return {
				x: (point.x - rect.left) * frame.rect.width / rect.width,
				y: (point.y - rect.top) * frame.rect.height / rect.height
			};
		},
		/** Convert preview CSS pixels to browser coordinates for overlays. */
		frameToClient(id, point) {
			const frame = frames.get(id);
			const rect = frame?.iframe?.getBoundingClientRect();
			if (!frame || !rect) return null;
			return {
				x: rect.left + point.x * rect.width / frame.rect.width,
				y: rect.top + point.y * rect.height / frame.rect.height
			};
		},
		/** Remount every running frame in the same task so their animations start together. */
		remountAll() {
			return [...frames.keys()].filter(remountFrame).length;
		},
		/** Canvas scale exposed for overlay helpers without leaking root DOM. */
		get zoom() {
			return store.effectiveZoom;
		}
	};
}
var canvasKey = Symbol("histoire-canvas");
var framesKey = Symbol("histoire-canvas-frames");
var frameStateKey = Symbol("histoire-canvas-frame-state");
var pointerPanKey = Symbol("histoire-canvas-pointer-pan");
/** Provide one canvas backing to toolbar, frame chrome and overlays. */
function provideCanvas(store, frames = createCanvasFrames(store), frameState) {
	provide(canvasKey, store);
	provide(framesKey, frames);
	if (frameState) provide(frameStateKey, frameState);
	return frames;
}
/** Consume nearest canvas instance; no app-global singleton or Pinia requirement. */
function useCanvasStore() {
	const store = inject(canvasKey);
	if (!store) throw new Error("Canvas requires provideCanvas().");
	return store;
}
/** Resolve complete frame override or canonical background without duplicating persistence. */
function useCanvasFrameBackground(frameId) {
	const canvas = useCanvasStore();
	const snapshot = useHistoireSnapshot();
	return computed(() => canvas.frameBackgrounds[frameId()] ?? snapshot.value.settings);
}
/** Read nearest canvas frame registry for measuring, comments and screenshots. */
function useCanvasFrames() {
	const registry = inject(framesKey);
	if (!registry) throw new Error("Canvas frames require provideCanvas().");
	return registry;
}
/** Provide viewport-owned pointer gestures to transparent interactive overlays. */
function provideCanvasPointerPan(pointer) {
	provide(pointerPanKey, pointer);
}
/** Optional relay keeps portable canvas consumers independent of viewport input. */
function useCanvasPointerPan() {
	return inject(pointerPanKey, void 0);
}
/** Optional canonical projection cache; passive previews never publish back into it. */
function useCanvasFrameState() {
	return inject(frameStateKey, void 0);
}
//#endregion
//#region node_modules/@histoire/app/dist/bundled/chunks/frame-ledger-Cdf1hwQB.js
/** Scope cached dimensions to exact source, target, and Matrix projection. */
function canvasContentKey(snapshot, target, projection) {
	const generation = getCanvasTargetGeneration(snapshot, target);
	return generation ? JSON.stringify([
		generation,
		target.storyId,
		target.variantId,
		projection ?? null
	]) : "";
}
/** Workbench-local cache survives virtualization without retaining old source generations. */
function createCanvasContentSizes() {
	const entries = reactive(/* @__PURE__ */ new Map());
	return {
		/** Ignore cached data from replaced sources, variants, or cell overrides. */
		get(frameId, key) {
			const entry = entries.get(frameId);
			return key && entry?.key === key ? entry.size : void 0;
		},
		/** Publish changed sizes only, preventing geometry/settings feedback loops. */
		set(frameId, key, size) {
			if (!key) return;
			const previous = entries.get(frameId);
			if (previous?.key === key && previous.size.width === size.width && previous.size.height === size.height) return;
			entries.set(frameId, {
				key,
				size: { ...size }
			});
		}
	};
}
/** Smallest usable canvas scale, which preserves readable frame chrome. */
var MIN_ZOOM = .1;
/** Largest supported canvas scale. */
var MAX_ZOOM = 20;
/** Keeps zoom within the supported 10%–2000% range. */
function clampZoom(value) {
	return Number.isNaN(value) ? 1 : Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, value));
}
/**
* Zoom after one wheel step, exponential so each notch scales by the same factor.
* A step crossing 100% stops on it, keeping natural size reachable from any starting zoom.
* Starting exactly on 100% always moves away, so the next step is never swallowed.
*/
function wheelZoom(zoom, deltaY) {
	const next = zoom * Math.exp(-deltaY * .002);
	return zoom < 1 && next >= 1 || zoom > 1 && next <= 1 ? 1 : next;
}
/** Converts canvas coordinates into pixels relative to the viewport. */
function canvasToClient(point, zoom, offset) {
	return {
		x: point.x * zoom + offset.x,
		y: point.y * zoom + offset.y
	};
}
/** Converts local viewport pixels into canvas coordinates. */
function clientToCanvas(point, zoom, offset) {
	const safeZoom = clampZoom(zoom);
	return {
		x: (point.x - offset.x) / safeZoom,
		y: (point.y - offset.y) / safeZoom
	};
}
/** Changes zoom while keeping the canvas point beneath the cursor stationary. */
function zoomAroundPoint(zoom, nextZoom, offset, point) {
	const anchor = clientToCanvas(point, zoom, offset);
	const clamped = clampZoom(nextZoom);
	return {
		zoom: clamped,
		offset: {
			x: point.x - anchor.x * clamped,
			y: point.y - anchor.y * clamped
		}
	};
}
/** Unobstructed viewport rectangle, expressed in unscaled local client pixels. */
function canvasContentRect(viewport, options = {}) {
	const topInset = Math.max(0, options.topInset ?? 0);
	return {
		x: 0,
		y: topInset,
		width: Math.max(0, viewport.width - Math.max(0, options.inspectorWidth ?? 0)),
		height: Math.max(0, viewport.height - topInset - Math.max(0, options.bottomInset ?? 0))
	};
}
/** Fits bounds within available viewport space, pinning minimum-scale content below fixed overlays. */
function fitCanvas(bounds, viewport, options = {}) {
	const padding = Math.max(0, options.padding ?? 48);
	const content = canvasContentRect(viewport, options);
	const width = Math.max(1, content.width - padding * 2);
	const height = Math.max(1, content.height - padding * 2);
	const requestedZoom = Math.min(width / Math.max(1, bounds.width), height / Math.max(1, bounds.height));
	const zoom = clampZoom(requestedZoom);
	return {
		zoom,
		offset: {
			x: content.x + padding + (width - bounds.width * zoom) / 2 - bounds.x * zoom,
			y: content.y + padding + (requestedZoom <= MIN_ZOOM ? 0 : (height - bounds.height * zoom) / 2) - bounds.y * zoom
		}
	};
}
var _hoisted_1$2 = {
	class: "htw:inline-flex htw:text-muted htw:opacity-50 htw:pointer-events-none",
	"aria-hidden": "true"
};
var CanvasLoadingIndicator_default = /* @__PURE__ */ defineComponent({
	__name: "CanvasLoadingIndicator",
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("span", _hoisted_1$2, [createVNode(unref(HstPulsatingDisc), {
				immediate: "",
				size: 16
			})]);
		};
	}
});
/** Canvases (startup coordinators) with frame startups queued or in progress. */
var busyOwners = /* @__PURE__ */ new Set();
/** Callbacks waiting for every canvas to finish starting its frames. */
var waiters = /* @__PURE__ */ new Set();
/**
* Records whether one canvas still has frame startups queued or in progress.
* @param owner Canvas startup coordinator
* @param busy Whether it has pending startups
*/
function setCanvasStartupBusy(owner, busy) {
	if (busy) {
		busyOwners.add(owner);
		return;
	}
	busyOwners.delete(owner);
	if (busyOwners.size) return;
	for (const waiter of [...waiters]) waiter();
}
/**
* Runs `run` once no canvas is starting frames. Story frames share the
* workbench's main thread: background work started meanwhile (e.g. test
* collection mounting the story again) delays every cell still loading.
* @param run Work to start
* @param maxWaitMs Longest wait, so work still starts when a frame never settles
* @returns Cancels the pending run
*/
function whenCanvasStartupIdle(run, maxWaitMs = 1e4) {
	if (!busyOwners.size) {
		run();
		return () => {};
	}
	const waiter = () => {
		cancel();
		run();
	};
	const timer = setTimeout(waiter, maxWaitMs);
	/** Forgets the pending run. */
	function cancel() {
		clearTimeout(timer);
		waiters.delete(waiter);
	}
	waiters.add(waiter);
	return cancel;
}
/**
* Create one bounded coordinator for a single mounted canvas.
* @param limit Frames starting at once once the anchor is ready
* @param onBusyChange Called when startups become pending, or all settle
*/
function createCanvasStartupCoordinator(limit = 2, onBusyChange) {
	const capacity = Math.max(1, Math.floor(Number.isFinite(limit) ? limit : 1));
	const queued = [];
	const jobs = /* @__PURE__ */ new Set();
	const currentByFrame = /* @__PURE__ */ new Map();
	const stateByFrame = /* @__PURE__ */ new Map();
	const activeByFrame = /* @__PURE__ */ new Map();
	let activeCount = 0;
	let sequence = 0;
	let order = [];
	let drainScheduled = false;
	let disposed = false;
	let busy = false;
	/** Publishes whether any startup is queued or active (`jobs` holds both). */
	function reportBusy() {
		const next = jobs.size > 0;
		if (next === busy) return;
		busy = next;
		onBusyChange?.(busy);
	}
	/** Schedule one microtask so same-patch frame requests share latest order. */
	function scheduleDrain() {
		if (disposed || drainScheduled) return;
		drainScheduled = true;
		queueMicrotask(drain);
	}
	/** Retire only this activation's scalar state and callback ownership. */
	function cancel(job) {
		if (job.phase === "cancelled") return;
		const wasComplete = job.phase === "complete";
		const isCurrent = currentByFrame.get(job.id) === job;
		const wasQueued = job.phase === "queued";
		job.controller.abort();
		if (wasQueued) {
			const index = queued.indexOf(job);
			if (index >= 0) queued.splice(index, 1);
			jobs.delete(job);
			job.phase = "cancelled";
			job.start = void 0;
			job.resolve();
			reportBusy();
		} else if (job.phase === "complete") job.phase = "cancelled";
		else job.phase = "cancelled";
		if (isCurrent) {
			currentByFrame.delete(job.id);
			if (order.includes(job.id)) stateByFrame.set(job.id, {
				sequence: job.sequence,
				state: "cancelled"
			});
			else if (!activeByFrame.has(job.id) && stateByFrame.get(job.id)?.sequence === job.sequence) stateByFrame.delete(job.id);
		} else if (wasComplete && stateByFrame.get(job.id)?.sequence === job.sequence) stateByFrame.delete(job.id);
		scheduleDrain();
	}
	/** Settle one activation after startup callback has completed owned cleanup. */
	function finish(job, failed, error) {
		const wasCancelled = job.controller.signal.aborted;
		job.phase = "complete";
		job.start = void 0;
		jobs.delete(job);
		activeCount--;
		const remaining = (activeByFrame.get(job.id) ?? 1) - 1;
		if (remaining > 0) activeByFrame.set(job.id, remaining);
		else activeByFrame.delete(job.id);
		const current = currentByFrame.get(job.id) === job;
		const record = stateByFrame.get(job.id);
		if (!disposed && current && record?.sequence === job.sequence) {
			stateByFrame.set(job.id, {
				sequence: job.sequence,
				state: wasCancelled ? "cancelled" : failed ? "failed" : "ready"
			});
			currentByFrame.delete(job.id);
		}
		if (!order.includes(job.id) && stateByFrame.get(job.id)?.sequence === job.sequence) stateByFrame.delete(job.id);
		if (wasCancelled) job.resolve();
		else if (failed) job.reject(error);
		else job.resolve();
		reportBusy();
		scheduleDrain();
	}
	/** Start one job after accounting for its slot, including reentrant requests. */
	function start(job) {
		if (disposed || job.phase !== "queued" || activeByFrame.has(job.id)) return;
		const index = queued.indexOf(job);
		if (index >= 0) queued.splice(index, 1);
		job.phase = "active";
		activeCount++;
		activeByFrame.set(job.id, (activeByFrame.get(job.id) ?? 0) + 1);
		jobs.add(job);
		Promise.resolve().then(() => {
			job.controller.signal.throwIfAborted();
			return job.start?.(job.controller.signal);
		}).then(() => finish(job, false), (error) => finish(job, true, error));
	}
	/** Drain by current order, keeping every sibling behind pending anchor. */
	function drain() {
		drainScheduled = false;
		if (disposed) return;
		const anchorId = order[0];
		const anchor = anchorId ? stateByFrame.get(anchorId) : void 0;
		if (anchorId && (!anchor || anchor.state === "pending")) {
			const anchorJob = currentByFrame.get(anchorId);
			if (anchorJob?.phase === "queued" && activeCount < capacity && !activeByFrame.has(anchorId)) start(anchorJob);
			return;
		}
		const rank = new Map(order.map((id, index) => [id, index]));
		while (activeCount < capacity) {
			const next = queued.filter((job) => job.phase === "queued" && currentByFrame.get(job.id) === job && rank.has(job.id) && !activeByFrame.has(job.id)).sort((first, second) => rank.get(first.id) - rank.get(second.id) || first.sequence - second.sequence)[0];
			if (!next) return;
			start(next);
		}
	}
	return {
		setOrder(frameIds) {
			const next = [...new Set(frameIds)];
			if (next.length === order.length && next.every((id, index) => id === order[index])) return;
			order = next;
			for (const id of stateByFrame.keys()) if (!order.includes(id) && !currentByFrame.has(id) && !activeByFrame.has(id)) stateByFrame.delete(id);
			scheduleDrain();
		},
		request(frameId, startTask) {
			if (disposed) return {
				completion: Promise.resolve(),
				cancel() {}
			};
			const previous = currentByFrame.get(frameId);
			if (previous) cancel(previous);
			const id = sequence++;
			let resolve;
			let reject;
			const completion = new Promise((res, rej) => {
				resolve = res;
				reject = rej;
			});
			completion.catch(() => {});
			const job = {
				id: frameId,
				sequence: id,
				start: startTask,
				controller: new AbortController(),
				phase: "queued",
				resolve,
				reject
			};
			currentByFrame.set(frameId, job);
			stateByFrame.set(frameId, {
				sequence: id,
				state: "pending"
			});
			queued.push(job);
			jobs.add(job);
			reportBusy();
			scheduleDrain();
			return {
				completion,
				cancel: () => cancel(job)
			};
		},
		dispose() {
			if (disposed) return;
			disposed = true;
			for (const job of [...jobs]) cancel(job);
			queued.length = 0;
			currentByFrame.clear();
			stateByFrame.clear();
			if (busy) {
				busy = false;
				onBusyChange?.(false);
			}
		}
	};
}
var canvasStartupCoordinatorKey = Symbol("histoire-canvas-startup-coordinator");
/** Provide and own startup coordination for one CanvasViewport. */
function provideCanvasStartupCoordinator(order) {
	const owner = {};
	const coordinator = createCanvasStartupCoordinator(void 0, (busy) => setCanvasStartupBusy(owner, busy));
	provide(canvasStartupCoordinatorKey, coordinator);
	watch(order, (value) => coordinator.setOrder(value), {
		immediate: true,
		flush: "sync"
	});
	onBeforeUnmount(() => coordinator.dispose());
	return coordinator;
}
/** Read nearest canvas coordinator; Matrix and standalone views may omit it. */
function useCanvasStartupCoordinator() {
	return inject(canvasStartupCoordinatorKey, void 0);
}
/** Own one Matrix cell's props request, acknowledgement, timeout, and teardown. */
function createCanvasPropsOverrideController(options) {
	let requestId = "";
	let timeout;
	let readiness = Promise.resolve();
	let resolveReadiness = () => {};
	let rejectReadiness = (_error) => {};
	/** Accept only replies from the current document and request. */
	function receive(event) {
		const frameId = options.frameId();
		const frame = options.frames.getFrame(frameId);
		if (!requestId || event.source !== frame?.iframe?.contentWindow || event.origin !== window.location.origin || !event.data?.__histoire || event.data.documentId !== frame.documentId) return;
		if (event.data.type !== "__histoire:runtime-result" || event.data.requestId !== requestId) return;
		clearTimeout(timeout);
		timeout = void 0;
		requestId = "";
		if (event.data.error || !event.data.result?.supported) {
			const error = /* @__PURE__ */ new Error("Props matrix unavailable for this variant.");
			rejectReadiness(error);
			options.fail(error);
		} else resolveReadiness();
	}
	/** Replace old acknowledgement with a complete current override request. */
	function update() {
		const projection = options.projection();
		if (!projection.props) return;
		clearTimeout(timeout);
		rejectReadiness(/* @__PURE__ */ new Error("Props override superseded"));
		readiness = new Promise((resolve, reject) => {
			resolveReadiness = resolve;
			rejectReadiness = reject;
		});
		readiness.catch(() => {});
		requestId = options.nextRequestId();
		const frameId = options.frameId();
		if (!options.frames.postToFrame(frameId, {
			type: "__histoire:props-override",
			variantId: projection.variantId,
			props: projection.props,
			requestId
		})) {
			rejectReadiness(/* @__PURE__ */ new Error("Variant unavailable."));
			return;
		}
		timeout = setTimeout(() => {
			requestId = "";
			const error = /* @__PURE__ */ new Error("Props matrix unavailable for this variant.");
			rejectReadiness(error);
			options.fail(error);
		}, 3e3);
	}
	/** Startup may resend a projection while content sizing is already waiting. */
	async function wait() {
		let pending;
		do {
			pending = readiness;
			try {
				await pending;
			} catch (error) {
				if (pending === readiness) throw error;
			}
		} while (pending !== readiness);
	}
	/** Reject a pending source read when its owning component retires. */
	function dispose() {
		clearTimeout(timeout);
		rejectReadiness(/* @__PURE__ */ new Error("Preview detached"));
	}
	return {
		receive,
		update,
		wait,
		dispose
	};
}
/** Opaque per-replica request IDs stay bounded independently of arbitrary cell keys. */
function createCanvasPropsRequestId() {
	const owner = createClientId();
	let counter = 0;
	return () => `canvas-props:${owner}:${++counter}`;
}
/** Restore each runtime generation once before publishing readiness or capturing fresh state. */
function observeCanvasFrameRuntime(owner, options) {
	let active = true;
	let generation = 0;
	let initialized = "";
	let preparing = "";
	let stopState = () => {};
	let stateDocument;
	const restored = /* @__PURE__ */ new Set();
	/** Runtime ID, exact target, and executable source jointly fence async restoration. */
	function identity(snapshot) {
		const target = snapshot.selection;
		const source = target && getCanvasTargetGeneration(snapshot, target);
		return snapshot.runtime.status === "ready" && snapshot.runtime.runtimeId && source && target?.variantId ? JSON.stringify([
			snapshot.runtime.runtimeId,
			getHistoireTargetKey(target),
			source
		]) : "";
	}
	/** A delayed patch must never publish readiness for its replacement document. */
	async function initialize(key, token) {
		try {
			const target = owner.getSnapshot().selection;
			const document = options.document?.();
			if (document !== stateDocument) {
				stateDocument = document;
				restored.clear();
			}
			if (!document || !restored.has(key)) await options.state?.seed(owner, target);
			if (!active || token !== generation || identity(owner.getSnapshot()) !== key) return;
			if (document !== options.document?.()) return;
			if (document) restored.add(key);
			initialized = key;
			preparing = "";
			stopState = options.state?.observe(owner) ?? (() => {});
			options.ready(owner.getSnapshot());
		} catch (error) {
			if (active && token === generation) {
				preparing = "";
				options.error(error);
			}
		}
	}
	/** Source-owned transitions retire capture before a new document publishes its defaults. */
	function synchronize(snapshot) {
		if (!active) return;
		const key = identity(snapshot);
		if (!key) {
			generation++;
			initialized = preparing = "";
			stopState();
			stopState = () => {};
			if (snapshot.runtime.status === "failed") options.error();
			else options.loading();
		} else if (initialized === key) options.ready(snapshot);
		else if (preparing !== key) {
			stopState();
			stopState = () => {};
			initialized = "";
			preparing = key;
			options.loading();
			initialize(key, ++generation);
		}
	}
	const stop = owner.subscribe(synchronize);
	synchronize(owner.getSnapshot());
	return () => {
		active = false;
		generation++;
		stop();
		stopState();
	};
}
/** Bind readiness to exact target and source generation before releasing admission. */
function observeCanvasStartupRuntime(options) {
	return observeCanvasFrameRuntime(options.owner, {
		state: options.state,
		document: options.document,
		loading() {
			if (options.isCurrent()) options.loading();
		},
		error(error) {
			const target = options.owner.getSnapshot().selection;
			const expected = options.target();
			if (options.isCurrent() && target?.storyId === expected.storyId && target.variantId === expected.variantId) options.error(error);
		},
		ready(snapshot) {
			if (!options.isCurrent()) return;
			const target = snapshot.selection;
			const expected = options.target();
			if (target?.storyId !== expected.storyId || target.variantId !== expected.variantId) {
				if (options.isStartupPending()) options.startupFailure(/* @__PURE__ */ new Error("Variant changed while loading."));
				return;
			}
			if (getCanvasTargetGeneration(snapshot, target) !== getCanvasTargetGeneration(options.canonical.getSnapshot(), target)) {
				if (options.isStartupPending()) options.startupFailure(/* @__PURE__ */ new Error("Variant source changed while loading."));
				return;
			}
			options.ready(snapshot);
		}
	});
}
/** Keep selection/settings updates scoped to the latest live component intent. */
function createCanvasReplicaTargetSelector(options) {
	let intent = 0;
	/** Retire selection failures belonging to an older startup activation. */
	function invalidate() {
		intent++;
	}
	/** Read current selection token for mount failure fencing. */
	function currentIntent() {
		return intent;
	}
	/** Publish only the most recent selection failure for this live session. */
	async function select(propagate = false, reportLoading = true) {
		const activation = options.activation();
		const requestIntent = ++intent;
		if (reportLoading) options.loading();
		if (!activation.session || !activation.connected) return;
		try {
			const selected = activation.session.selection.select(activation.target);
			await Promise.all([selected, activation.session.settings.update(options.settings())]);
		} catch (error) {
			const current = options.activation();
			if (!current.closing && requestIntent === intent && activation.generation === current.generation && activation.session === current.session) {
				options.fail(error);
				if (propagate) throw error;
			}
		}
	}
	return {
		select,
		invalidate,
		currentIntent
	};
}
/** Create a readiness latch that retires with its startup signal. */
function createCanvasStartupReadiness(signal) {
	let settled = false;
	let resolvePromise;
	let rejectPromise;
	const promise = new Promise((resolve, reject) => {
		resolvePromise = resolve;
		rejectPromise = reject;
	});
	promise.catch(() => {});
	/** Settle this activation once, regardless of late host callbacks. */
	function settle(isReady, error) {
		if (settled) return;
		settled = true;
		if (isReady) resolvePromise();
		else rejectPromise(error);
	}
	/** Cancellation rejects readiness so pending mount waits begin teardown. */
	function abort() {
		settle(false, signal.reason ?? new DOMException("Aborted", "AbortError"));
	}
	signal.addEventListener("abort", abort, { once: true });
	if (signal.aborted) abort();
	return {
		promise,
		ready: () => settle(true),
		fail: (error) => settle(false, error),
		dispose: () => signal.removeEventListener("abort", abort)
	};
}
/** Race an owned wait against cancellation without leaving a listener behind. */
async function waitForCanvasStartup(promise, signal) {
	signal.throwIfAborted();
	let abort;
	const cancelled = new Promise((_, reject) => {
		abort = () => reject(signal.reason ?? new DOMException("Aborted", "AbortError"));
		signal.addEventListener("abort", abort, { once: true });
	});
	try {
		const result = await Promise.race([promise, cancelled]);
		signal.throwIfAborted();
		return result;
	} finally {
		signal.removeEventListener("abort", abort);
	}
}
/**
* Creates a gate staging a burst of sandbox documents: one boots first, the
* rest follow together.
*
* Every sandbox is its own document importing the same ~200 modules. Booted
* together, each document requests all of them before any response lands in
* the browser cache. Letting one document boot first fills the cache, so the
* followers read shared modules locally; measured on a 7-cell matrix this
* roughly halves the time until every cell is ready.
* @param timeoutMs Longest time followers wait for a slow or stuck leader.
*/
function createSandboxBootGate(timeoutMs = 3e3) {
	/** Pending leader turn of the current burst; unset between bursts. */
	let leader;
	return { async enter(signal) {
		signal.throwIfAborted();
		if (!leader) {
			let resolve;
			const burst = new Promise((done) => {
				resolve = done;
			});
			let timer;
			const release = () => {
				clearTimeout(timer);
				if (leader === burst) leader = void 0;
				resolve();
			};
			timer = setTimeout(release, timeoutMs);
			leader = burst;
			return release;
		}
		const current = leader;
		await new Promise((resolve, reject) => {
			const abort = () => reject(signal.reason);
			signal.addEventListener("abort", abort, { once: true });
			current.then(() => {
				signal.removeEventListener("abort", abort);
				resolve();
			});
		});
		return () => {};
	} };
}
/** Gate shared by all Matrix cells of this workbench document. */
var matrixSandboxBootGate = createSandboxBootGate();
/** Reads bounded source-origin JSON incrementally instead of allocating an unlimited body. */
async function readEmbedJson(url, fetcher, signal, maxBytes = 8388608, cache = "default", input = {}) {
	signal?.throwIfAborted();
	const response = await fetcher(url.href, {
		...input,
		signal,
		cache,
		credentials: "same-origin",
		redirect: "error"
	});
	if (response.url && new URL(response.url).origin !== url.origin) throw new HistoireSdkError("ORIGIN_DENIED", "Source asset left book origin");
	if (Number(response.headers.get("content-length")) > maxBytes) {
		await response.body?.cancel();
		throw new HistoireSdkError("RESULT_TOO_LARGE", "Source JSON exceeds size limit");
	}
	const reader = response.body?.getReader();
	const decoder = new TextDecoder();
	let bytes = 0;
	let text = "";
	if (reader) try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			bytes += chunk.value.byteLength;
			if (bytes > maxBytes) throw new HistoireSdkError("RESULT_TOO_LARGE", "Source JSON exceeds size limit");
			text += decoder.decode(chunk.value, { stream: true });
		}
		text += decoder.decode();
	} catch (error) {
		await reader.cancel().catch(() => {});
		throw error;
	} finally {
		reader.releaseLock();
	}
	let value;
	try {
		value = JSON.parse(text);
	} catch {
		throw new HistoireSdkError("BOOK_UNAVAILABLE", "Source JSON is malformed or unavailable");
	}
	if (!response.ok) {
		const error = value;
		const code = HISTOIRE_ERROR_CODES.includes(error?.code) ? error.code : "BOOK_UNAVAILABLE";
		throw new HistoireSdkError(code, "Source resource is unavailable");
	}
	return value;
}
/** Cancels one consumer promptly without aborting source-owned shared index acquisition. */
function waitEmbedSourceWork(work, signal) {
	return new Promise((resolve, reject) => {
		const aborted = () => reject(new HistoireSdkError("CANCELLED", "Source request cancelled"));
		const finish = () => signal.removeEventListener("abort", aborted);
		signal.addEventListener("abort", aborted, { once: true });
		if (signal.aborted) aborted();
		work.then((value) => {
			finish();
			resolve(value);
		}, (error) => {
			finish();
			reject(error);
		});
	});
}
/** Requires embed fields; only SDK-branded immutable values skip repeated wire traversal. */
function validateEmbedDescriptor(value) {
	if (value?.descriptorVersion !== 1) throw new HistoireSdkError("PROTOCOL_MISMATCH", "Unsupported source descriptor version");
	if (isAcceptedHistoireSourceDescriptor(value)) {
		if (!value.embed || !value.assets || !value.config) throw new HistoireSdkError("PROTOCOL_MISMATCH", "Source descriptor lacks required portable fields");
		return value;
	}
	const descriptor = validateHistoireSourceDescriptor(value);
	if (!descriptor.embed || !descriptor.assets || !descriptor.config) throw new HistoireSdkError("PROTOCOL_MISMATCH", "Source descriptor lacks required portable fields");
	return descriptor;
}
/** Reads own-origin descriptor; host URL never controls a content resource. */
async function loadEmbedDescriptor(base, fetcher, signal) {
	return validateEmbedDescriptor(await readEmbedJson(new URL("histoire-embed.json", base), fetcher, signal, void 0, "no-store"));
}
/** Resolves static deployment policy before handshake; missing keeps baked list, malformed closes it. */
async function loadEmbedOrigins(base, descriptor, fetcher, signal) {
	if (descriptor.mode !== "static") return resolveEmbedOrigins(descriptor.embed.allowedOrigins);
	let present = true;
	let value;
	try {
		const url = new URL("histoire-embed-origins.json", base);
		const response = await fetcher(url.href, {
			signal,
			cache: "no-store",
			credentials: "same-origin",
			redirect: "error"
		});
		if (response.url && new URL(response.url).origin !== base.origin) throw new Error("Override left book origin");
		if (response.status === 404) present = false;
		else if (response.ok) {
			const document = await readEmbedJson(url, async () => response, signal, 65536, "no-store");
			if (document?.version === 1) value = document.allowedOrigins;
		}
	} catch {
		signal?.throwIfAborted();
	}
	return resolveEmbedOrigins(descriptor.embed.allowedOrigins, {
		present,
		value
	});
}
/** Case and whitespace normalization is shared across every search field. */
function normalizeSearchText(text) {
	return text.trim().toLowerCase().replace(/\s+/g, " ");
}
/** Literal evidence always removes typo fallback, then stable sorting retains source ties. */
function rankSearchMatches(results) {
	const literal = results.some((result) => result.match?.mode !== "fuzzy");
	return results.filter((result) => !literal || result.match?.mode !== "fuzzy").sort((left, right) => (left.match?.score ?? 3) - (right.match?.score ?? 3));
}
/** Ranks literal titles before context; Fuse runs only when literal matching found nothing. */
function matchSearchText(candidates, query) {
	const text = normalizeSearchText(query);
	if (!text) return [];
	const rows = candidates.map((candidate) => ({
		...candidate,
		titles: candidate.titles.map(normalizeSearchText),
		context: normalizeSearchText(candidate.context ?? "")
	}));
	const literal = rows.flatMap(({ item, titles, context }) => {
		let score = Infinity;
		for (const title of titles) if (title === text) score = 0;
		else if (title.startsWith(text)) score = Math.min(score, 1);
		else if (title.includes(text)) score = Math.min(score, 2);
		if (context.includes(text)) score = Math.min(score, 3);
		return Number.isFinite(score) ? [{
			item,
			match: {
				mode: "literal",
				score
			}
		}] : [];
	});
	if (literal.length) return rankSearchMatches(literal);
	if (text.length < 5) return [];
	return new entry_default(rows, {
		keys: ["titles", "context"],
		threshold: .2,
		ignoreLocation: true,
		ignoreFieldNorm: true,
		includeScore: true
	}).search(text).map(({ item, score }) => ({
		item: item.item,
		match: {
			mode: "fuzzy",
			score: 4 + (score ?? 0)
		}
	}));
}
/** Validates structured source search rows before shared relevance matching. */
function validateEmbedSearch(value) {
	validateWireValue(value, {
		kind: "descriptor",
		name: "search"
	});
	const data = value;
	if (!data || !Array.isArray(data.titles) || !Array.isArray(data.docs)) throw new HistoireSdkError("INVALID_ARGUMENT", "Invalid source search data");
	for (const row of [...data.titles, ...data.docs]) {
		validateHistoireTarget(row.target);
		if (![
			"story",
			"variant",
			"docs"
		].includes(row.kind) || typeof row.title !== "string" || typeof row.text !== "string") throw new HistoireSdkError("INVALID_ARGUMENT", "Invalid source search row");
	}
	return data;
}
/** Searches titles and full docs together, preserving separate story/document actions. */
function searchEmbedData(data, query) {
	const candidates = [...data.titles.map((item) => ({
		item,
		titles: [item.title],
		context: item.text
	})), ...data.docs.map((item) => ({
		item,
		titles: [item.title],
		context: item.text
	}))];
	const seen = /* @__PURE__ */ new Set();
	const results = [];
	for (const { item, match } of matchSearchText(candidates, query)) {
		const key = JSON.stringify([
			item.target.storyId,
			item.target.variantId,
			item.kind
		]);
		if (!seen.has(key)) {
			results.push({
				target: item.target,
				kind: item.kind,
				title: item.title,
				rank: results.length,
				match
			});
			seen.add(key);
		}
	}
	return results;
}
/** Owns one dev channel subscription and ignores late documents after teardown. */
function createEmbedSubscriptions(id, initial, subscribe, publish) {
	const listeners = /* @__PURE__ */ new Set();
	let active = true;
	let current = initial;
	const off = subscribe?.((value) => {
		if (!active) return;
		if (!value || value.sourceId !== current.sourceId || value.epoch !== current.epoch) {
			for (const listener of listeners) listener({
				type: "disconnect",
				connectionId: id,
				sourceId: current.sourceId,
				epoch: current.epoch,
				revision: current.revision
			});
			return;
		}
		const descriptor = validateEmbedDescriptor(value);
		if (descriptor.revision === current.revision) return;
		current = descriptor;
		publish(descriptor);
		for (const listener of listeners) listener({
			type: "catalog",
			connectionId: id,
			sourceId: descriptor.sourceId,
			epoch: descriptor.epoch,
			revision: descriptor.revision,
			descriptor
		});
	});
	return {
		/** Observes future coherent source revisions without invoking listener implicitly. */
		subscribe(listener) {
			listeners.add(listener);
			return () => {
				listeners.delete(listener);
			};
		},
		/** Marks lifetime inactive before removing listeners, suppressing late HMR callbacks. */
		close() {
			active = false;
			off?.();
			listeners.clear();
		}
	};
}
/** Local lifetime IDs also work on plain HTTP without crypto.randomUUID. */
var nextConnection = 0;
/** Creates source-document transport explicitly; imports safely in SSR and mounts no story. */
async function createEmbedSourceConnection(options) {
	const base = new URL(options.url);
	if (!["http:", "https:"].includes(base.protocol) || base.username || base.password || base.search || base.hash || !base.pathname.endsWith("/")) throw new HistoireSdkError("INVALID_ARGUMENT", "Expected HTTP(S) book base URL");
	const fetcher = options.fetcher ?? globalThis.fetch.bind(globalThis);
	let descriptor = options.descriptor ? validateEmbedDescriptor(options.descriptor) : await loadEmbedDescriptor(base, fetcher, options.signal);
	if (options.descriptor && !isAcceptedHistoireSourceDescriptor(descriptor)) descriptor = structuredClone(descriptor);
	let allowedOrigins = options.descriptor ? [] : await loadEmbedOrigins(base, descriptor, fetcher, options.signal);
	let originRefresh = 0;
	const actionBase = options.actionBase ?? "__histoire/embed/";
	if (!["__histoire/embed/", "__histoire/local/"].includes(actionBase)) throw new HistoireSdkError("INVALID_ARGUMENT", "Unknown first-party action route");
	options.signal?.throwIfAborted();
	const id = `source-${Date.now()}-${++nextConnection}`;
	const abort = new AbortController();
	let closed = false;
	let search;
	const subscriptions = createEmbedSubscriptions(id, descriptor, options.subscribe, (value) => {
		descriptor = value;
		search = void 0;
	});
	/** Rejects stale captured work before and after every asynchronous source read. */
	function assertOwner(capture) {
		capture.signal.throwIfAborted();
		if (closed) throw new HistoireSdkError("NOT_CONNECTED", "Source connection is closed");
		if (capture.connectionId !== id || capture.sourceId !== descriptor.sourceId || capture.epoch !== descriptor.epoch || capture.revision !== descriptor.revision) throw new HistoireSdkError("STALE_REVISION", "Source publication changed");
	}
	/** Exact catalog lookup prevents caller strings from becoming resource paths. */
	function story(storyId, variantId) {
		const matches = descriptor.catalog.stories.filter((story) => story.id === storyId);
		if (!matches.length) throw new HistoireSdkError("STORY_NOT_FOUND", "Story does not exist");
		if (matches.length > 1) throw new HistoireSdkError("STORY_AMBIGUOUS", "Story ID is ambiguous");
		if (variantId !== void 0 && !matches[0].variants.some((variant) => variant.id === variantId)) throw new HistoireSdkError("VARIANT_NOT_FOUND", "Variant does not exist");
		return matches[0];
	}
	/** Data-only finite command dispatch; runtime execution belongs to explicit later adapters. */
	async function request(command, payload, capture) {
		assertOwner(capture);
		validateWireValue(payload, {
			kind: "request",
			name: command
		});
		validateBridgePayload(command, payload);
		const input = payload;
		const signal = AbortSignal.any([abort.signal, capture.signal]);
		let result;
		if (command === "catalog.search") {
			if (!search || search.revision !== descriptor.revision) {
				const promise = readEmbedJson(new URL(descriptor.assets.search, base), fetcher, abort.signal).then(validateEmbedSearch);
				search = {
					revision: descriptor.revision,
					promise
				};
				promise.catch(() => {
					if (search?.promise === promise) search = void 0;
				});
			}
			result = searchEmbedData(await waitEmbedSourceWork(search.promise, capture.signal), input.query);
		} else if (command === "docs.get" || command === "source.get") {
			story(input.storyId, input.variantId);
			if (command === "source.get" && input.mode !== "raw") throw new HistoireSdkError("PREVIEW_NOT_READY", "Dynamic source requires ready runtime");
			const entry = descriptor.assets.content.find((entry) => entry.storyId === input.storyId);
			const reference = command === "docs.get" ? entry?.docs : entry?.rawSource;
			if (!reference) throw new HistoireSdkError(command === "docs.get" ? "DOCS_NOT_FOUND" : "SOURCE_UNAVAILABLE", "Requested source content is unavailable");
			const body = await readEmbedJson(new URL(reference, base), fetcher, signal, 1048576);
			if (body.storyId !== input.storyId) throw new HistoireSdkError("INVALID_ARGUMENT", "Source asset target differs");
			result = {
				...body,
				epoch: capture.epoch,
				revision: capture.revision,
				...input.variantId === void 0 ? {} : { variantId: input.variantId }
			};
		} else if (command === "tests.run") {
			if (input.mode !== "server" || descriptor.mode !== "dev" || !descriptor.capabilities.serverTests.available) throw new HistoireSdkError("CAPABILITY_UNAVAILABLE", "Server test engine unavailable");
			if (!capture.target?.variantId) throw new HistoireSdkError("VARIANT_NOT_FOUND", "Tests require selected variant");
			story(capture.target.storyId, capture.target.variantId);
			result = await readEmbedJson(new URL(`${actionBase}tests`, base), fetcher, signal, 1048576, "no-store", {
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					target: capture.target,
					epoch: capture.epoch,
					revision: capture.revision
				})
			});
		} else if (command === "openInEditor") {
			if (descriptor.mode !== "dev" || !descriptor.capabilities.openInEditor.available) throw new HistoireSdkError("CAPABILITY_UNAVAILABLE", "Editor is available only in dev");
			story(input.storyId, input.variantId ?? void 0);
			const url = new URL(`${actionBase}editor`, base);
			const response = await fetcher(url.href, {
				signal,
				credentials: "same-origin",
				redirect: "error",
				method: "POST",
				headers: { "content-type": "application/json" },
				body: JSON.stringify({
					target: payload,
					epoch: capture.epoch,
					revision: capture.revision
				})
			});
			if (!response.ok) await readEmbedJson(url, async () => response, signal, 65536);
			await response.body?.cancel();
			result = null;
		} else throw new HistoireSdkError("CAPABILITY_UNAVAILABLE", "Command requires runtime or server adapter");
		assertOwner(capture);
		validateBridgeResult(command, result);
		return result;
	}
	return {
		id,
		get descriptor() {
			return descriptor;
		},
		get allowedOrigins() {
			return descriptor.mode === "dev" && !options.descriptor ? descriptor.embed.allowedOrigins : allowedOrigins;
		},
		async refreshAllowedOrigins(signal) {
			if (!options.descriptor && descriptor.mode === "static") {
				const version = ++originRefresh;
				const current = await loadEmbedOrigins(base, descriptor, fetcher, signal);
				if (version === originRefresh) allowedOrigins = current;
				return current;
			}
			return descriptor.mode === "dev" && !options.descriptor ? descriptor.embed.allowedOrigins : allowedOrigins;
		},
		initialSettings: {
			colorScheme: descriptor.config.theme.defaultColorScheme,
			globals: descriptor.config.globals ?? {},
			textDirection: descriptor.config.textDirection ?? "ltr"
		},
		request,
		subscribe: subscriptions.subscribe,
		/** Cancels active fetches and source observations before resources can publish again. */
		close() {
			if (closed) return;
			closed = true;
			abort.abort();
			subscriptions.close();
		}
	};
}
/** Outer wrapper admits data using same owned primary document and selected envelope as events. */
function createEmbedHostChannels(context, runtime) {
	const incoming = createHostChannelRateLimiter();
	const outgoing = createHostChannelRateLimiter();
	const plugins = createPluginChannelLimiters();
	let documentId = null;
	/** Rate tokens belong to one document across every channel and grid actor. */
	function current() {
		const owner = runtime();
		if (documentId !== owner.id) {
			documentId = owner.id;
			incoming.reset();
			outgoing.reset();
			plugins.reset();
		}
		return owner;
	}
	/** Descriptor names cannot be replaced by story data or parent payload. */
	function enabled(name) {
		const capability = context.descriptor.capabilities.hostChannels;
		if (!capability.available || !capability.channels?.includes(name)) throw new HistoireSdkError("CAPABILITY_UNAVAILABLE", "Host channel is not enabled.");
	}
	/** Exactly one catalog variant matches the sending actor. */
	function known(message) {
		const stories = context.session.getSnapshot().catalog.stories.filter((story) => story.id === message.storyId);
		return stories.length === 1 && stories[0].variants.filter((variant) => variant.id === message.variantId).length === 1;
	}
	/**
	* Relays one plugin body of the owned document. Notices of detached or failing actors pass
	* without readiness (selection may already have moved); data and attach need a ready actor.
	*/
	function receivePlugin(owner, message) {
		let pluginId;
		try {
			const payload = validatePluginChannelPayload(message.plugin, false, true);
			pluginId = payload.pluginId;
			const installed = context.descriptor.capabilities.framePlugins?.available && context.descriptor.framePlugins?.some((plugin) => plugin.id === payload.pluginId);
			const notice = isHistoirePluginNotice(payload.type);
			if (!installed || !owner.id || message.storyId !== owner.selected?.storyId || !known(message) || payload.type !== "histoire:detached" && payload.type !== "histoire:error" && !owner.ready(message.variantId)) throw new HistoireSdkError("RUNTIME_CHANGED", "Plugin actor unavailable.");
			if (!notice && !plugins.get(payload.pluginId).incoming.accept()) return;
			const value = {
				...payload,
				runtimeId: owner.id,
				target: {
					storyId: message.storyId,
					variantId: message.variantId
				}
			};
			context.bridge.post("plugin.message", value, {
				runtimeId: owner.id,
				target: owner.selected
			});
		} catch {
			if (pluginId) plugins.get(pluginId).incoming.drop();
		}
	}
	return {
		/** Hostile/malformed/stale messages stop here, before parent callbacks. */
		receive(message) {
			const owner = current();
			if (message.plugin !== void 0) {
				receivePlugin(owner, message);
				return;
			}
			try {
				const payload = validateHostChannelPayload(message.channel);
				enabled(payload.name);
				if (!owner.id || message.storyId !== owner.selected?.storyId || !owner.ready(message.variantId) || !known(message)) return;
				if (!incoming.accept()) return;
				const value = {
					...payload,
					runtimeId: owner.id,
					target: {
						storyId: message.storyId,
						variantId: message.variantId
					}
				};
				context.bridge.post("channel.message", value, {
					runtimeId: owner.id,
					target: owner.selected
				});
			} catch {
				incoming.drop();
			}
		},
		/** Host posts reach selected ready primary only; runtime requests retain exact capture. */
		admit(payload) {
			current();
			enabled(validateHostChannelPayload(payload).name);
			if (!outgoing.accept()) throw new HistoireSdkError("RATE_LIMITED", "Host channel rate limit exceeded.");
		},
		/** Diagnostic loss count is bounded and retained only for active runtime. */
		getDroppedCount: () => Math.min(Number.MAX_SAFE_INTEGER, incoming.droppedCount + outgoing.droppedCount),
		/** Teardown retains no work, messages or callback closures. */
		close() {
			incoming.reset();
			outgoing.reset();
			plugins.reset();
			documentId = null;
		}
	};
}
/**
* Coalesce runtime frame geometry reads into one per animation frame and skip
* `layout.changed` posts whose content matches the last one.
*/
function createRuntimeLayoutScheduler(iframe, options) {
	let scheduled = 0;
	let published;
	/** Schedule one geometry read; bursts within a frame share it. */
	function refresh() {
		if (!options.active() || scheduled) return;
		scheduled = requestAnimationFrame(() => {
			scheduled = 0;
			if (!options.active()) return;
			const next = options.measure();
			if (!next || next.key === published) return;
			published = next.key;
			next.post();
		});
	}
	/** Only scrolling the document or an ancestor of the frame can move it on screen. */
	function scroll(event) {
		const target = event.target;
		if (target instanceof Node && !target.contains(iframe)) return;
		refresh();
	}
	window.addEventListener("resize", refresh);
	iframe.ownerDocument.addEventListener("scroll", scroll, true);
	return {
		refresh,
		/** Readiness publications carry viewports too, so the next layout must post again. */
		reset() {
			published = void 0;
		},
		/** Release listeners and any scheduled read. */
		close() {
			window.removeEventListener("resize", refresh);
			iframe.ownerDocument.removeEventListener("scroll", scroll, true);
			cancelAnimationFrame(scheduled);
			scheduled = 0;
		}
	};
}
/** Failed document loads retried before the frame waits for its readiness timeout. */
var MAX_DOCUMENT_RETRIES = 3;
/**
* Distinguish expected document navigation from recovery of a retained physical sandbox.
* @param settings Resends presentation settings on every load.
* @param version Current selection version, or `null` when the frame restores nothing.
* @param recover Restores current intent into a reloaded document under a new version.
* @param resync Posts current intent again, without a new version.
* @param failure Detects and replaces documents whose request failed.
*/
function createRuntimeLoadRecovery(settings, version, recover, resync, failure) {
	let initial = true;
	let restoring = false;
	let failures = 0;
	let retry;
	return {
		/** Parent assigned a new src; its matching bootstrap already owns first load. */
		navigate() {
			initial = true;
			restoring = false;
		},
		/** Only later loads, or changed intent during navigation, need selection restoration. */
		loaded() {
			if (failure?.failed()) {
				if (failures < MAX_DOCUMENT_RETRIES) retry = setTimeout(failure.renavigate, 500 * 3 ** failures++);
				return;
			}
			settings();
			const current = version();
			if (current === null) return;
			if (initial) {
				initial = false;
				if (current === 0) return;
			}
			restoring = true;
			recover();
		},
		/**
		* The reloaded document reported readiness under an older version: it
		* missed the restored intent, posted on `load` before its runtime listened.
		*/
		missed() {
			if (restoring) resync();
		},
		/** Current intent acknowledged; later stale reports are ordinary queued predecessors. */
		restored() {
			restoring = false;
			failures = 0;
		},
		/** Cancels a scheduled document retry. */
		dispose() {
			clearTimeout(retry);
		}
	};
}
/** Each selected actor owns its readiness promise and deadline, including reused documents. */
function createRuntimeReadiness(timeout, failed) {
	let resolve;
	let reject;
	let promise;
	let timer;
	let settled = true;
	/** Retired actor cannot settle later or time out against successor. */
	function retire(message) {
		clearTimeout(timer);
		timer = void 0;
		settled = true;
		reject?.(new HistoireSdkError("RUNTIME_CHANGED", message));
	}
	return {
		retire,
		/** Reserve before requesting selection, so synchronously published replies are owned. */
		reset(retainPending = false) {
			if (!retainPending || settled) {
				retire("Runtime selection replaced");
				settled = false;
				promise = new Promise((accept, deny) => {
					resolve = accept;
					reject = deny;
				});
				promise.catch(() => {});
			}
			clearTimeout(timer);
			timer = setTimeout(() => failed(new HistoireSdkError("PREVIEW_NOT_READY", "Story runtime did not mount in time")), timeout);
		},
		/** Current actor readiness; never captured by another selection. */
		get promise() {
			return promise;
		},
		/** Actual framework readiness admits runtime operations. */
		ready(runtime) {
			clearTimeout(timer);
			timer = void 0;
			settled = true;
			resolve(runtime);
		},
		/** Failed runtime settles promptly without leaving a deadline active. */
		fail(error) {
			clearTimeout(timer);
			timer = void 0;
			settled = true;
			reject(error);
		}
	};
}
/** Cancel only the originating bridge request and its captured runtime owner. */
function cancelRuntimeInspection(post, capture, requestId) {
	const inspectionOwner = {
		sessionId: capture.sessionId,
		connectionId: capture.connectionId,
		mountId: capture.mountId,
		sourceId: capture.sourceId,
		epoch: capture.epoch,
		revision: capture.revision,
		runtimeId: capture.runtimeId,
		target: capture.target,
		selectionVersion: capture.selectionVersion
	};
	post({
		type: RUNTIME_REQUEST,
		command: "inspection.cancel",
		requestId,
		documentId: capture.runtimeId,
		...capture.target,
		inspectionOwner
	});
}
/** Pending sandbox calls belong to one document, never surviving iframe navigation. */
function createRuntimeRequests(post, timeoutMs) {
	let next = 0;
	const pending = /* @__PURE__ */ new Map();
	return {
		/** Existing sandbox protocol receives exact tuple/document instead of parsed variant keys. */
		request(type, payload, capture) {
			const requestId = capture.requestId ?? `runtime:${++next}`;
			const inspection = String(payload.command ?? "").startsWith("inspection.");
			const inspectionOwner = inspection ? {
				sessionId: capture.sessionId,
				connectionId: capture.connectionId,
				mountId: capture.mountId,
				sourceId: capture.sourceId,
				epoch: capture.epoch,
				revision: capture.revision,
				runtimeId: capture.runtimeId,
				target: capture.target,
				selectionVersion: capture.selectionVersion
			} : void 0;
			return new Promise((resolve, reject) => {
				const abort = () => finish(new HistoireSdkError("CANCELLED", "Runtime request cancelled"));
				const timer = setTimeout(() => finish(new HistoireSdkError("TIMEOUT", "Runtime request timed out")), timeoutMs);
				/** Stop listeners before settling or rejecting captured work. */
				function finish(error) {
					const entry = pending.get(requestId);
					if (!entry) return;
					pending.delete(requestId);
					entry.clear();
					if (error && inspection) cancelRuntimeInspection(post, capture, requestId);
					if (error) reject(error);
				}
				pending.set(requestId, {
					resolve,
					reject,
					cancel: finish,
					target: capture.target,
					inspectionOwner,
					clear: () => {
						clearTimeout(timer);
						capture.signal.removeEventListener("abort", abort);
					}
				});
				capture.signal.addEventListener("abort", abort, { once: true });
				if (capture.signal.aborted) abort();
				else post({
					type,
					...payload,
					requestId,
					runId: requestId,
					documentId: capture.runtimeId,
					...capture.target,
					...inspection ? { inspectionOwner } : {}
				});
			});
		},
		/** Frame/document/tuple validation happens before this correlated settlement. */
		receive(message) {
			const id = message.requestId ?? message.runId;
			const entry = pending.get(id);
			if (!entry) return;
			if (message.storyId !== entry.target?.storyId || message.variantId !== entry.target?.variantId) return;
			if (entry.inspectionOwner && JSON.stringify(entry.inspectionOwner) !== JSON.stringify(message.inspectionOwner)) return;
			pending.delete(id);
			entry.clear();
			if (message.error) entry.reject(new HistoireSdkError([
				"COLLECTION_FAILED",
				"INTERNAL_ERROR",
				"RATE_LIMITED",
				"INVALID_ARGUMENT",
				"INVALID_SELECTOR",
				"RESULT_TOO_LARGE",
				"CAPABILITY_UNAVAILABLE",
				"RUNTIME_CHANGED",
				"PREVIEW_NOT_READY",
				"CANCELLED",
				"TIMEOUT"
			].includes(message.error.code) ? message.error.code : "SOURCE_UNAVAILABLE", message.error.message ?? "Runtime operation failed"));
			else entry.resolve(Object.hasOwn(message, "result") ? message.result : message.summary !== void 0 ? message.summary : {
				definitions: message.definitions ?? [],
				error: null
			});
		},
		/** Observe/reject every old operation before publishing replacement readiness. */
		invalidate(code = "RUNTIME_CHANGED") {
			for (const entry of [...pending.values()]) entry.cancel(new HistoireSdkError(code, "Runtime owner changed"));
		}
	};
}
/** Runtime lifetime uses explicit canonical content equality, never metadata guesses. */
function createRuntimeRevisionOwner() {
	let epoch;
	let revision;
	let runtimeRevision;
	/** Read only the selected actor's canonical executable digest. */
	function digest(snapshot, target) {
		return snapshot.catalog.stories.find((story) => story.id === target.storyId)?.runtimeRevision;
	}
	return {
		/** Capture before navigation so boot messages belong to one source generation. */
		capture(snapshot, target) {
			epoch = snapshot.source?.epoch;
			revision = snapshot.source?.revision;
			runtimeRevision = digest(snapshot, target);
		},
		/** Equal explicit digests rebind unrelated source revisions without remounting the iframe. */
		changed(snapshot, target) {
			if (epoch !== snapshot.source?.epoch) return true;
			const nextDigest = digest(snapshot, target);
			if (revision === snapshot.source?.revision) return runtimeRevision !== nextDigest;
			if (!runtimeRevision || !nextDigest || runtimeRevision !== nextDigest) return true;
			revision = snapshot.source?.revision;
			return false;
		}
	};
}
/** Last rendered standalone content may remain visible while its actor loses all authority. */
function createStalePreview(iframe, standalone = false) {
	let retained = false;
	let lastGood;
	const tabIndex = iframe.tabIndex;
	/** Native inert prevents keyboard entry as well as pointer interaction with old content. */
	function suspend() {
		iframe.setAttribute("inert", "");
		iframe.setAttribute("aria-disabled", "true");
		iframe.tabIndex = -1;
		iframe.style.pointerEvents = "none";
		iframe.blur();
	}
	/** Explicit docs/deselection and unrelated failures cannot retain a removed actor. */
	function retain(snapshot, target) {
		if (!standalone || snapshot.selection !== null || !lastGood || !target || lastGood.sourceId !== snapshot.source?.sourceId || target.storyId !== lastGood.target.storyId || target.variantId !== lastGood.target.variantId) return false;
		if (!snapshot.diagnostics.some((diagnostic) => diagnostic.code === "COLLECTION_FAILED" && diagnostic.severity === "error" && (diagnostic.storyId === target.storyId || lastGood.relativePath !== void 0 && diagnostic.relativePath === lastGood.relativePath))) return false;
		retained = true;
		suspend();
		return true;
	}
	return {
		/** Retained pixels never imply a valid runtime document. */
		get retained() {
			return retained;
		},
		/** Capture metadata only after selected actor has actually rendered. */
		remember(snapshot, target) {
			const story = snapshot.catalog.stories.find((story) => story.id === target.storyId);
			if (snapshot.source && story) lastGood = {
				sourceId: snapshot.source.sourceId,
				target: { ...target },
				relativePath: story.relativePath
			};
		},
		retain,
		/** Replacement navigation restores input only after minting a fresh document owner. */
		restore() {
			retained = false;
			lastGood = void 0;
			iframe.removeAttribute("inert");
			iframe.removeAttribute("aria-disabled");
			iframe.tabIndex = tabIndex;
			iframe.style.pointerEvents = "";
		},
		/** Source publication aborts tests before publishing diagnostics; inspect its settled snapshot. */
		retireAfterCancellation(getSnapshot, target, active, finish) {
			suspend();
			queueMicrotask(() => {
				if (active()) finish(retain(getSnapshot(), target));
			});
		}
	};
}
/**
* Schedules isolated hidden runtime documents for in-book test execution.
*
* A document is deliberately never reused: story modules and suite hooks can
* retain mutable module state, so reuse would make parallel cases interfere.
*/
function createEmbedTestWorkers(options) {
	let active = true;
	let nextRun = 0;
	let runGeneration = 0;
	const workers = /* @__PURE__ */ new Map();
	/** Accepts only messages from the exact hidden document that owns the case. */
	function receive(event) {
		if (!active || event.origin !== window.location.origin || !event.data?.__histoire) return;
		const worker = workers.get(event.data.documentId);
		if (!worker || event.source !== worker.frame.contentWindow) return;
		if (event.data.storyId !== worker.target.storyId || event.data.variantId !== worker.target.variantId) return;
		if (event.data.type === "__histoire:variant-ready" && !worker.started) {
			worker.started = true;
			worker.frame.contentWindow?.postMessage({
				__histoire: true,
				type: RUN_TEST_CASE,
				documentId: worker.documentId,
				storyId: worker.target.storyId,
				variantId: worker.target.variantId,
				runId: worker.runId,
				definition: worker.definition
			}, window.location.origin);
			return;
		}
		if (event.data.type !== "__histoire:test-case-result" || event.data.runId !== worker.runId) return;
		if (event.data.definition?.id !== worker.definition.id || !event.data.summary) return;
		worker.finish(void 0, event.data.summary);
	}
	window.addEventListener("message", receive);
	/** Runs one definition after its sandbox has mounted the exact target. */
	function runCase(capture, definition) {
		const target = capture.target;
		if (!target?.storyId || !target.variantId) return Promise.reject(new HistoireSdkError("PREVIEW_NOT_READY", "Selected runtime unavailable"));
		const documentId = options.createDocumentId();
		const runId = `${documentId}:test:${++nextRun}`;
		const frame = options.container.ownerDocument.createElement("iframe");
		frame.setAttribute("aria-hidden", "true");
		frame.tabIndex = -1;
		frame.style.cssText = "position:absolute;width:1px;height:1px;border:0;opacity:0;pointer-events:none;";
		return new Promise((resolve, reject) => {
			let done = false;
			const timer = setTimeout(() => finish(new HistoireSdkError("TIMEOUT", "Test case runtime timed out")), options.timeoutMs);
			const abort = () => finish(new HistoireSdkError("CANCELLED", "Test run cancelled"));
			/** Releases the iframe and listeners before settling the scheduled case. */
			function finish(error, summary) {
				if (done) return;
				done = true;
				clearTimeout(timer);
				capture.signal.removeEventListener("abort", abort);
				workers.delete(documentId);
				frame.remove();
				if (error) reject(error);
				else resolve(summary);
			}
			const worker = {
				frame,
				documentId,
				definition,
				runId,
				target,
				started: false,
				finish
			};
			workers.set(documentId, worker);
			capture.signal.addEventListener("abort", abort, { once: true });
			if (capture.signal.aborted) {
				abort();
				return;
			}
			frame.src = options.createUrl(worker.target, documentId);
			options.container.append(frame);
		});
	}
	/** Runs collection-order cases with no more than the configured live frames. */
	async function run(capture, definitions) {
		if (!definitions.length) return mergeHistoireTestSummaries([]);
		const target = capture.target;
		if (!target?.storyId || !target.variantId) throw new HistoireSdkError("PREVIEW_NOT_READY", "Selected runtime unavailable");
		const summaries = [];
		const workerCount = Math.max(1, Math.min(options.maxWorkers, definitions.length));
		const generation = runGeneration;
		let nextDefinition = 0;
		/** Prevents a retired request from scheduling more documents after navigation. */
		function assertCurrentRun() {
			capture.signal.throwIfAborted();
			if (!active || generation !== runGeneration) throw new HistoireSdkError("RUNTIME_CHANGED", "Runtime document retired");
		}
		/** Claims the next case only after this worker's prior document is removed. */
		async function work() {
			while (nextDefinition < definitions.length) {
				assertCurrentRun();
				const index = nextDefinition++;
				const definition = definitions[index];
				try {
					summaries[index] = await runCase(capture, definition);
				} catch (error) {
					assertCurrentRun();
					summaries[index] = createFailedRunSummary(target.storyId, target.variantId, error);
				}
			}
		}
		await Promise.all(Array.from({ length: workerCount }, work));
		assertCurrentRun();
		return mergeHistoireTestSummaries(summaries);
	}
	/** Stops current hidden documents while keeping the pool usable after navigation. */
	function cancel() {
		runGeneration++;
		for (const worker of workers.values()) worker.finish(new HistoireSdkError("RUNTIME_CHANGED", "Runtime document retired"));
		workers.clear();
	}
	return {
		run,
		cancel,
		/** Cancelling a request or closing the visible runtime tears down only its hidden documents. */
		close() {
			if (!active) return;
			active = false;
			window.removeEventListener("message", receive);
			cancel();
		}
	};
}
/** Existing preview runner has no cooperative body abort; cancellation retires actual document. */
function createEmbedPreviewTests(requests, retire, runIsolated) {
	return { 
	/** Selection/document and runtime deadlines remain owned by existing sandbox adapter. */
async request(command, capture) {
		capture.signal.throwIfAborted();
		if (command === "tests.run" && runIsolated) return await runIsolated(capture);
		const abort = () => retire(capture);
		capture.signal.addEventListener("abort", abort, { once: true });
		try {
			const result = await requests.request(command === "tests.collect" ? COLLECT_TESTS : RUN_TESTS, { command }, capture);
			if (command === "tests.collect" && result.error) throw new HistoireSdkError("COLLECTION_FAILED", result.error.message ?? String(result.error));
			return result;
		} finally {
			capture.signal.removeEventListener("abort", abort);
		}
	} };
}
/** Existing same-origin story sandbox, owned by one parent-backed primary surface. */
function createEmbedRuntimeFrame(context) {
	const owner = createRuntimeDocumentOwner();
	const iframe = context.container.ownerDocument.createElement("iframe");
	context.container.style.cssText = "margin:0;width:100%;height:100%;overflow:auto;display:flex;align-items:flex-start;";
	iframe.title = "Histoire variant";
	iframe.style.cssText = "border:0;display:block;flex:none;max-width:100%;";
	const base = new URL(context.sourceBase ?? "./", window.location.href);
	const stalePreview = createStalePreview(iframe, context.standalone);
	const sourceOwner = createRuntimeRevisionOwner();
	let active = true;
	let retired = false;
	let eventCounter = 0;
	let selected = null;
	let inspection = {};
	let highlightGrants = {
		highlight: false,
		highlightLease: false,
		componentHighlight: false
	};
	const readyIds = /* @__PURE__ */ new Set();
	let states = /* @__PURE__ */ new Map();
	let viewports = [];
	let sandboxViewports = [];
	let appliedSettings;
	/** Wrapper scrolling/resize changes offsets even when child content stays fixed. */
	const layoutScheduler = createRuntimeLayoutScheduler(iframe, {
		active: () => active && !!owner.id,
		measure: measureLayout
	});
	const refreshLayout = layoutScheduler.refresh;
	const readiness = createRuntimeReadiness(context.descriptor.config.storyCollectTimeout ?? 3e4, fail);
	const requests = createRuntimeRequests(post, Math.max(context.descriptor.config.runTimeout ?? 3e5, context.descriptor.config.storyCollectTimeout ?? 3e4));
	const testWorkers = createEmbedTestWorkers({
		container: context.container,
		maxWorkers: context.descriptor.config.testMaxWorkers ?? 1,
		timeoutMs: context.descriptor.config.runTimeout ?? 3e5,
		createDocumentId: () => createRuntimeDocumentId(context.bridge.getOwner().mountId),
		createUrl: (target, documentId) => createTestWorkerUrl(base, target, documentId)
	});
	const loading = createRuntimeLoadRecovery(settings, () => active && !retired && owner.id && selected && context.standalone ? owner.selectionVersion : null, () => {
		requests.invalidate();
		states.clear();
		owner.select(selected, true);
		mounting(true);
		post({
			type: PREVIEW_SYNC,
			...selected,
			selectionVersion: owner.selectionVersion
		});
	}, () => post({
		type: PREVIEW_SYNC,
		...selected,
		selectionVersion: owner.selectionVersion
	}), {
		failed: () => !iframe.contentDocument,
		renavigate: () => {
			if (!active || retired || !owner.id) return;
			const src = iframe.src;
			loading.navigate();
			iframe.src = src;
		}
	});
	const channels = createEmbedHostChannels(context, () => ({
		id: owner.id,
		selected,
		ready: (id) => readyIds.has(id)
	}));
	const tests = createEmbedPreviewTests(requests, (capture) => {
		if (!active || capture.runtimeId !== owner.id) return;
		retired = true;
		retireRuntime("stale", true, false);
		stalePreview.retireAfterCancellation(() => context.session.getSnapshot(), selected, () => active, (keepFrame) => {
			retired = !keepFrame;
			if (!keepFrame) iframe.remove();
			publish("stale");
		});
	}, async (capture) => {
		const collected = await requests.request(COLLECT_TESTS, { command: "tests.collect" }, capture);
		if (collected.error) throw new HistoireSdkError("COLLECTION_FAILED", collected.error.message ?? String(collected.error));
		return await testWorkers.run(capture, collected.definitions ?? []);
	});
	/** Sandbox remains same-origin with wrapper; outer cross-origin bridge stays separate. */
	function post(message) {
		if (active && owner.id) iframe.contentWindow?.postMessage({
			__histoire: true,
			...message,
			documentId: owner.id
		}, window.location.origin);
	}
	/** Portable runtime status aliases currently selected visible content cell. */
	function snapshot(status) {
		return {
			status,
			mountId: context.bridge.getOwner().mountId,
			runtimeId: owner.id,
			viewports,
			viewport: viewports.find((viewport) => viewport.target.variantId === selected?.variantId) ?? null,
			...status === "ready" ? { inspection } : {}
		};
	}
	/** Runtime identity transitions reach parent before state/layout of replacement. */
	function publish(status) {
		const runtime = snapshot(status);
		layoutScheduler.reset();
		context.bridge.post("readiness.changed", { runtime }, {
			runtimeId: owner.id ?? void 0,
			target: selected ?? void 0
		});
		return runtime;
	}
	/** Selected actor must acknowledge before requests resume. */
	function mounting(retainPending = false) {
		readyIds.clear();
		inspection = {};
		readiness.reset(retainPending);
		publish("mounting");
	}
	/** Only selected runtime state is host mirror. */
	function publishState() {
		const value = selected?.variantId ? states.get(selected.variantId) : void 0;
		if (!value || !selected || !owner.id || !readyIds.has(selected.variantId)) return;
		const state = {
			target: selected,
			runtimeId: owner.id,
			value
		};
		context.bridge.post("state.changed", state, {
			runtimeId: owner.id,
			target: selected
		});
	}
	/** Map sandbox viewports into host coordinates; unchanged results are not republished. */
	function measureLayout() {
		if (!owner.id) return;
		const runtimeId = owner.id;
		const target = selected;
		const rect = iframe.getBoundingClientRect();
		viewports = iframe.clientWidth && iframe.clientHeight ? sandboxViewports.filter((viewport) => readyIds.has(viewport.target.variantId)).map((viewport) => mapRuntimeViewport(viewport, rect, {
			width: iframe.clientWidth,
			height: iframe.clientHeight
		}, {
			x: 0,
			y: 0,
			width: window.innerWidth,
			height: window.innerHeight
		})).filter(Boolean) : [];
		const published = viewports;
		return {
			key: JSON.stringify([
				runtimeId,
				target,
				published
			]),
			post: () => context.bridge.post("layout.changed", { viewports: published }, {
				runtimeId,
				target
			})
		};
	}
	/** Logical responsive dimensions belong to actual sandbox; `force` resends unchanged settings. */
	function settings(force = true) {
		const value = context.session.getSnapshot().settings;
		if (!force && appliedSettings?.settings === value && appliedSettings.document === owner.id) return;
		appliedSettings = {
			settings: value,
			document: owner.id
		};
		const width = value.rotate && value.responsiveHeight ? value.responsiveHeight : value.responsiveWidth;
		const height = value.rotate ? value.responsiveWidth : value.responsiveHeight;
		iframe.style.width = `${width}px`;
		iframe.style.height = height ? `${height}px` : "100%";
		iframe.style.minHeight = height ? "" : "240px";
		post({
			type: PREVIEW_SETTINGS_SYNC,
			settings: value
		});
	}
	/** Revoke document, requests and channels before retaining pixels or removing DOM. */
	function retireRuntime(status, keepFrame = false, publishNow = true) {
		if (keepFrame && owner.id && selected) post({
			type: RUNTIME_REQUEST,
			command: "inspection.revoke",
			payload: {
				highlight: false,
				highlightLease: false,
				componentHighlight: false
			},
			...selected
		});
		testWorkers.cancel();
		requests.invalidate(status === "stale" ? "PREVIEW_NOT_READY" : "RUNTIME_CHANGED");
		readiness.retire("Runtime document retired");
		channels.close();
		owner.close();
		readyIds.clear();
		states.clear();
		viewports = [];
		sandboxViewports = [];
		if (!keepFrame) {
			iframe.remove();
			stalePreview.restore();
		}
		if (status === "absent") selected = null;
		if (publishNow) publish(status);
	}
	/** Mount override first, then the story layout, then the project default; embeds draw no aligners. */
	function embedPadding(target) {
		const story = context.session.getSnapshot().catalog.stories.find((item) => item.id === target.storyId);
		return context.padding ?? story?.layout?.padding ?? context.descriptor.framePadding ?? 0;
	}
	/** New document minted before assigning src; WindowProxy equality cannot resurrect predecessor. */
	function navigate(target) {
		requests.invalidate();
		readiness.retire("Runtime document replaced");
		selected = target;
		sourceOwner.capture(context.session.getSnapshot(), target);
		owner.replace(createRuntimeDocumentId(context.bridge.getOwner().mountId), target);
		loading.navigate();
		stalePreview.restore();
		states = /* @__PURE__ */ new Map();
		viewports = [];
		sandboxViewports = [];
		mounting();
		iframe.src = createRuntimeFrameUrl(base, {
			target,
			documentId: owner.id,
			selectionVersion: owner.selectionVersion,
			standalone: context.standalone,
			padding: embedPadding(target)
		});
		if (!iframe.isConnected) context.container.append(iframe);
		settings();
	}
	/** Failed mount settles ready promptly while preserving explicit teardown ownership. */
	function fail(error) {
		if (!active || !owner.id) return;
		requests.invalidate("PREVIEW_NOT_READY");
		publish("failed");
		readiness.fail(error);
	}
	/** Session intent drives existing runtime; no router or independent controller. */
	function synchronize() {
		if (!active || retired) return;
		const snapshot = context.session.getSnapshot();
		const grants = {
			highlight: snapshot.inspection?.highlight?.available === true,
			highlightLease: snapshot.inspection?.highlightLease?.available === true,
			componentHighlight: snapshot.inspection?.componentHighlight?.available === true
		};
		if (owner.id && selected && (highlightGrants.highlight && !grants.highlight || highlightGrants.highlightLease && !grants.highlightLease || highlightGrants.componentHighlight && !grants.componentHighlight)) post({
			type: RUNTIME_REQUEST,
			command: "inspection.revoke",
			payload: grants,
			...selected
		});
		highlightGrants = grants;
		const target = snapshot.selection;
		if (!target?.variantId) {
			const retained = stalePreview.retained;
			const keepFrame = stalePreview.retain(context.session.getSnapshot(), selected);
			if (owner.id || retained && !keepFrame) retireRuntime(keepFrame ? "stale" : "absent", keepFrame);
			return;
		}
		if (!owner.id || target.storyId !== selected?.storyId || !context.standalone && target.variantId !== selected?.variantId || sourceOwner.changed(context.session.getSnapshot(), target)) navigate(target);
		else if (target.variantId !== selected?.variantId) {
			requests.invalidate();
			selected = target;
			owner.select(target);
			mounting();
			post({
				type: PREVIEW_SYNC,
				...target,
				selectionVersion: owner.selectionVersion
			});
		}
		settings(false);
	}
	/** Both origin/frame and parent-minted document checked before every reply/event. */
	function receive(event) {
		if (!active || !owner.id || event.source !== iframe.contentWindow || event.origin !== window.location.origin || !event.data?.__histoire) return;
		const message = event.data;
		if (message.documentId !== owner.id) return;
		if (context.standalone && message.selectionVersion !== owner.selectionVersion) {
			if (message.type === "__histoire:variant-ready" && message.variantId === selected?.variantId) loading.missed();
			return;
		}
		if (message.type === "__histoire:runtime-failed") {
			fail(new HistoireSdkError("PREVIEW_NOT_READY", message.error?.message ?? "Story mount failed"));
			return;
		}
		if (!owner.accepts(message, [
			"__histoire:runtime-layout",
			"__histoire:state-sync",
			"__histoire:variant-ready",
			"__histoire:event",
			"__histoire:host-channel",
			"__histoire:runtime-result"
		].includes(message.type))) return;
		if ((message.type === "__histoire:state-sync" || message.type === "__histoire:variant-ready") && !context.session.getSnapshot().catalog.stories.some((story) => story.id === message.storyId && story.variants.some((variant) => variant.id === message.variantId))) return;
		if (message.type === "__histoire:host-channel") channels.receive(message);
		else if (message.type === "__histoire:state-sync") {
			try {
				const state = {
					target: {
						storyId: message.storyId,
						variantId: message.variantId
					},
					runtimeId: owner.id,
					value: message.state
				};
				validateWireValue(state, {
					kind: "event",
					name: "state.changed"
				});
				validateHistoireStateSnapshot(state);
			} catch {
				return;
			}
			states.set(message.variantId, message.state);
			publishState();
		} else if (message.type === "__histoire:variant-ready") {
			readyIds.add(message.variantId);
			refreshLayout();
			if (message.variantId === selected?.variantId) {
				try {
					inspection = validateInspectionCapabilities(message.inspectionCapabilities ?? {});
				} catch {
					inspection = {};
				}
				loading.restored();
				stalePreview.remember(context.session.getSnapshot(), selected);
				const runtime = publish("ready");
				publishState();
				readiness.ready(runtime);
			}
		} else if (message.type === "histoire:inspection-capabilities" && message.variantId === selected?.variantId && readyIds.has(message.variantId)) {
			try {
				inspection = validateInspectionCapabilities(message.inspectionCapabilities);
			} catch {
				inspection = {};
			}
			publish("ready");
		} else if (message.type === "__histoire:runtime-layout") {
			try {
				validateWireValue({ viewports: message.viewports }, {
					kind: "event",
					name: "layout.changed"
				});
				validateHistoireViewports(message.viewports);
			} catch {
				return;
			}
			sandboxViewports = message.viewports.filter((viewport) => viewport.target.storyId === selected?.storyId && context.session.getSnapshot().catalog?.stories.some((story) => story.id === viewport.target.storyId && story.variants.some((variant) => variant.id === viewport.target.variantId)));
			refreshLayout();
		} else if ([
			"__histoire:runtime-result",
			"__histoire:test-definitions",
			"__histoire:test-result"
		].includes(message.type)) requests.receive(message);
		else if (message.type === "__histoire:event" && readyIds.has(message.variantId)) {
			const target = {
				storyId: message.storyId,
				variantId: message.variantId
			};
			try {
				context.bridge.post("events.appended", { items: [{
					sequence: ++eventCounter,
					timestamp: Date.now(),
					target,
					runtimeId: owner.id,
					payload: message.event
				}] }, {
					runtimeId: owner.id,
					target: selected
				});
			} catch {
				context.bridge.post("events.appended", {
					items: [],
					droppedCount: 1
				}, {
					runtimeId: owner.id,
					target: selected
				});
			}
		} else if (message.type === "__histoire:runtime-focus" && typeof message.focused === "boolean" && (message.action === void 0 || message.action === "search" || message.action === "toggle-ui" || message.action === "show-ui")) context.bridge.post("focus.changed", {
			focused: message.focused,
			...message.action ? { action: message.action } : {}
		}, {
			runtimeId: owner.id,
			target: selected
		});
	}
	window.addEventListener("message", receive);
	iframe.addEventListener("load", loading.loaded);
	const resize = new ResizeObserver(refreshLayout);
	resize.observe(iframe);
	resize.observe(context.container);
	const unsubscribe = context.session.subscribe(synchronize);
	synchronize();
	return {
		/** Rejecting a late highlight result still releases its exact overlay. */
		cancelInspection(capture) {
			if (capture.requestId && capture.runtimeId === owner.id && active) cancelRuntimeInspection(post, capture, capture.requestId);
		},
		/** Empty/docs-only primary owns slot without executing modules. */
		get ready() {
			return owner.id ? readiness.promise : Promise.resolve();
		},
		/** Strict runtime methods; selection/settings return null acknowledgment. */
		async request(command, payload, capture) {
			capture.signal.throwIfAborted();
			if (command === "selection.select") synchronize();
			if (stalePreview.retained) throw new HistoireSdkError("PREVIEW_NOT_READY", "Variant is no longer active.");
			if (command === "selection.select") {
				if (owner.id) await readiness.promise;
				return null;
			}
			if (command === "settings.update") {
				settings();
				return null;
			}
			if (command === "events.clear") return null;
			const inspection = command.startsWith("inspection.");
			if (!owner.id || capture.runtimeId !== owner.id || capture.target?.storyId !== selected?.storyId || !inspection && capture.target?.variantId !== selected?.variantId) throw new HistoireSdkError("RUNTIME_CHANGED", "Runtime request owner changed");
			if (!capture.target?.variantId || !readyIds.has(capture.target.variantId)) throw new HistoireSdkError("PREVIEW_NOT_READY", "Runtime unavailable");
			if (command === "channel.post") channels.admit(payload);
			const result = command === "tests.collect" || command === "tests.run" ? await tests.request(command, capture) : await requests.request(RUNTIME_REQUEST, {
				command,
				payload
			}, capture);
			if (capture.runtimeId !== owner.id || !active || capture.target?.storyId !== selected?.storyId || !readyIds.has(capture.target?.variantId ?? "") || !inspection && capture.target?.variantId !== selected?.variantId) throw new HistoireSdkError("RUNTIME_CHANGED", "Runtime response owner changed");
			if (command.startsWith("state.")) return {
				target: capture.target,
				runtimeId: capture.runtimeId,
				value: result
			};
			if (command === "source.get") return {
				...payload,
				epoch: capture.epoch,
				revision: capture.revision,
				...result
			};
			return result;
		},
		/** Mark inactive before removing document and rejecting pending calls. */
		close() {
			if (!active) return;
			active = false;
			unsubscribe();
			retireRuntime("absent", false, false);
			testWorkers.close();
			window.removeEventListener("message", receive);
			layoutScheduler.close();
			resize.disconnect();
			iframe.removeEventListener("load", loading.loaded);
			loading.dispose();
			iframe.remove();
		}
	};
}
/** Registration imports metadata-safe adapter only; story modules execute after explicit mount. */
registerEmbedSurface("preview", (context) => createEmbedRuntimeFrame(context));
/** UI imports stay outside metadata graph; late construction remains teardown-observed. */
function createLazyEmbedSurface(context, load) {
	let view;
	let active = true;
	let cleanup;
	let closing;
	const acquisition = load();
	/** All readiness/unmount paths share cleanup, including late factory completion. */
	const closeInstance = (instance) => {
		cleanup ??= Promise.resolve().then(() => instance.close());
		cleanup.catch(() => {});
		return cleanup;
	};
	const ready = acquisition.then(async (instance) => {
		view = instance;
		if (!active || context.signal.aborted) {
			await closeInstance(instance);
			return;
		}
		return view.ready;
	});
	ready.catch(() => {});
	return {
		ready,
		/** Validated view-only publications remain scoped to owning document. */
		publication: (event) => {
			if (active) view?.publication?.(event);
		},
		/** Await same acquired view, retaining caller/source lifetime through finite dispatch. */
		async request(command, payload, capture) {
			capture.signal.throwIfAborted();
			const instance = await acquisition;
			capture.signal.throwIfAborted();
			if (!active || context.signal.aborted) throw new HistoireSdkError("RUNTIME_CHANGED", "Surface detached");
			if (!instance.request) throw new HistoireSdkError("CAPABILITY_UNAVAILABLE", "Surface has no runtime dispatcher");
			const result = await instance.request(command, payload, capture);
			capture.signal.throwIfAborted();
			if (!active || context.signal.aborted) throw new HistoireSdkError("RUNTIME_CHANGED", "Surface detached during dispatch");
			return result;
		},
		/** Join acquisition and resource cleanup without waiting for story readiness. */
		close() {
			active = false;
			closing ??= acquisition.then(closeInstance, () => {});
			closing.catch(() => {});
			return closing;
		}
	};
}
/** Metadata bootstrap registers names only; UI module loads on explicit mount. */
registerEmbedSurface("tests", (context) => createLazyEmbedSurface(context, async () => {
	const { createEmbedTestsView } = await globalThis["__vitest_browser_runner__"].wrapDynamicImport(() => __vitePreload(() => import("./tests-view-C874iurL-BQvV3bea.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8])));
	context.signal.throwIfAborted();
	return createEmbedTestsView(context);
}));
/** Registration remains metadata-safe; Vue/control code loads only for explicit surface. */
registerEmbedSurface("controls", (context) => createLazyEmbedSurface(context, () => globalThis["__vitest_browser_runner__"].wrapDynamicImport(() => __vitePreload(() => import("./controls-view-Bb8NILms-DHc7zK-j.js"), __vite__mapDeps([9,4,1,2,3,5,6,7,10,11]))).then((module) => {
	context.signal.throwIfAborted();
	return module.createEmbedControlsView(context);
})));
/** Registration is data-only; native UI/heavy content dependencies load only explicit mount. */
for (const surface of ["docs", "source"]) registerEmbedSurface(surface, (context) => createLazyEmbedSurface(context, async () => {
	const module = await globalThis["__vitest_browser_runner__"].wrapDynamicImport(() => __vitePreload(() => import("./content-view-Bt49IYEM-B-Dm9NHP.js"), __vite__mapDeps([12,1,2,3,4,5,6,7])));
	if (context.signal.aborted) throw context.signal.reason;
	return module.createEmbedContentView(context, surface);
}));
/** Register names only; metadata connection never imports Vue panels or story modules. */
for (const surface of [
	"tree",
	"search",
	"toolbar",
	"events"
]) registerEmbedSurface(surface, (context) => createLazyEmbedSurface(context, async () => {
	const { createEmbedNavigationView } = await globalThis["__vitest_browser_runner__"].wrapDynamicImport(() => __vitePreload(() => import("./navigation-view-CUcmiKMz-B3ElFeIF.js"), __vite__mapDeps([13,1,2,3,4,5,6,7])));
	context.signal.throwIfAborted();
	return createEmbedNavigationView(context, surface);
}));
/** Explorer imports reusable Vue only when explicitly mounted, never metadata access. */
registerEmbedSurface("explorer", (context) => createLazyEmbedSurface(context, async () => {
	const module = await globalThis["__vitest_browser_runner__"].wrapDynamicImport(() => __vitePreload(() => import("./explorer-view-C1uuJQpX-Ck5qqo8y.js"), __vite__mapDeps([14,1,2,3,4,5,6,15,16,7,17])));
	context.signal.throwIfAborted();
	return module.createEmbedExplorerView(context);
}));
/** Local metadata projection shares catalog/content services with opt-in external embeddings. */
function createStandaloneSession(options) {
	const runtimeBase = new URL(options.url);
	if (options.matrix) runtimeBase.searchParams.set("matrix", "true");
	if (options.nativeScroll) runtimeBase.searchParams.set("nativeScroll", "true");
	return createHistoireSessionWithAdapters({ url: options.url }, {
		connect: async ({ signal }) => createEmbedSourceConnection({
			url: options.url,
			descriptor: await options.loadDescriptor(),
			actionBase: "__histoire/local/",
			signal,
			subscribe: options.subscribe
		}),
		mount: (context) => mountLocalHistoireSurface(context, runtimeBase.href, true)
	});
}
/** Reuse source/runtime adapters with isolated passive selection, state and events. */
function createCanvasReplicaSession(canonical, previewBase, options = {}) {
	const original = getAcceptedHistoireSessionDescriptor(canonical);
	const replica = createStandaloneSession({
		url: previewBase,
		matrix: options.matrix,
		nativeScroll: options.nativeScroll,
		loadDescriptor: async () => original,
		subscribe(listener) {
			const initial = canonical.getSnapshot();
			let generationStatus = initial.status;
			let generationSource = initial.source;
			return canonical.subscribe((snapshot) => {
				if (snapshot.status === generationStatus && snapshot.source === generationSource) return;
				generationStatus = snapshot.status;
				generationSource = snapshot.source;
				if (snapshot.status !== "ready" || !snapshot.source) listener(null);
				else listener(getAcceptedHistoireSessionDescriptor(canonical));
			});
		}
	});
	delegateHistoireStoryLinks(replica, canonical);
	return replica;
}
/**
* Acquire a session for one startup generation and finish only after restored host readiness.
* Every await is followed by a generation check: a newer `start` or a `release` retires this
* generation, and only the generation that still owns `session` disposes it on failure.
*/
async function startStoryFrameSession(context, version, signal) {
	const { options, runtime, targetSelector } = context;
	const isCurrentGeneration = () => !runtime.closing && version === runtime.generation;
	const readiness = createCanvasStartupReadiness(signal);
	let current;
	runtime.connected = false;
	targetSelector.invalidate();
	try {
		signal.throwIfAborted();
		runtime.stop();
		runtime.stopFocus();
		runtime.closeObserver();
		const previous = context.session.value;
		context.session.value = void 0;
		if (previous) await previous.dispose();
		signal.throwIfAborted();
		if (!isCurrentGeneration() || !options.container()) return;
		const propsOverride = options.propsOverride?.();
		current = createCanvasReplicaSession(options.canonical, options.previewBase(), {
			matrix: !!propsOverride,
			nativeScroll: !!options.viewport?.()
		});
		context.session.value = current;
		await waitForCanvasStartup(current.connect(), signal);
		if (!isCurrentGeneration()) return;
		runtime.connected = true;
		await waitForCanvasStartup(targetSelector.select(true, false), signal);
		const container = options.container();
		if (!isCurrentGeneration() || !container) return;
		const owner = current;
		const observer = !options.propsOverride?.() ? options.matrix?.registerRuntimeObserver() : void 0;
		runtime.closeObserver = () => observer?.close();
		runtime.stop = observeCanvasStartupRuntime({
			owner,
			canonical: options.canonical,
			state: options.propsOverride?.() ? void 0 : options.frameState,
			target: () => ({
				storyId: options.target().storyId,
				variantId: options.target().variantId
			}),
			document: () => options.container()?.querySelector("iframe")?.contentDocument,
			isCurrent: () => isCurrentGeneration() && context.session.value === owner,
			isStartupPending: () => context.status.value !== "ready",
			loading: context.loading,
			error(error) {
				context.fail(error);
				readiness.fail(error);
			},
			startupFailure: (error) => readiness.fail(error),
			ready(value) {
				observer?.capture(value);
				context.registerDocument(true);
				if (value.runtime.runtimeId && value.runtime.runtimeId !== runtime.overrideDocument) {
					runtime.overrideDocument = value.runtime.runtimeId;
					context.propsOverride.update();
				}
				context.publish("ready");
				readiness.ready();
			}
		});
		const mount = owner.mount(container, { surface: "preview" });
		runtime.stopFocus = subscribeHistoireMountEvents(mount, (event) => {
			if (!isCurrentGeneration() || context.session.value !== owner || event.event !== "focus.changed") return;
			const action = event.payload.action;
			if (action === "search") focusHistoireSearch(options.root());
			else if (action === "toggle-ui") requestHistoireUiToggle(options.root());
			else if (action === "show-ui") requestHistoireUiShow(options.root());
		});
		const intent = targetSelector.currentIntent();
		const mounted = mount.ready.catch((error) => {
			if (intent === targetSelector.currentIntent()) throw error;
		});
		await waitForCanvasStartup(new Promise((resolve, reject) => {
			readiness.promise.then(resolve, reject);
			mounted.catch(reject);
		}), signal);
	} catch (error) {
		readiness.fail(error);
		if (current && context.session.value === current) {
			runtime.stop();
			runtime.stop = () => {};
			runtime.stopFocus();
			runtime.stopFocus = () => {};
			runtime.closeObserver();
			runtime.closeObserver = () => {};
			context.session.value = void 0;
			runtime.connected = false;
			await current.dispose().catch(() => {});
		}
		if (!signal.aborted && isCurrentGeneration()) context.fail(error);
		throw error;
	} finally {
		readiness.dispose();
	}
}
/**
* Allocate one story frame: an isolated replica session mounted in `container`,
* started through the canvas startup coordinator unless the frame is a direct one
* (Single, native viewport, Matrix projection, or no coordinator).
*/
function acquireStoryFrame(options) {
	const session = shallowRef();
	const status = ref("loading");
	const state = {
		closing: false,
		generation: 0,
		connected: false,
		overrideDocument: "",
		stop() {},
		stopFocus() {},
		closeObserver() {}
	};
	let directController;
	let directStartup;
	let startupRequest;
	const targetSelector = createCanvasReplicaTargetSelector({
		activation: () => ({
			session: session.value,
			generation: state.generation,
			target: options.target(),
			connected: state.connected,
			closing: state.closing
		}),
		settings: options.settings,
		loading,
		fail
	});
	const propsOverride = createCanvasPropsOverrideController({
		frames: options.frames,
		frameId: options.frameId,
		projection: () => ({
			variantId: options.target().variantId,
			props: options.propsOverride?.()
		}),
		nextRequestId: createCanvasPropsRequestId(),
		fail
	});
	/** Publish iframe identity for finite measure and comment requests. */
	function registerDocument(available = false) {
		const entry = options.frames.getFrame(options.frameId());
		const iframe = options.container()?.querySelector("iframe");
		if (!entry || !iframe) return;
		iframe.setAttribute("data-test-id", "preview-iframe-passive");
		entry.iframe = iframe;
		entry.documentId = available ? new URL(iframe.src).searchParams.get("documentId") : null;
		entry.session = available ? session.value : void 0;
	}
	/** Publish one status after registry identity changed. */
	function publish(value, error) {
		status.value = value;
		options.onStatus?.(value, error);
	}
	/** Register loading geometry without granting runtime authority. */
	function loading() {
		registerDocument();
		publish("loading");
	}
	/** Keep failure local and release inspector/document authority. */
	function fail(error) {
		registerDocument();
		publish("error", error);
	}
	/** Run one owned startup generation; see story-frame-session.ts. */
	function startOwned(version, signal) {
		return startStoryFrameSession({
			options,
			runtime: state,
			session,
			status,
			targetSelector,
			propsOverride,
			registerDocument,
			loading,
			fail,
			publish
		}, version, signal);
	}
	/** Queue Grid/List acquisition; keep Single and Matrix lifetimes direct. */
	async function start() {
		startupRequest?.cancel();
		startupRequest = void 0;
		directController?.abort();
		const previousDirect = directStartup;
		const version = ++state.generation;
		loading();
		const startup = options.startup;
		if (!startup || !!options.propsOverride?.() || !!options.viewport?.() || options.arrangement() === "single") {
			const controller = new AbortController();
			directController = controller;
			const owned = (async () => {
				if (previousDirect) await previousDirect;
				if (state.closing || version !== state.generation) return;
				const release = options.propsOverride?.() ? await matrixSandboxBootGate.enter(controller.signal) : void 0;
				try {
					if (state.closing || version !== state.generation) return;
					await startOwned(version, controller.signal);
				} finally {
					release?.();
				}
			})().catch(() => {});
			directStartup = owned;
			await owned;
			if (directStartup === owned) directStartup = void 0;
			if (directController === controller) directController = void 0;
			return;
		}
		const request = startup.request(options.frameId(), async (signal) => {
			if (previousDirect) await previousDirect;
			signal.throwIfAborted();
			await startOwned(version, signal);
		});
		startupRequest = request;
		try {
			await request.completion;
		} catch {}
	}
	const scope = effectScope();
	scope.run(() => {
		watch(options.settings, () => {
			if (state.connected) session.value?.settings.update(options.settings()).catch(() => {});
		}, { deep: true });
		watch(() => [options.target().storyId, options.target().variantId], () => void targetSelector.select());
		watch(() => options.propsOverride?.(), propsOverride.update, { deep: true });
		useEventListener("message", propsOverride.receive);
	});
	/** End the lease; generation fencing retires every pending startup callback. */
	function release() {
		if (state.closing) return;
		startupRequest?.cancel();
		startupRequest = void 0;
		directController?.abort();
		directController = void 0;
		state.closing = true;
		state.generation++;
		state.stop();
		state.stopFocus();
		state.closeObserver();
		propsOverride.dispose();
		const entry = options.frames.getFrame(options.frameId());
		const container = options.container();
		if (entry?.iframe && container?.contains(entry.iframe)) {
			entry.iframe = null;
			entry.documentId = null;
			entry.session = void 0;
		}
		session.value?.dispose().catch(() => {});
		scope.stop();
	}
	/** Wait for current prop acknowledgement before dynamic code generation. */
	async function getSource() {
		await propsOverride.wait();
		if (!session.value || state.closing) throw new Error("Variant unavailable.");
		const target = options.target();
		return (await session.value.source.get({
			storyId: target.storyId,
			variantId: target.variantId,
			mode: "dynamic"
		})).body;
	}
	return {
		session: computed(() => session.value),
		ready: computed(() => status.value === "ready"),
		status: computed(() => status.value),
		start,
		wait: propsOverride.wait,
		getSource,
		release
	};
}
/** Observe intrinsic flow geometry while retaining one live story document. */
function observeCanvasContentSize(options) {
	const document = options.document;
	const window = document.defaultView;
	const root = [...document.querySelectorAll("[data-histoire-runtime-content]")].find((element) => element.dataset.histoireVariantId === options.variantId);
	if (!root || !window) return () => {};
	const style = document.createElement("style");
	style.dataset.histoireContentSizing = "";
	style.textContent = `
    html, body, #app { height: auto !important; min-height: 0 !important; }
    body { overflow: hidden !important; }
    #app { width: max-content; max-width: 16384px; }
    #app [data-histoire-runtime-content], #app .__histoire-render-story:not(.__histoire-render-custom-controls) {
      display: flow-root; width: max-content; max-width: 16384px;
      height: auto; min-height: 0; overflow: visible;
    }
  `;
	document.head.append(style);
	let active = true;
	let scheduled = 0;
	let previous;
	let passes = {
		width: 0,
		height: 0
	};
	let frozen = {
		width: false,
		height: false
	};
	/** CSS pixels round outwards and share existing custom viewport limits. */
	function bounded(value) {
		return Math.max(1, Math.min(16384, Math.ceil(Number.isFinite(value) ? value : 1)));
	}
	/** Measure the flow root, not document scroll extents that include overlays/old viewport. */
	function measure() {
		scheduled = 0;
		if (!active || !options.isCurrent() || !root?.isConnected) return;
		const rect = root.getBoundingClientRect();
		const size = {
			width: bounded(rect.width),
			height: bounded(rect.height)
		};
		for (const axis of ["width", "height"]) {
			if (previous && size[axis] !== previous[axis] && ++passes[axis] > 8) frozen[axis] = true;
			if (frozen[axis]) size[axis] = bounded(options.fallback[axis]);
		}
		if (previous?.width === size.width && previous.height === size.height) return;
		previous = size;
		options.publish(size);
		schedule();
	}
	/** Coalesce observer notifications, resetting feedback guards only for authored changes. */
	function schedule(external = false) {
		if (!active || !options.isCurrent()) return;
		if (external) {
			passes = {
				width: 0,
				height: 0
			};
			frozen = {
				width: false,
				height: false
			};
		}
		if (!scheduled) scheduled = window.requestAnimationFrame(measure);
	}
	const resize = new window.ResizeObserver(() => schedule());
	resize.observe(root);
	const mutation = new window.MutationObserver(() => schedule(true));
	mutation.observe(root, {
		childList: true,
		subtree: true,
		characterData: true,
		attributes: true
	});
	const external = () => schedule(true);
	root.addEventListener("load", external, true);
	document.fonts?.addEventListener("loadingdone", external);
	document.fonts?.ready.then(() => schedule(true));
	schedule(true);
	return () => {
		active = false;
		window.cancelAnimationFrame(scheduled);
		resize.disconnect();
		mutation.disconnect();
		root.removeEventListener("load", external, true);
		document.fonts?.removeEventListener("loadingdone", external);
		style.remove();
	};
}
/** Bind intrinsic measurement to restored replica ownership, including Matrix acknowledgement. */
function useCanvasContentSizing(options) {
	const key = computed(() => canvasContentKey(options.snapshot.value, options.target(), options.target().propsOverride));
	let stop = () => {};
	let generation = 0;
	let ownedDocument;
	let ownedIdentity = "";
	/** Repeated readiness publications must not replace an already-owned observer. */
	function refresh() {
		const target = options.target();
		const identity = options.canvas.autoFitContent && options.ready.value && key.value ? JSON.stringify([key.value, target.frameId]) : "";
		const document = options.container.value?.querySelector("iframe")?.contentDocument;
		if (identity === ownedIdentity && document === ownedDocument) return;
		stop();
		stop = () => {};
		const token = ++generation;
		ownedIdentity = identity;
		ownedDocument = document;
		if (!identity || !document) return;
		const capturedKey = key.value;
		const current = () => token === generation && options.canvas.autoFitContent && options.ready.value && options.container.value?.querySelector("iframe")?.contentDocument === document && key.value === capturedKey;
		options.wait().then(() => {
			if (!current()) return;
			const settings = options.canonical.getSnapshot().settings;
			stop = observeCanvasContentSize({
				document,
				variantId: target.variantId,
				fallback: {
					width: settings.rotate && settings.responsiveHeight ? settings.responsiveHeight : settings.responsiveWidth,
					height: settings.rotate ? settings.responsiveWidth : settings.responsiveHeight ?? 640
				},
				isCurrent: current,
				publish: (size) => options.canvas.contentSizes.set(target.frameId, capturedKey, size)
			});
		}).catch(() => {});
	}
	watch([
		key,
		options.ready,
		() => options.canvas.autoFitContent,
		() => options.target().frameId
	], refresh, { flush: "post" });
	onBeforeUnmount(() => {
		generation++;
		stop();
	});
	return {
		key,
		refresh,
		/** Current measured viewport is local to this replica, never canonical settings. */
		size: computed(() => options.canvas.autoFitContent ? options.canvas.contentSizes.get(options.target().frameId, key.value) : void 0)
	};
}
var _hoisted_1$1 = { class: "htw:relative htw:w-full htw:h-full" };
var _hoisted_2 = [
	"data-interactive",
	"aria-busy",
	"inert"
];
var CanvasReplicaPreview_default = /* @__PURE__ */ defineComponent({
	__name: "CanvasReplicaPreview",
	props: {
		frameId: {},
		interactive: { type: Boolean },
		storyId: {},
		variantId: {},
		previewBase: {},
		viewport: {},
		declaredSize: {},
		propsOverride: {}
	},
	emits: ["status"],
	setup(__props, { expose: __expose, emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const canonical = useHistoireSession();
		const context = useHistoireContext();
		const snapshot = useHistoireSnapshot();
		const store = useCanvasStore();
		const container = ref();
		const ready = ref(false);
		const contentSizing = useCanvasContentSizing({
			canvas: store,
			canonical,
			snapshot,
			container,
			ready,
			target: () => props,
			wait: () => frame.wait()
		});
		const frame = acquireStoryFrame({
			canonical,
			frames: useCanvasFrames(),
			frameState: useCanvasFrameState(),
			matrix: useMatrixStore(),
			startup: useCanvasStartupCoordinator(),
			frameId: () => props.frameId,
			target: () => ({
				storyId: props.storyId,
				variantId: props.variantId
			}),
			previewBase: () => props.previewBase,
			viewport: () => props.viewport,
			propsOverride: () => props.propsOverride,
			container: () => container.value,
			settings,
			arrangement: () => store.arrangement,
			root: () => context.root.value,
			onStatus: status
		});
		/** Apply canonical settings and frame-local presentation overrides. */
		function settings() {
			const value = snapshot.value.settings;
			const background = store.frameBackgrounds[props.frameId];
			const viewport = props.declaredSize ?? contentSizing.size.value ?? props.viewport;
			return {
				...value,
				...background ?? {},
				...viewport ? {
					responsiveWidth: viewport.width,
					responsiveHeight: viewport.height,
					rotate: false
				} : {}
			};
		}
		/** Measure restored content before announcing readiness to frame chrome. */
		function status(value, error) {
			ready.value = value === "ready";
			if (value === "ready") contentSizing.refresh();
			if (value === "error") emit("status", value, error);
			else emit("status", value);
		}
		onMounted(() => void frame.start());
		onBeforeUnmount(frame.release);
		__expose({
			container,
			retry: frame.start,
			getSource: frame.getSource
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$1, [createBaseVNode("div", {
				ref_key: "container",
				ref: container,
				class: "histoire-canvas-replica htw:data-[interactive=false]:[&_iframe]:pointer-events-none htw:group-data-[panning=true]/viewport:[&_iframe]:pointer-events-none htw:w-full htw:h-full htw:[color-scheme:normal]",
				"data-interactive": __props.interactive ?? true,
				"aria-busy": !ready.value,
				inert: !ready.value ? true : void 0
			}, null, 8, _hoisted_2)]);
		};
	}
});
/** Grid retains its existing vertical reserve for frame chrome. */
var GRID_FRAME_LABEL_RESERVE = 32;
/** Default rendered separation between neighboring grid frames. */
var GRID_FRAME_GAP = 24;
/** List keeps grid rhythm plus the requested extra variant separation. */
var LIST_FRAME_GAP = GRID_FRAME_GAP + 64;
/**
* Return `previous` when `next` describes identical geometry, otherwise `next`.
* Keeping array identity stops downstream watchers (visibility, measurement) from
* rerunning when a recomputation produced the same layout.
*/
function keepFrameLayouts(previous, next) {
	if (!previous || previous.length !== next.length) return next;
	for (let index = 0; index < next.length; index++) {
		const a = previous[index];
		const b = next[index];
		if (a.id !== b.id || a.x !== b.x || a.y !== b.y || a.width !== b.width || a.height !== b.height || a.bodyHeight !== b.bodyHeight || a.storyId !== b.storyId || a.variantId !== b.variantId) return next;
		const first = a.runtimeBounds;
		const second = b.runtimeBounds;
		if (first?.x !== second?.x || first?.y !== second?.y || first?.width !== second?.width || first?.height !== second?.height) return next;
	}
	return previous;
}
/** Lay out frames independently of their preview runtime and visibility. */
function layoutCanvasFrames(storyId, variantIds, size, arrange, columns = 3, chromeScale = 1) {
	const list = arrange === "list";
	const count = list ? 1 : Math.max(1, columns);
	const scale = Math.max(.1, chromeScale);
	const labelHeight = (list ? 28 : GRID_FRAME_LABEL_RESERVE) / scale;
	const gap = (list ? LIST_FRAME_GAP : GRID_FRAME_GAP) / scale;
	const sizes = variantIds.map((id) => typeof size === "function" ? size(id) : size);
	const widths = Array.from({ length: count }, () => 0);
	const heights = Array.from({ length: Math.ceil(variantIds.length / count) }, () => 0);
	sizes.forEach((size, index) => {
		widths[index % count] = Math.max(widths[index % count], size.width);
		const row = Math.floor(index / count);
		heights[row] = Math.max(heights[row], size.height);
	});
	const xs = canvasTrackOffsets(widths, GRID_FRAME_GAP / scale);
	const ys = canvasTrackOffsets(heights, labelHeight + gap);
	return variantIds.map((variantId, index) => {
		const column = index % count;
		const row = Math.floor(index / count);
		const x = xs[column];
		const y = ys[row];
		const { width, height } = sizes[index];
		const cardWidth = list ? width : widths[column];
		const bodyHeight = heights[row];
		return {
			id: getHistoireTargetKey({
				storyId,
				variantId
			}),
			storyId,
			variantId,
			x,
			y,
			width: cardWidth,
			height: bodyHeight + labelHeight,
			bodyHeight,
			runtimeBounds: cardWidth === width && bodyHeight === height ? void 0 : {
				x,
				y,
				width,
				height: height + labelHeight
			}
		};
	});
}
/** Accumulate unequal tracks once rather than summing preceding sizes for every cell. */
function canvasTrackOffsets(sizes, gap, start = 0) {
	let offset = start;
	return sizes.map((size) => {
		const value = offset;
		offset += size + gap;
		return value;
	});
}
/** Find complete canvas extent without measuring transformed DOM. */
function canvasFrameBounds(frames) {
	if (!frames.length) return {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	};
	const x = Math.min(...frames.map((frame) => frame.x));
	const y = Math.min(...frames.map((frame) => frame.y));
	return {
		x,
		y,
		width: Math.max(...frames.map((frame) => frame.x + frame.width)) - x,
		height: Math.max(...frames.map((frame) => frame.y + frame.height)) - y
	};
}
/**
* Return only intersecting frames; monotonic layout rows let binary search skip distant rows.
*/
function visibleCanvasFrames(frames, viewport) {
	if (!frames.length || viewport.width <= 0 || viewport.height <= 0) return [];
	const viewportBottom = viewport.y + viewport.height;
	let low = 0;
	let high = frames.length;
	while (low < high) {
		const middle = Math.floor((low + high) / 2);
		if (frames[middle].y + frames[middle].height <= viewport.y) low = middle + 1;
		else high = middle;
	}
	const start = low;
	high = frames.length;
	while (low < high) {
		const middle = Math.floor((low + high) / 2);
		if (frames[middle].y < viewportBottom) low = middle + 1;
		else high = middle;
	}
	const viewportRight = viewport.x + viewport.width;
	return frames.slice(start, low).filter((frame) => frame.y + frame.height > viewport.y && frame.x < viewportRight && frame.x + frame.width > viewport.x);
}
/** Calculate a frame's rendered area inside the actual viewport. */
function visibleArea(frame, viewport) {
	return Math.max(0, Math.min(frame.x + frame.width, viewport.x + viewport.width) - Math.max(frame.x, viewport.x)) * Math.max(0, Math.min(frame.y + frame.height, viewport.y + viewport.height) - Math.max(frame.y, viewport.y));
}
/** Admit selected frame first, then by visible content area, up to the live budget. */
function liveCanvasFrames(frames, viewport, budget, selected, margin = 160) {
	const limit = Math.max(1, Math.floor(Number.isFinite(budget) ? budget : 1));
	const selectedFrame = frames.find((frame) => frame.id === selected);
	const intersectsMargin = (frame) => frame.x + frame.width >= viewport.x - margin && frame.x <= viewport.x + viewport.width + margin && frame.y + frame.height >= viewport.y - margin && frame.y <= viewport.y + viewport.height + margin;
	const candidates = frames.flatMap((frame, index) => {
		const bounds = frame.runtimeBounds ?? frame;
		if (frame === selectedFrame || !intersectsMargin(bounds)) return [];
		return [{
			frame,
			index,
			area: visibleArea(bounds, viewport)
		}];
	}).sort((first, second) => second.area - first.area || first.index - second.index);
	return new Set([...selectedFrame ? [selectedFrame] : [], ...candidates.map((candidate) => candidate.frame)].slice(0, limit).map((frame) => frame.id));
}
/** Order only admitted startup targets by center distance from selected or first admitted anchor. */
function rankCanvasStartupFrames(frames, admittedFrameIds, selectedFrameId) {
	const layoutIndex = new Map(frames.map((frame, index) => [frame.id, index]));
	const byId = new Map(frames.map((frame) => [frame.id, frame]));
	const admitted = [...new Set(admittedFrameIds)].filter((id) => byId.has(id));
	if (!admitted.length) return [];
	const anchorId = selectedFrameId && admitted.includes(selectedFrameId) ? selectedFrameId : admitted[0];
	const anchor = byId.get(anchorId);
	const anchorBounds = anchor.runtimeBounds ?? anchor;
	const centerX = anchorBounds.x + anchorBounds.width / 2;
	const centerY = anchorBounds.y + anchorBounds.height / 2;
	const distances = new Map(admitted.map((id) => {
		const frame = byId.get(id);
		const bounds = frame.runtimeBounds ?? frame;
		const dx = bounds.x + bounds.width / 2 - centerX;
		const dy = bounds.y + bounds.height / 2 - centerY;
		return [id, dx * dx + dy * dy];
	}));
	return [anchorId, ...admitted.filter((id) => id !== anchorId).sort((first, second) => {
		return distances.get(first) - distances.get(second) || layoutIndex.get(first) - layoutIndex.get(second);
	})];
}
/** Detect keyboard equivalents of a browser context-menu request. */
function isFrameMenuShortcut(event) {
	return isContextMenuShortcut(event);
}
/** Capture frame identity through the shared menu path without selecting it. */
function openFrameMenu(menu, event, target) {
	menu?.open(event, target);
}
var _hoisted_1 = ["d"];
var GAP = 6;
/** Longest mark, kept inside the gutter. */
var MAX_LENGTH = 4;
var FramePaddingAligners_default = /* @__PURE__ */ defineComponent({
	__name: "FramePaddingAligners",
	props: {
		width: {},
		height: {},
		padding: {},
		background: {}
	},
	setup(__props) {
		const props = __props;
		const presets = usePresetConfigStore();
		const color = computed(() => getBackgroundContrastColor(props.background, presets?.backgroundPresets.value ?? []));
		/** Distance between a mark and the variant edge it extends. */
		const path = computed(() => {
			const length = Math.min(MAX_LENGTH, props.padding - GAP * 2);
			if (length < 2) return "";
			const left = Math.round(props.padding) + .5;
			const top = left;
			const right = Math.round(props.padding + props.width) - .5;
			const bottom = Math.round(props.padding + props.height) - .5;
			return [
				[
					left,
					top,
					-1,
					-1
				],
				[
					right,
					top,
					1,
					-1
				],
				[
					left,
					bottom,
					-1,
					1
				],
				[
					right,
					bottom,
					1,
					1
				]
			].map(([x, y, dx, dy]) => `M${x + dx * GAP} ${y}h${dx * length}M${x} ${y + dy * GAP}v${dy * length}`).join("");
		});
		return (_ctx, _cache) => {
			return path.value ? (openBlock(), createElementBlock("svg", {
				key: 0,
				class: "histoire-frame-aligners htw:absolute htw:inset-0 htw:size-full htw:pointer-events-none htw:text-text htw:opacity-15 htw:z-[1]",
				style: normalizeStyle({ color: color.value }),
				"aria-hidden": "true"
			}, [createBaseVNode("path", {
				d: path.value,
				fill: "none",
				stroke: "currentColor",
				"stroke-width": "1",
				"shape-rendering": "crispEdges"
			}, null, 8, _hoisted_1)], 4)) : createCommentVNode("", true);
		};
	}
});
/** Keep current previews during movement; rank the final viewport once input settles. */
function useCanvasFrameAdmission(options) {
	const live = shallowRef(/* @__PURE__ */ new Set());
	const timer = useTimeoutFn(refresh, 150, { immediate: false });
	/** Re-read current inputs instead of admitting frames captured before navigation. */
	function refresh() {
		timer.stop();
		const budget = options.budget();
		live.value = budget <= 0 ? /* @__PURE__ */ new Set() : liveCanvasFrames(options.frames(), options.viewport(), budget, options.selected());
	}
	watch([options.frames, options.viewport], () => {
		if (!options.moving()) timer.start();
	}, { flush: "sync" });
	watch(options.moving, (moving) => moving ? timer.stop() : refresh(), { flush: "sync" });
	watch([
		options.selected,
		options.budget,
		options.context
	], refresh, {
		immediate: true,
		flush: "sync"
	});
	return readonly(live);
}
/** Create the budget ledger of one mounted canvas viewport. */
function createCanvasFrameLedger(total) {
	const holds = shallowReactive(/* @__PURE__ */ new Map());
	const budget = computed(total);
	const reserved = computed(() => holds.size);
	const available = computed(() => Math.max(0, budget.value - reserved.value));
	/** Hold one slot for `owner`; see `CanvasFrameLedger.reserve`. */
	function reserve(owner) {
		const token = Symbol(owner);
		holds.set(owner, token);
		return () => {
			if (holds.get(owner) === token) holds.delete(owner);
		};
	}
	return {
		total: budget,
		reserved,
		available,
		reserve,
		tryReserve(owner, keep = 1) {
			return available.value + (holds.has(owner) ? 1 : 0) - 1 >= keep ? reserve(owner) : null;
		}
	};
}
var canvasFrameLedgerKey = Symbol("histoire-canvas-frame-ledger");
/** Provide the budget ledger for one CanvasViewport and its views. */
function provideCanvasFrameLedger(total) {
	const ledger = createCanvasFrameLedger(total);
	provide(canvasFrameLedgerKey, ledger);
	return ledger;
}
/** Hold `owner`'s slot while `active` is true; synchronous so admission never over-admits first. */
function holdCanvasFrameSlot(ledger, owner, active) {
	watch(active, (value, _, onCleanup) => {
		if (value) onCleanup(ledger.reserve(owner));
	}, {
		immediate: true,
		flush: "sync"
	});
}
/** Read the nearest viewport budget ledger. */
function useCanvasFrameLedger() {
	const ledger = inject(canvasFrameLedgerKey, void 0);
	if (!ledger) throw new Error("Canvas frame budget requires provideCanvasFrameLedger().");
	return ledger;
}
//#endregion
export { waitForCanvasStartup as A, useCanvasPointerPan as B, provideCanvasFrameLedger as C, useCanvasFrameAdmission as D, rankSearchMatches as E, provideCanvas as F, provideCanvasPointerPan as I, useCanvasFrameBackground as L, whenCanvasStartupIdle as M, zoomAroundPoint as N, useCanvasFrameLedger as O, createCanvasFrames as P, useCanvasFrameState as R, openFrameMenu as S, rankCanvasStartupFrames as T, useCanvasStore as V, isFrameMenuShortcut as _, canvasContentKey as a, matchSearchText as b, canvasToClient as c, clientToCanvas as d, createCanvasContentSizes as f, holdCanvasFrameSlot as g, fitCanvas as h, acquireStoryFrame as i, wheelZoom as j, visibleCanvasFrames as k, canvasTrackOffsets as l, createStandaloneSession as m, CanvasReplicaPreview_default as n, canvasContentRect as o, createCanvasStartupReadiness as p, FramePaddingAligners_default as r, canvasFrameBounds as s, CanvasLoadingIndicator_default as t, clampZoom as u, keepFrameLayouts as v, provideCanvasStartupCoordinator as w, observeCanvasStartupRuntime as x, layoutCanvasFrames as y, useCanvasFrames as z };
