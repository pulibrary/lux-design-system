import { G as createScope, H as cancelPlainLoadingState, U as renderPlainWorkbenchState, W as createPluginFrames } from "./extensions-D4ZHok30-CqHsjBqm.js";
import { a as PluginDefinitionError, i as qualifyId, n as assertPluginId, r as parseQualifiedId, t as BUILTIN_NAMESPACE } from "./ids-DwcfmkbI.js";
/**
* Validates fields shared by workbench and frame definitions plus the entry hook.
* Errors carry the plugin id once it is known to be valid.
* @param definition Untrusted definition value.
* @param hook Name of the required entry function (`setup` or `attach`).
*/
function validateDefinition(definition, hook) {
	if (typeof definition !== "object" || definition === null) throw new PluginDefinitionError(`plugin definition must be an object, received ${definition === null ? "null" : typeof definition}`);
	const { id, apiVersion } = definition;
	assertPluginId(id);
	if (apiVersion !== 1) throw new PluginDefinitionError(`unsupported apiVersion ${JSON.stringify(apiVersion)}; expected 1`, id);
	if (typeof definition[hook] !== "function") throw new PluginDefinitionError(`missing \`${hook}\` function`, id);
}
/**
* Declares the default export of a plugin `client` entry.
* Returns the definition unchanged after validating `id`, `apiVersion` and `setup`.
* @param definition Plugin identity and setup hook.
* @throws {PluginDefinitionError} When the definition is invalid.
*/
function defineWorkbenchPlugin(definition) {
	validateDefinition(definition, "setup");
	return definition;
}
//#endregion
//#region node_modules/@histoire/app/node_modules/@histoire/plugin-kit/dist/host/actions.js
/**
* Resolves a runnable id: a contribution with a `run`, or a frame-menu child addressed as
* `${itemId}:${childId}` (for example `acme:export:json`). Local ids never contain `:`, so a
* child id can never collide with a contribution id. Children share their item's owner scope.
* @param registry Host registry.
* @param id Qualified contribution id or frame-menu child id.
*/
function resolveRunnable(registry, id) {
	const entry = registry.get(id);
	if (entry) {
		const run = entry.contribution.run;
		return typeof run === "function" ? {
			entry,
			run
		} : void 0;
	}
	const separator = id.lastIndexOf(":");
	const parent = separator > 0 ? registry.get(id.slice(0, separator)) : void 0;
	if (parent?.contribution.kind !== "frame-menu.item") return void 0;
	const childId = id.slice(separator + 1);
	const child = parent.contribution.children?.find((item) => item.id === childId);
	return typeof child?.run === "function" ? {
		entry: parent,
		run: child.run
	} : void 0;
}
/**
* Framework-neutral action runner core. The action runs under a fresh scope linked to every
* given signal; the promise doubles as pending state for the invoking surface.
* Settlement after any linked scope retired is discarded: no error, no diagnostic.
* The action scope retires once the action settles, releasing parent listeners.
* @param options Action, captured context, linked signals and error sink.
*/
async function runAction(options) {
	const scope = createScope(...options.signals);
	if (!scope.active) return;
	try {
		await options.run(options.context, { signal: scope.signal });
	} catch (error) {
		if (!scope.active) return;
		options.onError(error);
		throw error;
	} finally {
		scope.retire();
	}
}
//#endregion
//#region node_modules/@histoire/app/node_modules/@histoire/plugin-kit/dist/host/diagnostics.js
/**
* Creates a diagnostics log.
* @param onChange Called after each new diagnostic.
*/
function createDiagnosticsLog(onChange) {
	let snapshot = Object.freeze([]);
	/**
	* Whether `diagnostic` repeats an error already attributed to the same plugin, e.g. a
	* rejected registration rethrown out of `setup`.
	* @param diagnostic Candidate entry.
	*/
	function isRepeat(diagnostic) {
		const { error, pluginId } = diagnostic;
		return typeof error === "object" && error !== null && snapshot.some((entry) => entry.pluginId === pluginId && entry.error === error);
	}
	return {
		record(diagnostic) {
			if (isRepeat(diagnostic)) return;
			snapshot = Object.freeze([...snapshot, Object.freeze({ ...diagnostic })]);
			onChange();
		},
		list: () => snapshot
	};
}
//#endregion
//#region node_modules/@histoire/app/node_modules/@histoire/plugin-kit/dist/host/resources.js
/** No-op disposer for registrations refused by a retired scope. */
var NOOP = () => {};
/**
* Creates a resource set.
* @param onError Receives errors thrown by release callbacks; release continues with the next one.
*/
function createResourceSet(onError) {
	const tracked = /* @__PURE__ */ new Set();
	let closed = false;
	/**
	* Runs one release callback, routing its error.
	* @param release Callback to run.
	*/
	function run(release) {
		try {
			release();
		} catch (error) {
			onError(error);
		}
	}
	return {
		add(release) {
			if (closed) {
				run(release);
				return NOOP;
			}
			const entry = () => {
				if (tracked.delete(entry)) run(release);
			};
			tracked.add(entry);
			return entry;
		},
		close() {
			if (closed) return;
			closed = true;
			for (const entry of [...tracked].reverse()) entry();
		}
	};
}
//#endregion
//#region node_modules/@histoire/app/node_modules/@histoire/plugin-kit/dist/host/plugin-api.js
/**
* Wraps the root context so `subscribe` (and `catalog.subscribe`, `tests.subscribe`) are owned
* by the plugin and released with it.
* The proxy targets an empty object so frozen contexts never violate proxy invariants;
* every other property reads through to the live context (getters stay fresh).
* @param context Root context.
* @param signal Plugin scope signal; subscriptions after retirement are refused.
* @param track Ties a subscription to the plugin lifetime.
*/
function createOwnedContext(context, signal, track) {
	const subscribe = (listener) => signal.aborted ? NOOP : track(context.subscribe(listener));
	const owned = /* @__PURE__ */ new Map([
		["subscribe", subscribe],
		["catalog", createOwnedCatalog(context.catalog, signal, track)],
		["tests", context.tests && createOwnedTests(context.tests, signal, track)]
	]);
	return new Proxy({}, {
		get: (_, key) => owned.has(key) ? owned.get(key) : Reflect.get(context, key, context),
		has: (_, key) => Reflect.has(context, key),
		ownKeys: () => Reflect.ownKeys(context),
		getOwnPropertyDescriptor(_, key) {
			const descriptor = Reflect.getOwnPropertyDescriptor(context, key);
			if (!descriptor) return void 0;
			if (owned.has(key)) return {
				value: owned.get(key),
				writable: false,
				enumerable: descriptor.enumerable,
				configurable: true
			};
			return {
				...descriptor,
				configurable: true
			};
		}
	});
}
/**
* Wraps the catalog service so its publication subscriptions are owned by the plugin.
* @param catalog Host catalog service.
* @param signal Plugin scope signal; subscriptions after retirement are refused.
* @param track Ties a subscription to the plugin lifetime.
*/
function createOwnedCatalog(catalog, signal, track) {
	const { subscribe } = catalog;
	return Object.freeze({
		list: () => catalog.list(),
		getStory: (storyId) => catalog.getStory(storyId),
		search: (query) => catalog.search(query),
		...subscribe ? { subscribe: (listener) => signal.aborted ? NOOP : track(subscribe.call(catalog, listener)) } : {}
	});
}
/**
* Wraps the tests service so its subscriptions are owned by the plugin; getters read through.
* @param tests Host tests service.
* @param signal Plugin scope signal; subscriptions after retirement are refused.
* @param track Ties a subscription to the plugin lifetime.
*/
function createOwnedTests(tests, signal, track) {
	return Object.freeze({
		entries: () => tests.entries(),
		get running() {
			return tests.running;
		},
		get canRun() {
			return tests.canRun;
		},
		get progress() {
			return tests.progress;
		},
		get error() {
			return tests.error;
		},
		runAll: () => tests.runAll(),
		run: (target) => tests.run(target),
		subscribe: (listener) => signal.aborted ? NOOP : track(tests.subscribe(listener))
	});
}
/**
* Builds `WorkbenchPluginApi`; typed helpers are sugar over `contribute`.
* @param options Plugin identity, services and ownership hooks.
*/
function createPluginApi(options) {
	const { contribute } = options;
	/**
	* Helper adding contributions of one kind; `WorkbenchPluginApi` types each input shape.
	* @param kind Contribution kind stamped on each input.
	*/
	const add = (kind) => (input) => contribute({
		...input,
		kind
	});
	return {
		id: options.id,
		options: options.options,
		context: createOwnedContext(options.context, options.signal, options.track),
		preferences: options.preferences,
		signal: options.signal,
		contribute,
		inspector: {
			addTab: add("inspector.tab"),
			addSection: add("inspector.section")
		},
		toolbar: { addItem: add("toolbar.item") },
		commands: { add: add("command") },
		shortcuts: { add: add("shortcut") },
		menus: {
			addFrameAction: add("frame-menu.item"),
			addContextAction: add("context-menu.item")
		},
		canvas: {
			addOverlay: add("canvas.overlay"),
			addFrameOverlay: add("canvas.frame-overlay"),
			addFrameBadge: add("canvas.frame-badge"),
			addTool: add("canvas.tool"),
			addView: add("canvas.view")
		},
		shell: { addPane: add("shell.pane") },
		settings: { addSection: add("settings.section") },
		home: { addSection: add("home.section") },
		frames: createPluginFrames(options),
		reportError: options.reportError,
		invalidate: options.invalidate
	};
}
//#endregion
//#region node_modules/@histoire/app/node_modules/@histoire/plugin-kit/dist/host/preferences.js
/**
* Key prefix shared by every plugin preference of one project namespace.
* @param namespace Project namespace, if any.
*/
function preferencePrefix(namespace) {
	return `${namespace ? `${namespace}:` : ""}plugin:`;
}
/**
* Creates the preference backend of one host.
* @param storage Injected storage; memory only when absent.
* @param changed Called after every write, after key subscribers.
* @param options Namespace and lifetime used to observe changes made outside this host.
*/
function createPreferenceStore(storage, changed = () => {}, options = {}) {
	const memory = /* @__PURE__ */ new Map();
	const listeners = /* @__PURE__ */ new Map();
	const prefix = preferencePrefix(options.namespace);
	/**
	* Reads a raw value, the memory overlay first.
	* @param key Full key.
	*/
	function read(key) {
		if (memory.has(key)) return memory.get(key);
		try {
			return storage?.getItem(key) ?? null;
		} catch {
			return null;
		}
	}
	/**
	* Applies a change made outside this host (another tab): key subscribers receive the stored
	* value, then host subscribers re-read. Removed or unreadable values only notify the host,
	* since subscribers cannot know the fallback their `get` would use.
	* @param key Changed full key, or `null` when the whole storage was cleared.
	*/
	function external(key) {
		if (key !== null && !key.startsWith(prefix)) return;
		if (key === null) memory.clear();
		else memory.delete(key);
		for (const fullKey of key === null ? [...listeners.keys()] : [key]) {
			const raw = read(fullKey);
			if (raw === null) continue;
			let value;
			try {
				value = JSON.parse(raw);
			} catch {
				continue;
			}
			for (const listener of [...listeners.get(fullKey) ?? []]) listener(value);
		}
		changed();
	}
	const { signal } = options;
	if (storage?.subscribe && signal && !signal.aborted) {
		const stop = storage.subscribe(external);
		signal.addEventListener("abort", () => stop(), { once: true });
	}
	return {
		read,
		write(key, raw) {
			try {
				if (!storage) throw new Error("no storage");
				storage.setItem(key, raw);
				memory.delete(key);
			} catch {
				memory.set(key, raw);
			}
		},
		listeners,
		changed
	};
}
/**
* Creates `api.preferences` for one plugin: JSON values under `plugin:<id>:`, optionally
* prefixed by the project namespace.
* @param options Backend, ownership and attribution.
*/
function createPluginPreferences(options) {
	const { store, pluginId, namespace, isActive, track, onError } = options;
	const prefix = `${preferencePrefix(namespace)}${pluginId}:`;
	return {
		get(key, fallback) {
			const raw = store.read(prefix + key);
			if (raw === null) return fallback;
			try {
				return JSON.parse(raw);
			} catch {
				return fallback;
			}
		},
		set(key, value) {
			if (!isActive()) return;
			const fullKey = prefix + key;
			store.write(fullKey, JSON.stringify(value));
			for (const listener of [...store.listeners.get(fullKey) ?? []]) listener(value);
			store.changed();
		},
		subscribe(key, listener) {
			const fullKey = prefix + key;
			let listeners = store.listeners.get(fullKey);
			if (!listeners) store.listeners.set(fullKey, listeners = /* @__PURE__ */ new Set());
			const entry = (value) => {
				try {
					listener(value);
				} catch (error) {
					onError(error);
				}
			};
			listeners.add(entry);
			return track(() => {
				listeners.delete(entry);
				if (!listeners.size && store.listeners.get(fullKey) === listeners) store.listeners.delete(fullKey);
			});
		}
	};
}
//#endregion
//#region node_modules/@histoire/app/node_modules/@histoire/plugin-kit/dist/host/ordering.js
/**
* Orders contributions: built-ins first (by their own `order`, then registration order),
* then plugin entries by `order`, config order and registration order.
* Commit time never matters, so a slow plugin keeps its config position.
* @param a First rank.
* @param b Second rank.
*/
function compareRanks(a, b) {
	if (a.builtin !== b.builtin) return a.builtin ? -1 : 1;
	return a.order - b.order || a.configIndex - b.configIndex || a.sequence - b.sequence;
}
//#endregion
//#region node_modules/@histoire/app/node_modules/@histoire/plugin-kit/dist/host/registry.js
/**
* Runtime list of contribution kinds. `satisfies` keeps it in sync with `ContributionKindMap`:
* adding a kind to the type map fails compilation until it is listed here.
*/
var KINDS = {
	"inspector.tab": true,
	"inspector.section": true,
	"toolbar.item": true,
	"command": true,
	"shortcut": true,
	"frame-menu.item": true,
	"context-menu.item": true,
	"canvas.overlay": true,
	"canvas.frame-overlay": true,
	"canvas.frame-badge": true,
	"canvas.tool": true,
	"canvas.view": true,
	"shell.pane": true,
	"settings.section": true,
	"home.section": true
};
/** Shared frozen empty snapshot. */
var EMPTY = Object.freeze([]);
/**
* Validates a raw contribution and builds its frozen qualified form.
* @param contribution Contribution as passed by a plugin or the app.
* @param namespace Plugin id, or `builtin`.
* @param qualifiedId Already validated `${namespace}:${id}`.
*/
function qualifyContribution(contribution, namespace, qualifiedId) {
	const qualified = {
		...contribution,
		id: qualifiedId,
		pluginId: namespace,
		localId: contribution.id
	};
	if ((qualified.kind === "shell.pane" || qualified.kind === "inspector.tab") && qualified.primaryCommand !== void 0) {
		const input = qualified.primaryCommand;
		const command = typeof input === "string" ? parseQualifiedId(input.includes(":") ? input : `${namespace}:${input}`) : null;
		if (!command || command.namespace !== namespace) throw new PluginDefinitionError(`invalid primary command ${JSON.stringify(input)}; expected a command id owned by "${namespace}"`, namespace);
		qualified.primaryCommand = `${namespace}:${command.localId}`;
	}
	return Object.freeze(qualified);
}
/**
* Throws unless `contribution` is an object of a known kind.
* @param contribution Untrusted contribution value.
* @param pluginId Owner used for attribution.
*/
function assertKnownKind(contribution, pluginId) {
	const kind = typeof contribution === "object" && contribution !== null ? contribution.kind : void 0;
	if (typeof kind !== "string" || !Object.hasOwn(KINDS, kind)) throw new PluginDefinitionError(`unknown contribution kind ${JSON.stringify(kind)}`, pluginId);
}
/**
* Creates an empty registry.
* @param notify Called after each commit or removal that changed the registry.
*/
function createRegistry(notify) {
	const entries = /* @__PURE__ */ new Map();
	const snapshots = /* @__PURE__ */ new Map();
	let batchDepth = 0;
	let dirty = false;
	/**
	* Rebuilds snapshots of changed kinds so unchanged kinds keep their array identity.
	* @param kinds Kinds touched by the change.
	*/
	function changed(kinds) {
		if (!kinds.size) return;
		for (const kind of kinds) {
			const sorted = [...entries.values()].filter((entry) => entry.contribution.kind === kind).sort((a, b) => compareRanks(a.rank, b.rank)).map((entry) => entry.contribution);
			snapshots.set(kind, Object.freeze(sorted));
		}
		dirty = true;
		flush();
	}
	/** Emits one notification outside batches. */
	function flush() {
		if (batchDepth || !dirty) return;
		dirty = false;
		notify();
	}
	return {
		get: (id) => entries.get(id),
		contributions: (kind) => snapshots.get(kind) ?? EMPTY,
		commit(batch) {
			const kinds = /* @__PURE__ */ new Set();
			for (const entry of batch) {
				entries.set(entry.contribution.id, entry);
				kinds.add(entry.contribution.kind);
			}
			changed(kinds);
		},
		remove(ids) {
			const kinds = /* @__PURE__ */ new Set();
			for (const id of ids) {
				const entry = entries.get(id);
				if (!entry) continue;
				entries.delete(id);
				kinds.add(entry.contribution.kind);
			}
			changed(kinds);
		},
		batch(fn) {
			batchDepth++;
			try {
				fn();
			} finally {
				batchDepth--;
				flush();
			}
		}
	};
}
//#endregion
//#region node_modules/@histoire/app/node_modules/@histoire/plugin-kit/dist/host/install.js
/**
* Resolves when `signal` aborts, so a hanging setup cannot hold `ready` after disposal.
* @param signal Plugin scope signal.
*/
function whenAborted(signal) {
	return new Promise((resolve) => signal.aborted ? resolve() : signal.addEventListener("abort", () => resolve(), { once: true }));
}
/**
* Installs one validated plugin: runs `setup` against a provisional batch, commits the
* batch atomically on success and rolls everything back on failure.
* @param definition Validated definition.
* @param options Browser-visible options.
* @param configIndex Position in config, used for ordering.
* @param host Shared host state.
*/
function installPlugin(definition, options, configIndex, host) {
	const pluginId = definition.id;
	const scope = host.scope.child();
	const resources = createResourceSet((error) => host.diagnostics.record({
		pluginId,
		phase: "dispose",
		error
	}));
	/** Registrations made while setup is pending; `null` once committed or rolled back. */
	let pending = [];
	/** Qualified ids owned by this plugin, pending or committed, for duplicate checks. */
	const owned = /* @__PURE__ */ new Set();
	/** Qualified ids exposed in the registry. */
	const committed = /* @__PURE__ */ new Set();
	let tornDown = false;
	/**
	* Validates and builds a registry entry; records and rethrows rejections.
	* @param contribution Untrusted contribution.
	*/
	function createEntry(contribution) {
		try {
			assertKnownKind(contribution, pluginId);
			const id = qualifyId(pluginId, contribution.id);
			if (owned.has(id)) throw new PluginDefinitionError(`duplicate contribution id "${id}"`, pluginId);
			const order = typeof contribution.order === "number" && Number.isFinite(contribution.order) ? contribution.order : 0;
			return {
				contribution: qualifyContribution(contribution, pluginId, id),
				rank: {
					builtin: false,
					order,
					configIndex,
					sequence: host.nextSequence()
				},
				owner: scope.signal
			};
		} catch (error) {
			host.diagnostics.record({
				pluginId,
				phase: "register",
				error
			});
			throw error;
		}
	}
	/**
	* Owned registration: provisional while setup is pending, direct afterwards.
	* Stale generations get a no-op disposer and never reach the registry.
	* @param contribution Contribution from the plugin.
	*/
	function contribute(contribution) {
		if (!scope.active) return NOOP;
		const entry = createEntry(contribution);
		const id = entry.contribution.id;
		owned.add(id);
		if (pending) pending.push(entry);
		else {
			committed.add(id);
			host.registry.commit([entry]);
		}
		let released = false;
		return () => {
			if (released) return;
			released = true;
			if (!owned.delete(id)) return;
			if (pending) pending = pending.filter((candidate) => candidate !== entry);
			else if (committed.delete(id)) host.registry.remove([id]);
		};
	}
	/** Retires the generation and releases resources, then exposed entries; runs once. */
	function teardown() {
		if (tornDown) return;
		tornDown = true;
		scope.retire();
		pending = null;
		resources.close();
		const exposed = [...committed];
		committed.clear();
		owned.clear();
		host.registry.remove(exposed);
	}
	/**
	* Rolls back a failed setup.
	* @param error Setup error.
	*/
	function fail(error) {
		host.diagnostics.record({
			pluginId,
			phase: "setup",
			error
		});
		teardown();
	}
	/**
	* Commits the provisional batch. A disposer returned after retirement runs immediately.
	* @param result Setup return value.
	*/
	function commit(result) {
		if (typeof result === "function") resources.add(result);
		if (!scope.active || !pending) return;
		const batch = pending;
		pending = null;
		for (const entry of batch) committed.add(entry.contribution.id);
		host.registry.commit(batch);
	}
	const api = createPluginApi({
		id: pluginId,
		options,
		context: host.context,
		signal: scope.signal,
		contribute,
		track: (release) => resources.add(release),
		reportError: (error) => {
			if (scope.active) host.diagnostics.record({
				pluginId,
				phase: "report",
				error
			});
		},
		invalidate: () => {
			if (scope.active) host.notify();
		},
		preferences: createPluginPreferences({
			store: host.preferences,
			pluginId,
			namespace: host.storageNamespace,
			isActive: () => scope.active,
			track: (release) => resources.add(release),
			onError: (error) => host.diagnostics.record({
				pluginId,
				phase: "callback",
				error
			})
		})
	});
	/** Runs setup; synchronous throws and rejections both roll back. */
	function start() {
		let result;
		try {
			result = definition.setup(api);
		} catch (error) {
			fail(error);
			return Promise.resolve();
		}
		const completion = Promise.resolve(result).then(commit, (error) => {
			if (scope.active) fail(error);
		});
		return Promise.race([completion, whenAborted(scope.signal)]);
	}
	return {
		settled: start(),
		dispose: teardown
	};
}
//#endregion
//#region node_modules/@histoire/app/node_modules/@histoire/plugin-kit/dist/render/mount-manager.js
/**
* Runs one DOM `mount` view: mount, serialized updates, error capture and disposal.
*
* Each manager owns a generation scope linked to its owner. The view's `host.signal` aborts
* when the manager is disposed or the owner retires. A mount that completes after that is
* never attached: its handle is disposed immediately and receives no update. Snapshots pushed
* while the mount is pending are coalesced and only the latest is applied once it completes.
* A failed mount or update marks the view failed; a failed update also disposes it, since
* its state is unknown.
* @param options View, container, context and reporting.
*/
function createMountManager(options) {
	const { report } = options;
	const scope = createScope(options.signal);
	let handle;
	let failed = false;
	let queued;
	let disposal;
	const stateContainers = /* @__PURE__ */ new Set();
	const viewHost = {
		signal: scope.signal,
		overlayRoot: options.overlayRoot,
		reportError: (error) => {
			if (scope.active) report(error, "report");
		},
		renderState(container, state) {
			if (!scope.active) return;
			if (options.renderState) options.renderState(container, state);
			else {
				stateContainers.add(container);
				renderPlainWorkbenchState(container, state);
			}
		}
	};
	/**
	* Disposes one handle, capturing its failure.
	* @param target Handle returned by the mount.
	*/
	async function disposeHandle(target) {
		try {
			await target.dispose?.();
		} catch (error) {
			report(error, "dispose");
		}
	}
	/**
	* Pushes a snapshot to the attached view; a throwing update fails and disposes the view.
	* @param context Snapshot.
	*/
	function apply(context) {
		if (!handle || failed || !scope.active) return;
		try {
			handle.update?.(context);
		} catch (error) {
			failed = true;
			report(error, "update");
			dispose();
		}
	}
	/** Retires the scope, then disposes the attached view, if any. Idempotent and reentrant. */
	function dispose() {
		if (disposal) return disposal;
		disposal = Promise.resolve();
		scope.retire();
		for (const container of stateContainers) cancelPlainLoadingState(container);
		stateContainers.clear();
		const attached = handle;
		handle = void 0;
		queued = void 0;
		disposal = (attached ? disposeHandle(attached) : Promise.resolve()).then(() => options.onDispose?.());
		return disposal;
	}
	let result;
	try {
		result = options.mount(options.container, options.context, viewHost);
	} catch (error) {
		result = Promise.reject(error);
	}
	const ready = Promise.resolve(result).then((value) => {
		const attached = value ?? {};
		if (!scope.active) {
			disposeHandle(attached);
			return;
		}
		handle = attached;
		if (queued) {
			const { context } = queued;
			queued = void 0;
			apply(context);
		}
	}, (error) => {
		if (!scope.active) return;
		failed = true;
		report(error, "mount");
		throw error;
	});
	ready.catch(() => {});
	scope.signal.addEventListener("abort", () => void dispose(), { once: true });
	return {
		ready,
		update(context) {
			if (failed || !scope.active) return;
			if (handle) apply(context);
			else queued = { context };
		},
		dispose
	};
}
//#endregion
//#region node_modules/@histoire/app/node_modules/@histoire/plugin-kit/dist/host/mount.js
/**
* Mounted view that failed before mounting; `ready` rejects with the reason.
* @param error Rejection reason.
*/
function failedView(error) {
	const ready = Promise.reject(error);
	ready.catch(() => {});
	return {
		ready,
		update: () => {},
		dispose: async () => {}
	};
}
/**
* Creates the element a view uses for popovers when the caller owns none; it lives in the
* container's document body for the view's lifetime.
* @param container View container.
* @param contributionId Owning contribution, exposed for debugging.
*/
function createOverlayRoot(container, contributionId) {
	const element = container.ownerDocument.createElement("div");
	element.setAttribute("data-histoire-overlay-root", contributionId);
	container.ownerDocument.body.append(element);
	return element;
}
/**
* Mounts the DOM view of one committed contribution under its owner's generation.
* Failures are recorded as diagnostics attributed to the contribution, then passed to
* `options.onError` for mount and update so the caller shows a local error state.
* @param entry Registry entry, or `undefined` when the id is unknown.
* @param contributionId Qualified id, for errors.
* @param container Caller container.
* @param context Initial context snapshot.
* @param options Overlay root and failure listener.
* @param record Diagnostics sink of the host.
*/
function mountContribution(entry, contributionId, container, context, options, record) {
	const view = entry?.contribution;
	if (!entry || !view) return failedView(/* @__PURE__ */ new Error(`[histoire] no contribution "${contributionId}"`));
	if (typeof view.mount !== "function") return failedView(/* @__PURE__ */ new Error(`[histoire] contribution "${contributionId}" has no DOM mount; ${view.component ? "component views render through the workbench Vue outlet" : "it is not a view"}`));
	const pluginId = entry.contribution.pluginId;
	const overlayRoot = options.overlayRoot ?? createOverlayRoot(container, contributionId);
	return createMountManager({
		mount: view.mount,
		container,
		context,
		overlayRoot,
		signal: entry.owner,
		report(error, phase) {
			record({
				pluginId,
				contributionId,
				phase,
				error
			});
			if (phase === "mount" || phase === "update") options.onError?.(error, phase);
		},
		onDispose: options.overlayRoot ? void 0 : () => overlayRoot.remove(),
		renderState: options.renderState
	});
}
//#endregion
//#region node_modules/@histoire/app/node_modules/@histoire/plugin-kit/dist/host/create-host.js
/**
* Splits a config entry into definition and options.
* @param entry Bare definition or `{ definition, options }`.
*/
function normalizeEntry(entry) {
	return typeof entry === "object" && entry !== null && "definition" in entry ? {
		definition: entry.definition,
		options: entry.options
	} : {
		definition: entry,
		options: void 0
	};
}
/**
* Best-effort plugin attribution for an invalid definition.
* @param error Validation error.
* @param definition Untrusted definition.
*/
function attributedId(error, definition) {
	if (error instanceof PluginDefinitionError && error.pluginId !== void 0) return error.pluginId;
	const id = typeof definition === "object" && definition !== null ? definition.id : void 0;
	return typeof id === "string" ? id : "<unknown>";
}
/**
* Creates the per-workbench extension host: installs plugins concurrently in config order,
* owns the registry, preferences and diagnostics, and tears everything down exactly once.
* Hosts never share state, even when created from the same definitions.
* @param options Plugins in config order and host services.
*/
function createExtensionHost(options) {
	const { services } = options;
	const listeners = /* @__PURE__ */ new Set();
	/** Notifies host subscribers; a throwing listener never blocks the others. */
	function notify() {
		for (const listener of [...listeners]) try {
			listener();
		} catch (error) {
			queueMicrotask(() => {
				throw error;
			});
		}
	}
	const scope = createScope();
	const registry = createRegistry(notify);
	const diagnostics = createDiagnosticsLog(notify);
	let sequence = 0;
	const internals = {
		registry,
		diagnostics,
		scope,
		context: services.context,
		preferences: createPreferenceStore(services.storage, notify, {
			namespace: services.storageNamespace,
			signal: scope.signal
		}),
		storageNamespace: services.storageNamespace,
		nextSequence: () => sequence++,
		notify
	};
	const builtinIds = /* @__PURE__ */ new Set();
	/** Contributions whose `available` threw; hidden for good (no retry). */
	const failedPredicates = /* @__PURE__ */ new WeakSet();
	const seen = /* @__PURE__ */ new Set();
	const plugins = [];
	options.plugins.forEach((entry, index) => {
		const { definition, options: pluginOptions } = normalizeEntry(entry);
		try {
			defineWorkbenchPlugin(definition);
			if (seen.has(definition.id)) throw new PluginDefinitionError("duplicate plugin id; the first configured entry is kept", definition.id);
		} catch (error) {
			diagnostics.record({
				pluginId: attributedId(error, definition),
				phase: "load",
				error
			});
			return;
		}
		seen.add(definition.id);
		plugins.push(installPlugin(definition, pluginOptions, index, internals));
	});
	const stopContext = services.context.subscribe(notify);
	const ready = Promise.all(plugins.map((plugin) => plugin.settled)).then(() => {});
	/**
	* Evaluates `devOnly` and the `available` predicate of one contribution.
	* @param contribution Committed contribution.
	* @param context Surface context.
	*/
	function isAvailable(contribution, context) {
		if (failedPredicates.has(contribution)) return false;
		if (contribution.devOnly && context.source.mode !== "dev") return false;
		if (!contribution.available) return true;
		try {
			return Boolean(contribution.available(context));
		} catch (error) {
			failedPredicates.add(contribution);
			diagnostics.record({
				pluginId: contribution.pluginId,
				contributionId: contribution.id,
				phase: "callback",
				error
			});
			return false;
		}
	}
	/**
	* Registers an app-owned `builtin:` contribution, committed and notified immediately.
	* @param contribution Contribution with a local id.
	*/
	function registerBuiltin(contribution) {
		if (!scope.active) return NOOP;
		assertKnownKind(contribution, BUILTIN_NAMESPACE);
		const id = `${BUILTIN_NAMESPACE}:${String(contribution.id)}`;
		if (!parseQualifiedId(id)) throw new Error(`[histoire] invalid built-in contribution id ${JSON.stringify(contribution.id)}`);
		if (registry.get(id)) throw new Error(`[histoire] duplicate built-in contribution "${id}"`);
		const order = typeof contribution.order === "number" && Number.isFinite(contribution.order) ? contribution.order : 0;
		const entry = {
			contribution: qualifyContribution(contribution, BUILTIN_NAMESPACE, id),
			rank: {
				builtin: true,
				order,
				configIndex: -1,
				sequence: sequence++
			},
			owner: scope.signal
		};
		builtinIds.add(id);
		registry.commit([entry]);
		return () => {
			if (registry.get(id) !== entry) return;
			builtinIds.delete(id);
			registry.remove([id]);
		};
	}
	let disposal;
	return {
		ready,
		contributions: (kind) => registry.contributions(kind),
		available: (kind, context) => registry.contributions(kind).filter((contribution) => isAvailable(contribution, context)),
		registerBuiltin,
		subscribe(listener) {
			if (!scope.active) return NOOP;
			const entry = () => listener();
			listeners.add(entry);
			return () => listeners.delete(entry);
		},
		mount: (contributionId, container, context, mountOptions = {}) => mountContribution(registry.get(contributionId), contributionId, container, context, mountOptions, diagnostics.record),
		reportViewError(contributionId, error, phase) {
			const entry = registry.get(contributionId);
			if (entry && scope.active) diagnostics.record({
				pluginId: entry.contribution.pluginId,
				contributionId,
				phase,
				error
			});
		},
		run(contributionId, context, runOptions) {
			const runnable = resolveRunnable(registry, contributionId);
			if (!runnable) return Promise.reject(/* @__PURE__ */ new Error(`[histoire] no runnable contribution "${contributionId}"`));
			const { entry } = runnable;
			return runAction({
				run: runnable.run,
				context,
				signals: [entry.owner, runOptions?.signal],
				onError: (error) => diagnostics.record({
					pluginId: entry.contribution.pluginId,
					contributionId,
					phase: "run",
					error
				})
			});
		},
		diagnostics: () => diagnostics.list(),
		dispose() {
			if (disposal) return disposal;
			disposal = Promise.resolve();
			stopContext();
			scope.retire();
			registry.batch(() => {
				for (const plugin of [...plugins].reverse()) plugin.dispose();
				registry.remove([...builtinIds]);
				builtinIds.clear();
			});
			listeners.clear();
			return disposal;
		}
	};
}
//#endregion
//#region node_modules/@histoire/app/node_modules/@histoire/plugin-kit/dist/host/manifest.js
/**
* Wraps one lazy manifest entry in a definition the host can install immediately. The module
* import runs inside `setup`, so the host never waits for plugin code before the workbench
* paints; a failed import or an invalid export becomes an attributed setup diagnostic and
* never affects sibling plugins.
* @param entry Manifest entry.
*/
function lazyPlugin(entry) {
	return {
		definition: {
			id: entry.id,
			apiVersion: entry.apiVersion,
			async setup(api) {
				const loaded = (await entry.load()).default;
				if (api.signal.aborted) return;
				defineWorkbenchPlugin(loaded);
				if (loaded.id !== entry.id) throw new PluginDefinitionError(`client entry exports plugin "${loaded.id}"; expected "${entry.id}"`, entry.id);
				return loaded.setup(api);
			}
		},
		options: entry.options
	};
}
/**
* Converts a book's own plugin manifest into host plugins, keeping config order. Only documents
* served by the book (standalone, source-origin explorer) use it; remote hosts import plugins
* explicitly and never evaluate a book's modules.
* @param entries Manifest entries.
*/
function lazyWorkbenchPlugins(entries) {
	return entries.map(lazyPlugin);
}
//#endregion
//#region ../../../../../__resolved__virtual:$histoire-workbench-plugins
var workbenchPlugins = [];
//#endregion
export { lazyWorkbenchPlugins as n, createExtensionHost as r, workbenchPlugins as t };
