import { $n as bindHistoireMountChannel, Hn as getAcceptedHistoireSessionDescriptor, Jn as requestHistoireOpenInEditor, Wn as getHistoireSessionDescriptor, Yn as requestHistoireStatePreset, qc as HistoireSdkError, qn as registerHistoireSessionInternals } from "./vendor-Dus3wX5f.js";import { h, createApp } from "./b-vue--8DWN1iH.js";
import { B as createSessionContext, l as HistoireExplorer } from "./extensions-D4ZHok30-CqHsjBqm.js";
import { n as lazyWorkbenchPlugins, r as createExtensionHost, t as workbenchPlugins } from "./__resolved__virtual__histoire-workbench-plugins-DclEMRZf.js";
import { n as HistoireProvider, t as HistoireEmbed } from "./src-BC3l2JoZ-B4jgTuYm.js";
import { t as mountLocalHistoireSurface } from "./local-mount-CQ14I_16-D9i8sYrn.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/explorer-view-C1uuJQpX.js
/** Explorer iframe's nested parts share outer primary reservation and canonical parent proxy. */
function createExplorerViewSession(context) {
	let active = true;
	let counter = 0;
	let primary;
	let primaryClosing = false;
	let readyRuntime;
	const children = /* @__PURE__ */ new Set();
	const transitions = /* @__PURE__ */ new Set();
	let selectedTarget = JSON.stringify(context.session.getSnapshot().selection);
	let selected = Promise.resolve();
	let settleSelection = () => {};
	const stopSelection = context.session.subscribe((snapshot) => {
		const target = JSON.stringify(snapshot.selection);
		if (target === selectedTarget) return;
		selectedTarget = target;
		settleSelection();
		if (primary && snapshot.selection?.variantId != null) selected = new Promise((resolve) => settleSelection = resolve);
		else selected = Promise.resolve();
	});
	const session = {
		...context.session,
		mount(container, { surface, padding }) {
			if (!active) throw new HistoireSdkError("DISPOSED", "Explorer detached");
			const isPrimary = surface === "preview";
			if (surface === "explorer" || isPrimary && primary) throw new HistoireSdkError("RUNTIME_IN_USE", "Explorer already owns primary runtime");
			const owner = context.bridge.getOwner();
			const snapshot = session.getSnapshot();
			const mountId = isPrimary ? owner.mountId : `${owner.mountId}:child:${++counter}`;
			const transport = mountLocalHistoireSurface({
				session,
				sessionId: owner.sessionId,
				mountId,
				surface,
				padding,
				hidden: false,
				container,
				target: snapshot.selection,
				settings: snapshot.settings,
				source: {
					id: owner.connectionId,
					descriptor: context.descriptor,
					request: async () => {
						throw new HistoireSdkError("CAPABILITY_UNAVAILABLE", "Use canonical parent data session");
					},
					subscribe: () => () => {},
					close: () => {}
				}
			}, context.sourceBase ?? new URL("./", window.location.href).href);
			if (isPrimary) {
				primary = transport;
				primaryClosing = false;
				for (const notify of transitions) notify();
			}
			const off = transport.subscribe((event) => {
				if (!active || !isPrimary || primary !== transport) return;
				const identity = {
					runtimeId: event.runtimeId,
					target: session.getSnapshot().selection ?? void 0
				};
				if (event.type === "runtime") context.bridge.post("readiness.changed", { runtime: event.runtime }, identity);
				if (event.type === "state") context.bridge.post("state.changed", event.state, identity);
				if (event.type === "layout") context.bridge.post("layout.changed", { viewports: event.viewports }, identity);
				if (event.type === "event") context.bridge.post("events.appended", { items: [event.event] }, identity);
				if (event.type === "dropped") context.bridge.post("events.appended", {
					items: [],
					droppedCount: event.count
				}, identity);
				if (event.type === "channel" && !primaryClosing) context.bridge.post("channel.message", event.message, identity);
				if (event.type === "plugin" && !primaryClosing) context.bridge.post("plugin.message", event.message, identity);
			});
			const stopFocus = isPrimary ? transport.channel?.subscribe((event) => {
				if (active && primary === transport && !primaryClosing && event.event === "focus.changed") context.bridge.post(event.event, event.payload, {
					runtimeId: event.runtimeId,
					target: event.target
				});
			}) : void 0;
			let closing;
			let stopChannel = () => {};
			const handle = {
				id: mountId,
				ready: transport.ready.then((runtime) => {
					if (isPrimary && runtime) readyRuntime = runtime;
				}),
				/** Local child close joins actual runtime before allowing primary replacement. */
				unmount() {
					if (closing) return closing;
					if (primary === transport) primaryClosing = true;
					closing = Promise.resolve().then(async () => {
						try {
							stopChannel();
						} finally {
							off();
							stopFocus?.();
							await transport.close();
							children.delete(handle);
							if (primary === transport) {
								primary = void 0;
								primaryClosing = false;
								readyRuntime = void 0;
								if (active) context.bridge.post("readiness.changed", { runtime: {
									status: "absent",
									mountId: owner.mountId,
									runtimeId: null,
									viewports: [],
									viewport: null
								} }, { runtimeId: void 0 });
								for (const notify of transitions) notify();
							}
						}
					});
					closing.catch(() => {});
					return closing;
				}
			};
			children.add(handle);
			try {
				stopChannel = bindHistoireMountChannel(handle, session, transport.channel);
			} catch (error) {
				handle.unmount().catch(() => {});
				throw error;
			}
			handle.ready.catch(() => {});
			return handle;
		},
		createHiddenPreview() {
			throw new HistoireSdkError("RUNTIME_IN_USE", "Explorer owns visible primary runtime");
		}
	};
	registerHistoireSessionInternals(session, {
		descriptor: () => getHistoireSessionDescriptor(context.session),
		acceptedDescriptor: () => getAcceptedHistoireSessionDescriptor(context.session),
		presets: (action) => requestHistoireStatePreset(context.session, action),
		openInEditor: (target) => requestHistoireOpenInEditor(context.session, target),
		selectionSettled: () => selected,
		primaryMountActive: (mount) => active && children.has(mount) && mount.id === context.bridge.getOwner().mountId && !!primary && !primaryClosing
	});
	/** Selection already changed canonical parent; wait only for its explicitly composed inner primary. */
	function waitPrimary(capture) {
		return new Promise((resolve, reject) => {
			let off = () => {};
			const timer = setTimeout(() => finish(new HistoireSdkError("PREVIEW_NOT_READY", "Explorer primary did not mount")), context.descriptor.config.storyCollectTimeout ?? 3e4);
			const abort = () => finish(new HistoireSdkError("CANCELLED", "Explorer selection cancelled"));
			/** Every wake checks exact target/source before allocating authority to replacement. */
			function check() {
				if (!active) {
					finish(new HistoireSdkError("RUNTIME_CHANGED", "Explorer detached"));
					return;
				}
				const snapshot = session.getSnapshot();
				if (snapshot.selection?.storyId !== capture.target?.storyId || snapshot.selection?.variantId !== capture.target?.variantId || snapshot.source?.epoch !== capture.epoch || snapshot.source.revision !== capture.revision) finish(new HistoireSdkError("RUNTIME_CHANGED", "Explorer selection owner changed"));
				else if (primary && !primaryClosing) finish(void 0, primary);
			}
			/** Remove observations before settling once. */
			function finish(error, value) {
				clearTimeout(timer);
				off();
				transitions.delete(check);
				capture.signal.removeEventListener("abort", abort);
				if (error) reject(error);
				else resolve(value);
			}
			off = session.subscribe(check);
			transitions.add(check);
			capture.signal.addEventListener("abort", abort, { once: true });
			if (capture.signal.aborted) abort();
			else check();
		});
	}
	return {
		session,
		/** Outer finite requests target currently owned inner primary document. */
		async request(command, payload, capture) {
			if (["settings.update", "events.clear"].includes(command) && (!primary || primaryClosing)) return null;
			if (command === "selection.select" && session.getSnapshot().selection?.variantId == null) return null;
			const owned = command === "selection.select" ? await waitPrimary(capture) : primaryClosing ? void 0 : primary;
			if (!owned) throw new HistoireSdkError("PREVIEW_NOT_READY", "Explorer primary unavailable");
			const target = selectedTarget;
			try {
				return await owned.request(command, payload, capture);
			} finally {
				if (command === "selection.select" && target === selectedTarget) settleSelection();
			}
		},
		/** Readiness reports outer mount identity already supplied by reused runtime. */
		runtime() {
			return readyRuntime ?? session.getSnapshot().runtime;
		},
		/** No caller controller disposal; close all child resources even when one fails. */
		async close() {
			active = false;
			stopSelection();
			settleSelection();
			for (const notify of transitions) notify();
			const errors = (await Promise.allSettled([...children].map((handle) => handle.unmount()))).filter((result) => result.status === "rejected").map((result) => result.reason);
			if (errors.length) throw new AggregateError(errors, "Explorer cleanup failed");
		}
	};
}
/**
* Extension host of the book's own plugin manifest, like the standalone workbench: this
* document is served by the book, so it may evaluate the book's plugins. Remote hosts never do.
* @param session Explorer view session.
*/
function createExplorerExtensions(session) {
	if (!workbenchPlugins.length) return void 0;
	const root = createSessionContext({
		session,
		mode: session.getSnapshot().source?.mode ?? "static"
	});
	const host = createExtensionHost({
		plugins: lazyWorkbenchPlugins(workbenchPlugins),
		services: { context: root.context }
	});
	return {
		host,
		async dispose() {
			await host.dispose();
			root.close();
		}
	};
}
/** Source-origin Explorer composes same native parts around one outer SDK runtime owner. */
function createEmbedExplorerView(context) {
	const owner = createExplorerViewSession(context);
	const extensions = context.presentation ? void 0 : createExplorerExtensions(owner.session);
	let resolve;
	let reject;
	const ready = new Promise((yes, no) => {
		resolve = yes;
		reject = no;
	});
	ready.catch(() => {});
	const app = createApp({ render: () => h(HistoireProvider, {
		session: owner.session,
		extensions: extensions?.host,
		onError: reject
	}, { default: () => context.presentation ? h(HistoireEmbed, {
		scope: context.presentation.scope,
		panels: context.presentation.panels,
		padding: context.padding,
		onReady: () => resolve(owner.runtime()),
		onError: reject
	}) : h(HistoireExplorer, {
		onReady: () => resolve(owner.runtime()),
		onError: reject
	}) }) });
	let closing;
	try {
		context.signal.throwIfAborted();
		app.mount(context.container);
		if (!owner.session.getSnapshot().selection?.variantId) resolve();
	} catch (error) {
		app.unmount();
		owner.close().catch(() => {});
		extensions?.dispose();
		throw error;
	}
	return {
		ready,
		request: owner.request,
		/** Provider tears down child views; join direct ownership before returning. */
		close() {
			return closing ??= Promise.resolve().then(async () => {
				app.unmount();
				try {
					await owner.close();
				} finally {
					await extensions?.dispose();
				}
			});
		}
	};
}
//#endregion
export { createEmbedExplorerView };
