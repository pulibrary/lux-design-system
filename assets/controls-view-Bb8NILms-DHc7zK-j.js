import { y as getControlsAppearance } from "./controls-DpdwHd4q-B-vQPCyU.js";
import { Al as mapRuntimeViewport, Kl as validateHistoireStateSnapshot, Vl as validateBridgeEventPayload, qc as HistoireSdkError } from "./vendor-Dus3wX5f.js";import { PREVIEW_SETTINGS_SYNC, CONTROLS_OVERLAY_REFRESH, CONTROLS_APPEARANCE, CONTROLS_OVERLAY_RESULT, createControlsStateRevision, STATE_SYNC } from "./dist-AS4Ta3cT.js";import { h, createApp, shallowRef, nextTick } from "./b-vue--8DWN1iH.js";
import { _ as StatePresets, o as HistoireControlsOverlayHost, t as GenericControls } from "./extensions-D4ZHok30-y7eVFxLk.js";
import { n as HistoireProvider } from "./src-BC3l2JoZ-BAfEMnCh.js";
import { r as createRuntimeDocumentOwner, t as createControlsReplicaUrl } from "./sandbox-urls-CuQBgEaX-Djm6CBVG.js";
import { t as isColorSchemeDark } from "./color-scheme-ObabOKRB-CTddHrox.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/controls-view-Bb8NILms.js
/**
* Same-origin custom controls replica; all edits resolve through canonical parent runtime.
* Select and tooltip overlays go to `localOverlay` when given, so the surface document draws them itself;
* without it they are published to the embedding host, which must render them (native `HistoireControls` does).
*/
function createEmbedControlsReplica(context, changed, localOverlay) {
	const window = context.container.ownerDocument.defaultView;
	const owner = createRuntimeDocumentOwner();
	const iframe = context.container.ownerDocument.createElement("iframe");
	iframe.title = "Histoire custom controls";
	iframe.style.cssText = "border:0;display:block;width:100%;height:32px;";
	let active = true;
	let ready = false;
	let hasControls = false;
	let height = 32;
	let documentCounter = 0;
	let appearanceRevision = 0;
	let canonicalId = null;
	let pendingEdits = 0;
	let controlsRevision = createControlsStateRevision();
	let currentOverlay = null;
	const retiredOverlays = /* @__PURE__ */ new Set();
	let deadline;
	let resolveReady;
	let rejectReady;
	const readiness = new Promise((resolve, reject) => {
		resolveReady = resolve;
		rejectReady = reject;
	});
	readiness.catch(() => {});
	/** Primary selection/document must still match after every asynchronous edit. */
	function current() {
		if (!active) return false;
		const snapshot = context.session.getSnapshot();
		return snapshot.runtime.status === "ready" && snapshot.runtime.runtimeId === canonicalId && snapshot.selection?.storyId === owner.target?.storyId && snapshot.selection?.variantId === owner.target?.variantId;
	}
	/** Source wrapper remains only same-origin authority for this replica document. */
	function post(payload) {
		if (active && owner.id) iframe.contentWindow?.postMessage({
			__histoire: true,
			...owner.target,
			...payload,
			documentId: owner.id
		}, window.location.origin);
	}
	/** Outer traffic binds canonical primary runtime plus controls mount; replica never claims state. */
	function publish(event, payload) {
		if (current()) context.bridge.post(event, payload, {
			runtimeId: canonicalId,
			target: owner.target
		});
	}
	/** Same portable geometry composes sandbox-to-wrapper before SDK adds outer frame scale. */
	function refreshOverlay(event = "overlay.update") {
		/** Overlay traffic goes to the local renderer when one exists, otherwise to the embedding host. */
		const emit = (name, payload) => localOverlay && current() ? localOverlay(name, payload) : publish(name, payload);
		const value = currentOverlay;
		if (!value?.overlay || !current()) return;
		const anchor = mapRuntimeViewport({
			...value.anchor,
			target: owner.target,
			visibleRect: value.anchor,
			scale: 1
		}, iframe.getBoundingClientRect(), {
			width: iframe.clientWidth || 1,
			height: iframe.clientHeight || 1
		}, {
			x: 0,
			y: 0,
			width: window.innerWidth,
			height: window.innerHeight
		});
		emit(anchor ? event : "overlay.close", anchor ? {
			id: value.id,
			anchor: anchor.visibleRect,
			overlay: value.overlay
		} : { id: value.id });
	}
	/** Bounded resolved identities cannot be reopened by delayed same-document updates. */
	function retireOverlay(id) {
		retiredOverlays.add(id);
		if (retiredOverlays.size > 1e3) retiredOverlays.delete(retiredOverlays.values().next().value);
	}
	/** Ask child to remeasure only on host movement, avoiding publication echo loop. */
	function requestOverlayRefresh() {
		refreshOverlay();
		if (currentOverlay) post({
			type: CONTROLS_OVERLAY_REFRESH,
			id: currentOverlay.id
		});
	}
	/** Read owning panel after its queued Vue render, never from previous theme's DOM. */
	function synchronizeAppearance(dark) {
		const documentId = owner.id;
		const revision = ++appearanceRevision;
		queueMicrotask(() => {
			if (!current() || owner.id !== documentId || appearanceRevision !== revision) return;
			post({
				type: CONTROLS_APPEARANCE,
				appearance: getControlsAppearance(context.container, dark, context.descriptor.config?.theme.colors)
			});
		});
	}
	/** Source-local panel styling and host-owned runtime settings reach replica explicitly. */
	function synchronize() {
		if (!active) return;
		const snapshot = context.session.getSnapshot();
		if (snapshot.runtime.status !== "ready" || !snapshot.selection?.variantId) {
			owner.close();
			canonicalId = null;
			ready = false;
			pendingEdits = 0;
			controlsRevision = createControlsStateRevision();
			currentOverlay = null;
			retiredOverlays.clear();
			iframe.remove();
			changed(false, 0);
			resolveReady();
			return;
		}
		if (canonicalId !== snapshot.runtime.runtimeId || owner.target?.storyId !== snapshot.selection.storyId || owner.target.variantId !== snapshot.selection.variantId) {
			currentOverlay = null;
			retiredOverlays.clear();
			ready = false;
			pendingEdits = 0;
			controlsRevision = createControlsStateRevision();
			hasControls = false;
			height = 32;
			canonicalId = snapshot.runtime.runtimeId;
			const documentId = `${context.bridge.getOwner().mountId}:controls:${++documentCounter}`;
			owner.replace(documentId, snapshot.selection);
			clearTimeout(deadline);
			if (snapshot.catalog.stories.find((item) => item.id === snapshot.selection.storyId)?.hasCustomControls === false) {
				iframe.remove();
				ready = true;
				changed(false, 0);
				publish("controls.height", {
					height: 0,
					hasControls: false
				});
				resolveReady();
				return;
			}
			iframe.src = createControlsReplicaUrl(context.sourceBase ?? window.location.href, snapshot.selection, documentId);
			context.container.append(iframe);
			context.bridge.post("readiness.changed", { runtime: {
				...snapshot.runtime,
				mountId: context.bridge.getOwner().mountId
			} }, {
				runtimeId: canonicalId,
				target: owner.target
			});
			deadline = setTimeout(() => {
				if (current() && !ready) rejectReady(new HistoireSdkError("TIMEOUT", "Controls replica readiness timed out"));
			}, context.descriptor.config?.storyCollectTimeout ?? 3e4);
		}
		post({
			type: PREVIEW_SETTINGS_SYNC,
			settings: snapshot.settings
		});
		synchronizeAppearance(isColorSchemeDark(snapshot.settings.colorScheme, window));
		if (ready && pendingEdits === 0 && snapshot.state?.runtimeId === canonicalId) post({
			type: STATE_SYNC,
			state: snapshot.state.value,
			controlsRevision: controlsRevision.current
		});
	}
	/** Marker, exact frame, origin and document identity checked before any payload. */
	function receive(event) {
		const value = event.data;
		if (!current() || event.source !== iframe.contentWindow || event.origin !== window.location.origin || !value?.__histoire || value.documentId !== owner.id) return;
		if (value.type === "__histoire:runtime-failed") {
			rejectReady(new HistoireSdkError("PREVIEW_NOT_READY", value.error?.message ?? "Controls replica failed"));
			return;
		}
		if (!owner.accepts(value)) return;
		if (value.type === "__histoire:controls-ready") {
			ready = true;
			hasControls = value.hasControls === true;
			clearTimeout(deadline);
			changed(hasControls, hasControls ? height : 0);
			publish("controls.height", {
				height: hasControls ? height : 0,
				hasControls
			});
			synchronize();
			resolveReady();
		} else if (value.type === "__histoire:controls-resize" && Number.isFinite(value.height) && value.height >= 0) {
			height = Math.ceil(value.height);
			iframe.style.height = `${height}px`;
			changed(hasControls, hasControls ? height : 0);
			publish("controls.height", {
				height: hasControls ? height : 0,
				hasControls
			});
			requestOverlayRefresh();
		} else if (value.type === "__histoire:state-sync" && ready) try {
			validateHistoireStateSnapshot({
				target: owner.target,
				runtimeId: canonicalId,
				value: value.state
			});
			if (!controlsRevision.receive(value.controlsRevision)) return;
			const { _hPropDefs: _definitions, ...patch } = value.state;
			const captured = owner.id;
			pendingEdits++;
			Promise.resolve().then(() => {
				if (!current() || owner.id !== captured) throw new HistoireSdkError("RUNTIME_CHANGED", "Controls edit owner changed");
				return context.session.state.patch(patch);
			}).catch(() => {}).finally(() => {
				if (current() && owner.id === captured) {
					pendingEdits--;
					synchronize();
				}
			});
		} catch {}
		else if (value.type === "__histoire:controls-overlay") {
			try {
				validateBridgeEventPayload(value.overlay === null ? "overlay.close" : "overlay.open", value.overlay === null ? { id: value.id } : {
					id: value.id,
					anchor: value.anchor,
					overlay: value.overlay
				});
			} catch {
				return;
			}
			if (retiredOverlays.has(value.id)) return;
			if (!value.overlay) {
				retireOverlay(value.id);
				if (currentOverlay?.id === value.id) currentOverlay = null;
				if (localOverlay && current()) localOverlay("overlay.close", { id: value.id });
				else publish("overlay.close", { id: value.id });
				return;
			}
			const opening = currentOverlay?.id !== value.id;
			currentOverlay = value;
			refreshOverlay(opening ? "overlay.open" : "overlay.update");
		} else if (value.type === "__histoire:controls-focus" && ["next", "previous"].includes(value.direction)) publish("focus.changed", {
			focused: false,
			direction: value.direction
		});
	}
	/** Only the current opaque overlay identity resolves; the callback itself stays inside the sandbox. */
	function resolveOverlay(value) {
		if (currentOverlay?.id !== value.id) return;
		retireOverlay(value.id);
		currentOverlay = null;
		post({
			type: CONTROLS_OVERLAY_RESULT,
			...value
		});
	}
	let off = () => {};
	let resize;
	/** Register reverse unwind before subscriptions or observers can throw during startup. */
	function close() {
		if (!active) return;
		active = false;
		owner.close();
		currentOverlay = null;
		retiredOverlays.clear();
		clearTimeout(deadline);
		rejectReady(new HistoireSdkError("RUNTIME_CHANGED", "Controls replica detached"));
		try {
			off();
		} finally {
			resize?.disconnect();
			window.removeEventListener("message", receive);
			window.removeEventListener("resize", requestOverlayRefresh);
			context.container.ownerDocument.removeEventListener("scroll", requestOverlayRefresh, true);
			iframe.removeEventListener("load", synchronize);
			iframe.remove();
		}
	}
	try {
		off = context.session.subscribe(synchronize);
		window.addEventListener("message", receive);
		window.addEventListener("resize", requestOverlayRefresh);
		context.container.ownerDocument.addEventListener("scroll", requestOverlayRefresh, true);
		iframe.addEventListener("load", synchronize);
		resize = new ResizeObserver(requestOverlayRefresh);
		resize.observe(context.container);
		synchronize();
	} catch (error) {
		close();
		throw error;
	}
	return {
		ready: readiness,
		/** Resolve only current opaque ID and current replica; callback remains inside sandbox. */
		publication(event) {
			const value = event.payload;
			if (!current() || event.event !== "overlay.result" || event.runtimeId !== canonicalId || event.target?.storyId !== owner.target?.storyId || event.target?.variantId !== owner.target?.variantId) return;
			resolveOverlay(value);
		},
		/** Resolve the local overlay the surface drew itself; stale or unknown identities are ignored. */
		resolveOverlay(value) {
			if (current()) resolveOverlay(value);
		},
		/** Retire maps and listeners before detached frame can post late focus/state/height. */
		close
	};
}
/** Iframe controls surface reuses native editors around same-origin custom replica. */
async function createEmbedControlsView(context) {
	const hasControls = shallowRef(false);
	const height = shallowRef(32);
	const custom = shallowRef(null);
	/** Select or tooltip drawn by this document; only set when no native provider hosts overlays. */
	const overlay = shallowRef(null);
	let replica;
	/** The overlay answered by the user: close it locally and tell the sandbox which choice was made. */
	function overlayResult(id, value) {
		if (overlay.value?.id !== id) return;
		overlay.value = null;
		replica?.resolveOverlay({
			id,
			...value
		});
	}
	context.container.style.cssText = "margin:0;min-width:0;";
	const root = context.container.ownerDocument.createElement("div");
	context.container.append(root);
	/** Replica-only mounts inherit owning panel tokens/density without resetting another provider. */
	function content() {
		return h("section", {
			"class": "histoire-controls",
			"aria-label": "Controls",
			"style": {
				minWidth: "0",
				width: "100%",
				boxSizing: "border-box"
			}
		}, [
			context.controlsCustomOnly ? null : [context.controlsPresets === false ? null : h("div", { class: "histoire-controls-presets" }, [h(StatePresets)]), h(GenericControls, { showState: !hasControls.value })],
			h("div", {
				ref: custom,
				style: {
					minWidth: "0",
					height: hasControls.value ? `${height.value}px` : "32px"
				}
			}),
			overlay.value ? h(HistoireControlsOverlayHost, {
				key: overlay.value.id,
				request: overlay.value,
				onResult: overlayResult
			}) : null
		]);
	}
	const app = createApp({ render: () => context.controlsCustomOnly ? content() : h(HistoireProvider, { session: context.session }, { default: content }) });
	let active = true;
	/** Register ownership before awaiting Vue render or acquiring story replica. */
	function close() {
		if (!active) return;
		active = false;
		context.signal.removeEventListener("abort", close);
		try {
			replica?.close();
		} finally {
			try {
				app.unmount();
			} finally {
				root.remove();
			}
		}
	}
	context.signal.addEventListener("abort", close, { once: true });
	try {
		context.signal.throwIfAborted();
		app.mount(root);
		await nextTick();
		context.signal.throwIfAborted();
		replica = createEmbedControlsReplica({
			...context,
			container: custom.value
		}, (available, size) => {
			hasControls.value = available;
			height.value = size;
		}, context.controlsCustomOnly ? void 0 : (event, payload) => {
			if (event === "overlay.close") {
				overlay.value = overlay.value?.id === payload.id ? null : overlay.value;
				return;
			}
			const target = context.session.getSnapshot().selection;
			overlay.value = {
				...payload,
				type: "__histoire:controls-overlay",
				storyId: target.storyId,
				variantId: target.variantId
			};
		});
		return {
			ready: replica.ready,
			publication: replica.publication,
			close
		};
	} catch (error) {
		close();
		throw error;
	}
}
//#endregion
export { createEmbedControlsView };
