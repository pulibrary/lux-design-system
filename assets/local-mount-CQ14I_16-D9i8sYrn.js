import { Fn as dispatchHistoireSessionCommand, In as createBridgePort, Ln as getBridgeSurfaceRole, qc as HistoireSdkError } from "./vendor-Dus3wX5f.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/local-mount-CQ14I_16.js
/** First-party registrations share one bootstrap; incomplete views remain unavailable. */
var registrations = /* @__PURE__ */ new Map();
/** Register completed surface implementation, returning scoped removal. */
function registerEmbedSurface(surface, mount) {
	if (registrations.has(surface)) throw new HistoireSdkError("RUNTIME_IN_USE", `Surface ${surface} already registered`);
	registrations.set(surface, mount);
	return () => {
		if (registrations.get(surface) === mount) registrations.delete(surface);
	};
}
/** Missing implementation fails before empty frame can acknowledge readiness. */
function assertEmbedSurface(surface) {
	if (!registrations.has(surface)) throw new HistoireSdkError("CAPABILITY_UNAVAILABLE", `Surface ${surface} unavailable`);
}
/** Instantiate only explicit requested registered surface. */
function mountEmbedSurface(surface, context) {
	assertEmbedSurface(surface);
	return registrations.get(surface)(context);
}
/** Local standalone uses same finite ports/runtime implementation without public embed endpoints. */
function mountLocalHistoireSurface(context, sourceBase, standalone = false) {
	const document = context.container?.ownerDocument ?? globalThis.document;
	if (!document?.body) throw new HistoireSdkError("BROWSER_REQUIRED", "Surface requires browser document");
	const root = document.createElement("div");
	root.style.cssText = context.hidden ? `position:fixed;left:0;top:0;opacity:0;z-index:-2147483647;width:${context.settings.responsiveWidth}px;height:${context.settings.responsiveHeight ?? 560}px;pointer-events:none` : "width:100%;height:100%;min-width:0;";
	(context.container ?? (context.hidden ? document.body : void 0))?.append(root);
	if (!root.isConnected) throw new HistoireSdkError("INVALID_ARGUMENT", "Surface container required");
	const abort = new AbortController();
	const ports = new MessageChannel();
	const role = getBridgeSurfaceRole(context.surface);
	const descriptor = context.source.descriptor;
	const owner = {
		protocolVersion: 1,
		sessionId: context.sessionId,
		mountId: context.mountId,
		connectionId: `${context.mountId}:connection`,
		sourceId: descriptor.sourceId,
		epoch: descriptor.epoch,
		revision: descriptor.revision
	};
	const publications = /* @__PURE__ */ new Set();
	let active = true;
	let customOnly = false;
	let instance;
	let acquired;
	let closing;
	const parent = createBridgePort({
		port: ports.port1,
		owner,
		role,
		descriptor,
		dispatch: (request, signal) => dispatchHistoireSessionCommand(context.session, request.command, request.payload, request, signal),
		publication: (event) => {
			for (const listener of publications) listener(event);
		}
	});
	const child = createBridgePort({
		port: ports.port2,
		owner,
		role,
		child: true,
		descriptor,
		publication: (event) => instance?.publication?.(event),
		dispatch: async (request, signal) => {
			if (request.command === "view.sync") return null;
			const view = await acquired;
			if (!active || !view.request) throw new HistoireSdkError("CAPABILITY_UNAVAILABLE", "Surface has no runtime dispatcher");
			return view.request(request.command, request.payload, {
				...request,
				signal: AbortSignal.any([abort.signal, signal])
			});
		}
	});
	/** Both endpoints advance in-process before direct runtime observers publish readiness. */
	function synchronizeSelection() {
		if (!active) return;
		const snapshot = context.session.getSnapshot();
		if (snapshot.status !== "ready" || !snapshot.source) return;
		const authority = {
			...owner,
			sourceId: snapshot.source.sourceId,
			epoch: snapshot.source.epoch,
			revision: snapshot.source.revision
		};
		const cause = parent.synchronizeSelection(snapshot.selection, authority);
		child.synchronizeSelection(snapshot.selection, authority, cause);
	}
	const stopSelection = context.session.subscribe(synchronizeSelection);
	synchronizeSelection();
	acquired = Promise.resolve().then(() => {
		abort.signal.throwIfAborted();
		instance = mountEmbedSurface(context.surface, {
			container: root,
			session: context.session,
			bridge: child,
			descriptor,
			signal: abort.signal,
			sourceBase,
			controlsCustomOnly: customOnly,
			standalone,
			presentation: context.presentation,
			padding: context.padding
		});
		return instance;
	});
	const ready = acquired.then(async (view) => {
		const runtime = await view.ready;
		if (runtime) await parent.request("view.sync", context.session.getSnapshot(), {
			...parent.getOwner(),
			signal: abort.signal
		});
		return runtime;
	});
	ready.catch(() => {});
	let off = () => {};
	try {
		off = context.source.subscribe((event) => {
			if (!active) return;
			if (event.type === "catalog") child.post("catalog.changed", { descriptor: event.descriptor }, { revision: event.revision });
			if (event.type === "disconnect") {
				child.post("source.disconnected", {});
				close().catch(() => {});
			}
		});
	} catch (error) {
		close().catch(() => {});
		throw error;
	}
	/** Abort intent first; join allocated view cleanup before primary slot release. */
	function close() {
		if (closing) return closing;
		active = false;
		abort.abort();
		closing = Promise.resolve().then(async () => {
			const errors = [];
			for (const cleanup of [
				stopSelection,
				() => parent.close(),
				() => child.close(),
				off
			]) try {
				cleanup();
			} catch (error) {
				errors.push(error);
			}
			const view = await acquired.catch(() => void 0);
			try {
				await view?.close();
			} catch (error) {
				errors.push(error);
			} finally {
				root.remove();
				publications.clear();
			}
			if (errors.length) throw new AggregateError(errors, "Local surface cleanup failed");
		});
		closing.catch(() => {});
		return closing;
	}
	return {
		id: owner.connectionId,
		ready,
		/** Nested proxy captures source/runtime/target; this port owns connection/generation. */
		request(command, payload, capture) {
			const { connectionId, mountId, selectionVersion } = parent.getOwner();
			return parent.request(command, payload, {
				...capture,
				connectionId,
				mountId,
				selectionVersion
			});
		},
		subscribe: parent.subscribe,
		close,
		channel: ["controls", "primary"].includes(role) ? {
			configure(value) {
				customOnly = value;
			},
			subscribe(listener) {
				publications.add(listener);
				return () => {
					publications.delete(listener);
				};
			},
			post(event, payload) {
				const snapshot = context.session.getSnapshot();
				if (active && snapshot.runtime.runtimeId && snapshot.selection) parent.post(event, payload, {
					runtimeId: snapshot.runtime.runtimeId,
					target: snapshot.selection
				});
			}
		} : void 0
	};
}
//#endregion
export { registerEmbedSurface as n, mountLocalHistoireSurface as t };
