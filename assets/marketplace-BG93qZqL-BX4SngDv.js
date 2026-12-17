const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/_virtual__histoire-marketplace-official-DPY-hOKl.js","assets/_virtual__histoire-marketplace-official-BnptRgrA.js"])))=>i.map(i=>d[i]);
import { provide, watch, ref, computed, inject, markRaw, shallowRef, nextTick, toRef } from "./b-vue--8DWN1iH.js";import { filterCatalog, manualConfigSteps, searchCatalog, packageCommand, sortCatalog, catalogFacets } from "./dist-AS4Ta3cT.js";
import { t as __vitePreload } from "./preload-helper-B30mSam1.js";
import { s as createClientUuid } from "./sandbox-shared-BFBQn1_a-CDP6oLZW.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/ui-channel-BPYj8uw2.js
/** HMR exists only in development; static bundles fold away transport access. */
function isUiChannelAvailable() {
	return false;
}
/** HMR custom transport deliberately has no deployed HTTP fallback. */
function sendUiEvent(event, payload) {
	return false;
}
/** Subscribe without keeping any channel authority in static builds. */
function onUiEvent(event, callback) {
	return () => void 0;
}
//#endregion
//#region node_modules/@histoire/app/dist/bundled/chunks/marketplace-BG93qZqL.js
/** Debounce channel reads and retire listeners immediately, including during the delay. */
function createDebouncedCatalogClient(client) {
	let cancel;
	/** One pending read owns its timer, signal and eventual channel listener. */
	function catalog(query, options = {}) {
		cancel?.();
		const snapshot = JSON.parse(JSON.stringify(query));
		return new Promise((resolve, reject) => {
			const controller = new AbortController();
			let settled = false;
			let timer;
			/** Clear both scheduled and active work exactly once. */
			function finish(error, page) {
				if (settled) return;
				settled = true;
				clearTimeout(timer);
				options.signal?.removeEventListener("abort", abort);
				if (cancel === abort) cancel = void 0;
				if (error) reject(error);
				else resolve(page);
			}
			/** Retired requests cannot keep a channel listener or publish a late reply. */
			function abort() {
				controller.abort();
				finish(new DOMException("Request aborted", "AbortError"));
			}
			cancel = abort;
			options.signal?.addEventListener("abort", abort, { once: true });
			if (options.signal?.aborted) abort();
			else timer = setTimeout(() => {
				client.catalog(snapshot, {
					...options,
					signal: controller.signal
				}).then((page) => finish(void 0, page), finish);
			}, 150);
		});
	}
	/** Owners call this on close or disposal; server jobs remain independent. */
	function disposeCatalog() {
		cancel?.();
	}
	return {
		...client,
		catalog,
		disposeCatalog
	};
}
/** Retain Discover collections across section mounts within one workbench. */
function createCatalogCollections(page, community) {
	const collections = shallowRef([]);
	const stopPage = watch(page, (value) => {
		if (value?.discover) collections.value = value.discover.collections;
	});
	const stopPrefs = watch(community, () => {
		collections.value = [];
	}, { flush: "sync" });
	/** Release collection observers with their workbench. */
	function dispose() {
		stopPage();
		stopPrefs();
	}
	return {
		collections,
		dispose
	};
}
/** Select a full server collection without installing pagination observers. */
function useCatalogCollections(store) {
	const collections = store.collections;
	const selectedCollection = computed(() => collections.value.find((collection) => collection.id === store.filters.value.collection));
	/** Query full membership rather than the bounded Discover sample. */
	function selectCollection(value) {
		store.setQuery("");
		store.setFilters({ collection: value.id });
		store.setView("all");
	}
	return {
		collections,
		selectedCollection,
		selectCollection
	};
}
/** Workbench lifetime owns restart observation; modal visits own only their reads. */
function createMarketplaceJobs(client, job, resume) {
	const key = `_histoire-marketplace-job:/lux-design-system/`;
	const reviewed = shallowRef();
	const admissions = /* @__PURE__ */ new Set();
	const restarting = ref(false);
	const restartError = ref();
	let disposed = false;
	let recovered = false;
	try {
		const saved = JSON.parse(sessionStorage.getItem(key) ?? "null");
		if (typeof saved?.jobId === "string" && typeof saved.request?.id === "string" && [
			"install",
			"update",
			"pin",
			"remove",
			"options"
		].includes(saved.request.kind) && ["restart", "ask"].includes(saved.request.prefs?.afterInstall)) {
			reviewed.value = {
				jobId: saved.jobId,
				request: saved.request,
				openPane: typeof saved.openPane === "string" ? saved.openPane : void 0
			};
			recovered = true;
		}
	} catch {}
	const postInstall = computed(() => {
		const value = reviewed.value;
		return value ? {
			jobId: value.jobId,
			pluginId: value.request.id,
			...value.openPane ? { openPane: value.openPane } : {}
		} : void 0;
	});
	/** Save on admission: the server-requested restart can tear down this document. */
	function persist() {
		try {
			if (reviewed.value) sessionStorage.setItem(key, JSON.stringify(reviewed.value));
			else sessionStorage.removeItem(key);
		} catch {}
	}
	/** Spotlight acknowledges only its receipt, never a newer job's destination. */
	function acknowledgePostInstall(jobId) {
		if (reviewed.value?.jobId !== jobId) return;
		reviewed.value = void 0;
		persist();
	}
	/** Recover navigation only from the same server receipt, never a stale local intent. */
	function receiveJob(value) {
		if (disposed) return;
		if (recovered) {
			recovered = false;
			const saved = reviewed.value;
			if (saved?.jobId === value.jobId && saved.request.id === value.id && saved.request.kind === value.kind) resume(saved.request);
			else if (saved) acknowledgePostInstall(saved.jobId);
		}
		job.value = value;
	}
	/** Atomically attach reviewed policy/destination to successful admission. */
	async function startJob(planId, hash, request, openPane, options) {
		restartError.value = void 0;
		const controller = new AbortController();
		admissions.add(controller);
		const snapshot = JSON.parse(JSON.stringify(request));
		try {
			const value = await client.startJob(planId, hash, {
				...options,
				signal: controller.signal
			});
			if (!disposed) {
				reviewed.value = {
					jobId: value.jobId,
					request: snapshot,
					...openPane ? { openPane } : {}
				};
				persist();
				job.value = value;
			}
			return value;
		} finally {
			admissions.delete(controller);
		}
	}
	/**
	* Resumes a job held by ask mode; the server then asks the dev proxy to replace the
	* dev server process. A manual `restart` wait has nothing to resume from the browser.
	*/
	async function restartJob(value = job.value) {
		if (disposed || value?.awaiting !== "continue" || value.status !== "running" || restarting.value) return false;
		restarting.value = true;
		restartError.value = void 0;
		let accepted = false;
		try {
			accepted = client.continueJob(value.jobId);
		} catch {}
		if (!disposed) {
			if (!accepted && job.value?.jobId === value.jobId) restartError.value = "Could not restart dev server. Try Restart now again.";
			restarting.value = false;
		}
		return accepted;
	}
	/** Stop observers without cancelling server work or deleting its recovery receipt. */
	function disposeJobs() {
		disposed = true;
		for (const controller of admissions) controller.abort();
	}
	return {
		reviewedJob: reviewed,
		postInstall,
		restarting,
		restartError,
		startJob,
		restartJob,
		receiveJob,
		acknowledgePostInstall,
		disposeJobs
	};
}
/** Track modal read visits independently of server job admission. */
function createMarketplaceReads() {
	const cleanups = /* @__PURE__ */ new Set();
	/** Register retirement of one mounted read owner; unregister at scope disposal. */
	function onClose(cleanup) {
		cleanups.add(cleanup);
		return () => {
			cleanups.delete(cleanup);
		};
	}
	/** Close invalidates reads before Vue unmounts their consumers. */
	function abortReads() {
		for (const cleanup of cleanups) cleanup();
	}
	return {
		onClose,
		abortReads
	};
}
/** Retain project update inventory until its workbench is disposed. */
function createPluginUpdates(store, dev) {
	const entries = shallowRef([]);
	const loading = ref(false);
	const error = ref("");
	const acknowledged = ref();
	const receiptKey = `_histoire-marketplace-acknowledged:/lux-design-system/`;
	try {
		acknowledged.value = sessionStorage.getItem(receiptKey) ?? void 0;
	} catch {}
	let connected = false;
	let disposed = false;
	let cached;
	let controller;
	const available = computed(() => entries.value.filter((item) => store.prefs.value.skippedVersions[item.id] !== item.to));
	const count = computed(() => available.value.length);
	const preferenceKey = computed(() => JSON.stringify([store.prefs.value.community, store.prefs.value.skippedVersions]));
	const newPlugin = computed(() => {
		const job = store.job.value;
		return job?.kind === "install" && job.status === "succeeded" && acknowledged.value !== job.jobId ? job.id : void 0;
	});
	/** Coalesce workbench reads; changed consent retires the earlier request. */
	async function refresh(force = false) {
		if (!connected || disposed || !dev) return;
		const key = preferenceKey.value;
		if (!force && (loading.value || cached?.key === key && Date.now() - cached.refreshedAt < 36e5)) return;
		controller?.abort();
		const current = controller = new AbortController();
		loading.value = true;
		error.value = "";
		try {
			const value = await store.client.updates(store.prefs.value, { signal: current.signal });
			if (!current.signal.aborted) {
				entries.value = value;
				cached = {
					key,
					refreshedAt: Date.now()
				};
			}
		} catch (cause) {
			if (!current.signal.aborted) error.value = cause instanceof Error ? cause.message : "Could not check updates";
		} finally {
			if (controller === current) loading.value = false;
		}
	}
	/** Keep successful update receipts from leaving an obsolete rail badge. */
	function completed() {
		const job = store.job.value;
		if (job?.status !== "succeeded") return;
		entries.value = entries.value.filter((item) => item.id !== job.id || !["update", "remove"].includes(job.kind));
		cached = void 0;
	}
	/** Acknowledgement follows the receipt, rather than hiding future installs. */
	function acknowledge() {
		const job = store.job.value;
		if (job?.kind !== "install" || job.status !== "succeeded") return;
		acknowledged.value = job.jobId;
		try {
			sessionStorage.setItem(receiptKey, job.jobId);
		} catch {}
	}
	const stops = dev ? [watch(preferenceKey, () => {
		refresh(true);
	}), watch(store.job, completed)] : [];
	/** Begin inventory reads with the owning workbench connection. */
	function connect() {
		connected = true;
		refresh();
	}
	/** Retire pending reads without depending on rail or settings mounts. */
	function dispose() {
		disposed = true;
		stops.forEach((stop) => stop());
		controller?.abort();
		loading.value = false;
	}
	return {
		available,
		count,
		loading,
		error,
		newPlugin,
		acknowledge,
		refresh,
		connect,
		dispose
	};
}
/**
* Describe current server work consistently across marketplace surfaces.
* @param job Server-owned receipt, when admitted.
* @param step Explicit progress-list step; omitted for current activity text.
*/
function jobProgressLabel(job, step) {
	if (!step) {
		if (job?.awaiting === "restart") return "Restart the dev server to finish";
		if (job?.awaiting) return "Restart required";
		if (job?.status === "cancelled") return `${job.kind === "update" ? "Update" : "Install"} cancelled`;
	}
	return {
		/** Package metadata resolution. */ resolve: step ? `Resolved ${job?.id}@${job?.version}` : "Resolving plugin",
		/** Package manager execution. */ install: step ? "Installed package" : "Installing package",
		/** Guarded config write. */ config: step ? "Updated histoire.config.ts" : "Updating histoire.config.ts",
		/** Dev proxy replaces its runtime. */ restart: "Restarting dev server",
		/** Successor confirms plugin load. */ load: "Loading plugin"
	}[step ?? job?.steps.find((step) => step.state === "running")?.id ?? "resolve"];
}
/** Keep sequential settings work alive independently of mounted surfaces. */
function createSettingsJobs(store, dev) {
	const preparing = ref();
	const active = shallowRef();
	const error = ref("");
	const manager = shallowRef();
	const queue = ref([]);
	const handled = /* @__PURE__ */ new Set();
	const storageKey = `_histoire-settings-job:/lux-design-system/`;
	let controller;
	let disposed = false;
	const busy = computed(() => Boolean(preparing.value || active.value?.status === "running" || store.job.value?.status === "running"));
	const step = computed(() => jobProgressLabel(active.value));
	const request = computed(() => store.reviewedJob.value?.request);
	const recoveredId = request.value && [
		"pin",
		"remove",
		"update"
	].includes(request.value.kind) ? store.reviewedJob.value?.jobId : void 0;
	try {
		const saved = JSON.parse(sessionStorage.getItem(storageKey) ?? "null");
		if (recoveredId && Array.isArray(saved)) queue.value = saved.filter((item) => typeof item?.id === "string" && typeof item?.to === "string" && item.breaking === false);
	} catch {}
	/** Queue is the only settings-owned receipt; reviewed intent belongs to the store. */
	function persist() {
		try {
			if (queue.value.length) sessionStorage.setItem(storageKey, JSON.stringify(queue.value));
			else sessionStorage.removeItem(storageKey);
		} catch {}
	}
	const stopQueue = watch(queue, persist, {
		deep: true,
		flush: "sync",
		immediate: true
	});
	/** Route errors through the wizard's existing failure surface and retained receipt. */
	function showFailure(change = request.value) {
		queue.value = [];
		if (change) store.startInstall(change);
	}
	/** Plan before starting; read-only results reuse the shared manual flow. */
	async function run(change) {
		if (disposed || busy.value) return;
		const request = {
			...change,
			prefs: JSON.parse(JSON.stringify(change.prefs))
		};
		preparing.value = change.id;
		error.value = "";
		const current = controller = new AbortController();
		try {
			const plan = await store.client.plan(request, { signal: current.signal });
			if (current.signal.aborted) return;
			manager.value = plan.packageManager;
			if (plan.manual) {
				queue.value = [];
				store.startInstall(request, plan);
				return;
			}
			const job = await store.startJob(plan.planId, plan.hash, request);
			if (!current.signal.aborted) {
				active.value = job;
				await observe(job);
			}
		} catch (cause) {
			if (!current.signal.aborted) {
				error.value = cause instanceof Error ? cause.message : "Plugin change failed";
				showFailure(request);
			}
		} finally {
			if (controller === current) preparing.value = void 0;
		}
	}
	/** Expose the running receipt immediately, then advance after confirmed load. */
	async function observe(job) {
		if (disposed || !job) return;
		if (job.jobId !== active.value?.jobId && job.jobId !== recoveredId) {
			if (!active.value && !preparing.value) queue.value = [];
			return;
		}
		active.value = job;
		if (handled.has(job.jobId)) return;
		if (job.status !== "running") handled.add(job.jobId);
		if (job.status === "failed") {
			error.value = job.failure?.message ?? "Plugin change failed";
			showFailure();
		} else if (job.status === "cancelled") queue.value = [];
		else if (job.status === "succeeded") {
			const next = queue.value.shift();
			if (next) {
				preparing.value = void 0;
				await run({
					kind: "update",
					id: next.id,
					version: next.to,
					prefs: store.prefs.value
				});
			}
		}
	}
	/** Explicit row action delegates to workbench-owned restart/continuation policy. */
	async function restart() {
		await store.restartJob(active.value);
	}
	/** Breaking updates always enter the review dialog; safe updates remain ordered. */
	async function updateAll(updates) {
		if (busy.value) return;
		const breaking = updates.find((item) => item.breaking);
		if (breaking) store.openUpdate(breaking.id);
		queue.value = updates.filter((item) => !item.breaking);
		const first = queue.value.shift();
		if (first) await run({
			kind: "update",
			id: first.id,
			version: first.to,
			prefs: store.prefs.value
		});
	}
	const stop = dev ? watch(store.job, (job) => {
		observe(job);
	}, { immediate: true }) : void 0;
	/** Retire browser work while preserving restart recovery and server ownership. */
	function dispose() {
		disposed = true;
		stop?.();
		stopQueue();
		controller?.abort();
		preparing.value = void 0;
	}
	return {
		active,
		preparing,
		busy,
		step,
		error: computed(() => error.value || (active.value?.jobId === store.job.value?.jobId ? store.restartError.value : "")),
		manager,
		run,
		updateAll,
		restart,
		dispose
	};
}
/** Keep server error codes available to wizard recovery actions. */
function requestError(error) {
	return Object.assign(new Error(error.message), error);
}
/** Count facets over the actual offline result set. */
function staticPage(entries, query) {
	const collection = query.filters?.collection;
	const members = collection ? entries.filter((entry) => entry.manifest.collections?.includes(collection)) : entries;
	const ranked = searchCatalog(members, query.query);
	const matches = sortCatalog(filterCatalog(ranked, query.filters), query.sort);
	const facets = catalogFacets(ranked, query.filters);
	const offset = Math.max(0, Number.parseInt(query.cursor ?? "0", 10) || 0);
	const limit = Math.max(1, Math.min(60, query.limit ?? 30));
	return {
		entries: matches.slice(offset, offset + limit),
		total: matches.length,
		...offset + limit < matches.length ? { cursor: String(offset + limit) } : {},
		facets,
		project: {
			frameworks: [],
			signals: []
		},
		sources: {
			official: "ok",
			community: "off"
		}
	};
}
/** Provide copyable, non-executable instructions in static books. */
function staticPlan(request, detail) {
	const name = request.prefs.packageManager === "auto" ? "npm" : request.prefs.packageManager;
	const removing = request.kind === "remove";
	const command = packageCommand({
		name,
		workspaceRoot: false
	}, {
		...request,
		version: request.version ?? detail.latest
	});
	return {
		planId: `static:${detail.id}`,
		hash: "",
		packageManager: {
			name,
			source: "override"
		},
		files: [],
		warnings: [],
		manual: {
			reason: "static",
			steps: [...request.kind === "options" ? [] : [{
				title: removing ? "Remove package" : "Install package",
				code: command.display
			}], ...manualConfigSteps(request, detail)]
		}
	};
}
/** Create correlated wrappers without capturing transport authority in static builds. */
function createMarketplaceClient(options = {}) {
	const transport = options.transport ?? {
		available: isUiChannelAvailable,
		send: sendUiEvent,
		on: onUiEvent
	};
	const loadOfficial = options.loadOfficial ?? (() => globalThis["__vitest_browser_runner__"].wrapDynamicImport(() => __vitePreload(() => import("./_virtual__histoire-marketplace-official-DPY-hOKl.js"), __vite__mapDeps([0,1]))).then((module) => module.officialPlugins));
	/** One request owner handles correlation, abort, deadline and synchronous send errors. */
	function request(event, result, field, payload, requestOptions = {}) {
		return new Promise((resolve, reject) => {
			const signal = requestOptions.signal;
			if (signal?.aborted) {
				reject(new DOMException("Request aborted", "AbortError"));
				return;
			}
			if (!transport.available()) {
				reject(requestError({
					code: "unavailable",
					message: "Plugin jobs require a development server"
				}));
				return;
			}
			const requestId = createClientUuid();
			let off = () => {};
			let timer;
			let settled = false;
			/** Release every acquired listener even if transport send throws. */
			function finish(error, value) {
				if (settled) return;
				settled = true;
				off();
				clearTimeout(timer);
				signal?.removeEventListener("abort", abort);
				if (error) reject(error);
				else resolve(value);
			}
			/** Abort only this browser listener; explicit cancelJob owns job cancellation. */
			function abort() {
				finish(new DOMException("Request aborted", "AbortError"));
			}
			try {
				off = transport.on(result, (reply) => {
					if (reply?.requestId !== requestId) return;
					if (reply.error) finish(requestError(reply.error));
					else if (Object.hasOwn(reply, field)) finish(void 0, reply[field]);
				});
				signal?.addEventListener("abort", abort, { once: true });
				timer = setTimeout(() => finish(/* @__PURE__ */ new Error("Plugin marketplace request timed out")), requestOptions.timeoutMs ?? options.timeoutMs ?? 15e3);
				if (signal?.aborted) abort();
				else if (!transport.send(event, {
					...payload,
					requestId
				})) finish(requestError({
					code: "unavailable",
					message: "Plugin marketplace is unavailable"
				}));
			} catch (error) {
				finish(error);
			}
		});
	}
	/** Read bundled metadata or throw a stable unknown-package error. */
	async function offlineDetail(id, requestOptions) {
		requestOptions?.signal?.throwIfAborted();
		const entries = await loadOfficial();
		requestOptions?.signal?.throwIfAborted();
		const detail = entries.find((entry) => entry.id === id);
		if (!detail) throw requestError({
			code: "not-found",
			message: "Plugin not found"
		});
		const versions = detail.versions.map((version) => !version.compatible && !version.reason ? {
			...version,
			reason: (version.version === detail.latest ? detail.compatible.reason : void 0) ?? "Incompatible with this project"
		} : version);
		return {
			...detail,
			versions
		};
	}
	return {
		/** Query catalog; static books never contact the registry. */
		async catalog(query, requestOptions) {
			if (transport.available()) return request("histoire:ui:marketplace-catalog", "histoire:ui:marketplace-catalog-result", "page", { query }, requestOptions);
			requestOptions?.signal?.throwIfAborted();
			const entries = await loadOfficial();
			requestOptions?.signal?.throwIfAborted();
			return staticPage(entries, query);
		},
		/** Read declarative plugin details. */
		detail(id, prefs, requestOptions) {
			const version = requestOptions?.version;
			return transport.available() ? request("histoire:ui:marketplace-detail", "histoire:ui:marketplace-detail-result", "detail", {
				id,
				prefs,
				...version ? { version } : {}
			}, requestOptions) : offlineDetail(id, requestOptions);
		},
		/** Read compatible target notes and migrations from the development server. */
		updateDetail(id, prefs, requestOptions) {
			return request("histoire:ui:marketplace-update-detail", "histoire:ui:marketplace-update-detail-result", "detail", {
				id,
				prefs
			}, requestOptions);
		},
		/** Prepare changes, or copyable manual instructions in a static book. */
		async plan(change, requestOptions) {
			if (transport.available()) return request("histoire:ui:marketplace-plan", "histoire:ui:marketplace-plan-result", "plan", { request: change }, requestOptions);
			return staticPlan(change, await offlineDetail(change.id, requestOptions));
		},
		/** Start a reviewed plan; completion comes from subscribeJob. */
		startJob(planId, hash, requestOptions) {
			return request("histoire:ui:marketplace-job-start", "histoire:ui:marketplace-job-state", "job", {
				planId,
				hash
			}, requestOptions);
		},
		/** Read current or most recent job. */
		currentJob(requestOptions) {
			return request("histoire:ui:marketplace-job-current", "histoire:ui:marketplace-job-state", "job", {}, requestOptions);
		},
		/** Explicit cancellation is separate from abandoning a request listener. */
		cancelJob(jobId) {
			return transport.available() && transport.send("histoire:ui:marketplace-job-cancel", { jobId });
		},
		/** Continue a reviewed job paused before its config write. */
		continueJob(jobId) {
			return transport.available() && transport.send("histoire:ui:marketplace-job-continue", { jobId });
		},
		/** Observe live job snapshots; correlate private errors through request promises. */
		subscribeJob(callback) {
			if (!transport.available()) return () => {};
			return transport.on("histoire:ui:marketplace-job-state", (event) => {
				if ("job" in event && event.job) callback(event.job);
			});
		},
		/** Read compatible updates from the server's installed inventory. */
		updates(prefs, requestOptions) {
			return request("histoire:ui:marketplace-updates", "histoire:ui:marketplace-updates-result", "updates", { prefs }, requestOptions);
		}
	};
}
/** Shared workbench client; no I/O occurs until a consumer calls a wrapper. */
var marketplaceClient = createMarketplaceClient();
/** Create one modal, preference and job owner without global reactive state. */
function createMarketplaceStore(options) {
	const client = createDebouncedCatalogClient(options.client ?? marketplaceClient);
	/** Whether the native modal is visible. */
	const open = ref(false);
	/** Active local screen. */
	const view = ref("discover");
	/** Search retained across sections and nested flows. */
	const query = ref("");
	/** Current catalog facets. */
	const filters = ref({});
	/** Catalog ordering. */
	const sort = ref("relevance");
	/** Package shown by detail or install. */
	const selectedId = ref();
	/** Requested detail tab, independent of asynchronous metadata reads. */
	const detailTab = ref("overview");
	/** Requested wizard action, including options. */
	const installRequest = shallowRef();
	/** Copyable instructions for read-only projects. */
	const manualPlan = shallowRef();
	/** Latest server-owned job, retained while the modal is closed. */
	const job = shallowRef();
	/** Browser-local preferences shared with settings. */
	const prefs = toRef(options.settings.state, "marketplace");
	/** Connected element receiving focus after dismissal. */
	const opener = shallowRef();
	/** Independent update-dialog package selection. */
	const updateTarget = ref();
	/** Latest successful catalog response, preserved during refresh failures. */
	const page = shallowRef();
	/** Section the current page was requested for; views ignore the other section's page while theirs loads. */
	const pageView = shallowRef();
	/** Whether the latest catalog request is pending. */
	const loading = ref(false);
	/** Latest catalog failure; browse renders the shared error state. */
	const error = ref();
	/** Parent screens used by breadcrumb navigation. */
	const history = ref([]);
	const jobs = createMarketplaceJobs(client, job, startInstall);
	let connected = false;
	let disposed = false;
	let offJob;
	let currentController;
	let catalogController;
	const reads = createMarketplaceReads();
	const collections = createCatalogCollections(page, () => prefs.value.community);
	const serviceOwner = {
		client,
		prefs,
		job,
		reviewedJob: jobs.reviewedJob,
		restartError: jobs.restartError,
		startJob: jobs.startJob,
		restartJob: jobs.restartJob,
		startInstall,
		openUpdate
	};
	const updates = createPluginUpdates(serviceOwner, options.dev ?? false);
	const settingsJobs = createSettingsJobs(serviceOwner, options.dev ?? false);
	/** Latest query owns publication; closing or changing filters aborts stale reads. */
	async function loadCatalog() {
		catalogController?.abort();
		if (!open.value || disposed) return;
		const controller = catalogController = new AbortController();
		loading.value = true;
		error.value = void 0;
		try {
			const section = view.value === "discover" ? "discover" : "all";
			const result = await client.catalog({
				view: section,
				query: query.value,
				filters: filters.value,
				sort: sort.value,
				prefs: prefs.value
			}, { signal: controller.signal });
			if (!controller.signal.aborted) {
				page.value = result;
				pageView.value = section;
			}
		} catch (cause) {
			if (!controller.signal.aborted) error.value = cause instanceof Error ? cause.message : "Could not load plugins";
		} finally {
			if (catalogController === controller) loading.value = false;
		}
	}
	const stopCatalog = watch([
		open,
		query,
		filters,
		sort,
		() => prefs.value.community,
		() => view.value === "discover"
	], () => {
		loadCatalog();
	}, { deep: true });
	/** Start the shared subscription once and recover server-owned work on mount. */
	function connect() {
		if (connected || disposed) return;
		connected = true;
		offJob = client.subscribeJob((value) => {
			if (!disposed) jobs.receiveJob(value);
		});
		currentController = new AbortController();
		client.currentJob({ signal: currentController.signal }).catch(() => {});
		updates.connect();
	}
	/** Switch top-level sections while keeping search and facets. */
	function setView(value) {
		view.value = value;
		history.value = [];
		selectedId.value = void 0;
		installRequest.value = void 0;
		manualPlan.value = void 0;
	}
	/** Open from settings or another workbench action, retaining its focus target. */
	function openMarketplace(value = "discover", target) {
		if (!open.value) {
			const active = target ?? (typeof document !== "undefined" && document.activeElement instanceof HTMLElement ? document.activeElement : void 0);
			opener.value = active ? markRaw(active) : void 0;
			updates.refresh();
		}
		setView(value);
		open.value = true;
	}
	/** Dismiss UI only; server-owned jobs continue until explicit cancellation. */
	function close() {
		open.value = false;
		reads.abortReads();
		catalogController?.abort();
		loading.value = false;
		const target = opener.value;
		nextTick(() => {
			if (!open.value && target?.isConnected) target.focus();
		});
	}
	/** Save the parent screen before entering a nested flow. */
	function visit(value) {
		if (!open.value) openMarketplace();
		history.value.push({
			view: view.value,
			selectedId: selectedId.value,
			detailTab: detailTab.value,
			installRequest: installRequest.value,
			manualPlan: manualPlan.value
		});
		view.value = value;
	}
	/** Show declarative plugin metadata. */
	function showPlugin(id, tab = "overview") {
		visit("detail");
		detailTab.value = tab;
		selectedId.value = id;
		installRequest.value = tab === "options" ? {
			kind: "options",
			id,
			prefs: prefs.value
		} : void 0;
	}
	/** Enter the install wizard with the selected action. */
	function startInstall(request, plan) {
		visit("install");
		selectedId.value = request.id;
		installRequest.value = request;
		manualPlan.value = plan;
	}
	/** Restore the immediate parent flow rather than guessing a route. */
	function back() {
		const parent = history.value.pop();
		if (!parent) {
			setView("all");
			return;
		}
		view.value = parent.view;
		selectedId.value = parent.selectedId;
		detailTab.value = parent.detailTab;
		installRequest.value = parent.installRequest;
		manualPlan.value = parent.manualPlan;
	}
	/** Select an update without navigating away from settings. */
	function openUpdate(id) {
		updateTarget.value = id;
	}
	/** Typing a query leaves Discover and exposes matching plugins. */
	function setQuery(value) {
		query.value = value;
		if (view.value === "discover" && value) setView("all");
	}
	/** Replace the facet selection without sharing mutable caller state. */
	function setFilters(value) {
		filters.value = JSON.parse(JSON.stringify(value));
	}
	/** Release only this workbench's listeners and requests; never cancel its job. */
	function dispose() {
		disposed = true;
		reads.abortReads();
		updates.dispose();
		settingsJobs.dispose();
		collections.dispose();
		jobs.disposeJobs();
		offJob?.();
		currentController?.abort();
		catalogController?.abort();
		client.disposeCatalog();
		stopCatalog();
	}
	return {
		updates,
		settingsJobs,
		collections: collections.collections,
		onClose: reads.onClose,
		reviewedJob: jobs.reviewedJob,
		postInstall: jobs.postInstall,
		restarting: jobs.restarting,
		restartError: jobs.restartError,
		startJob: jobs.startJob,
		restartJob: jobs.restartJob,
		acknowledgePostInstall: jobs.acknowledgePostInstall,
		open,
		view,
		query,
		filters,
		sort,
		selectedId,
		detailTab,
		installRequest,
		manualPlan,
		job,
		prefs,
		opener,
		updateTarget,
		history,
		page,
		pageView,
		loading,
		error,
		client,
		connect,
		setView,
		openMarketplace,
		close,
		showPlugin,
		startInstall,
		back,
		openUpdate,
		setQuery,
		setFilters,
		loadCatalog,
		dispose
	};
}
/** Nearest workbench owns every marketplace surface. */
var marketplaceKey = Symbol("histoire-marketplace");
/** Install once beneath the standalone Histoire provider. */
function provideMarketplaceStore(store) {
	provide(marketplaceKey, store);
}
/** Owning workbench store, or `undefined` in embedded shells that omit the marketplace. */
function useOptionalMarketplaceStore() {
	return inject(marketplaceKey, void 0);
}
/** Resolve the owning workbench without a global fallback. */
function useMarketplaceStore() {
	const store = inject(marketplaceKey);
	if (!store) throw new Error("Marketplace requires a workbench provider");
	return store;
}
//#endregion
export { useMarketplaceStore as a, useCatalogCollections as i, jobProgressLabel as n, useOptionalMarketplaceStore as o, provideMarketplaceStore as r, createMarketplaceStore as t };
