import { T as useLoadingDelay, p as LoadingDelayBoundary } from "./controls-DpdwHd4q-B-vQPCyU.js";
import { $l as validateProjectTestCollection, Sl as getHistoireTargetKey, qc as HistoireSdkError } from "./vendor-Dus3wX5f.js";import { withCtx, defineComponent, provide, watch, renderSlot, Fragment, openBlock, ref, renderList, onBeforeUnmount, computed, inject, createElementBlock, createCommentVNode, unref, createBlock, shallowRef, createVNode } from "./b-vue--8DWN1iH.js";import { createHistoireTestSummary, formatTestError } from "./dist-AS4Ta3cT.js";
import { K as BUILTIN_INSPECTOR_TABS, j as useHistoireContext } from "./extensions-D4ZHok30-y7eVFxLk.js";
import { r as parseQualifiedId } from "./ids-DwcfmkbI.js";
import { t as createContributionKeys } from "./keys-DWIOS_k-.js";
import { a as useExtensionHost } from "./WorkbenchPanelAction-SLby10Vh-BgzEcOYs.js";
import { t as ExtensionView_default } from "./icons-DTQZo5sE-BixrsptU.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/model-BTiY50xy.js
/** Source tuple keeps stale background completion from gaining publication authority. */
function sourceKey(snapshot) {
	return JSON.stringify([
		snapshot.source?.sourceId,
		snapshot.source?.epoch,
		snapshot.source?.revision
	]);
}
/** Discover definitions once on connection and coalesce affected stories without running tests. */
function createWorkbenchTestDiscovery(options, owner) {
	const status = shallowRef("idle");
	const error = shallowRef(null);
	const progress = shallowRef({
		completed: 0,
		total: 0
	});
	const pending = /* @__PURE__ */ new Set();
	let project = !!options.collectProject;
	let force = false;
	let active = true;
	let suspended = 0;
	let blocked = false;
	let identity;
	let publication;
	let request;
	/** Microtask admission coalesces HMR and lets explicit execution win first. */
	function schedule() {
		queueMicrotask(() => {
			drain();
		});
	}
	/** Aborted promises may settle late; only current request can publish or reschedule. */
	function cancel(preserve = false) {
		const previous = request;
		request = void 0;
		previous?.abort.abort();
		if (preserve && previous) {
			force ||= previous.force;
			if (previous.storyId) pending.add(previous.storyId);
			else project = !!options.collectProject;
		}
		if (status.value === "collecting") status.value = "idle";
	}
	/** Source changes retire requests; metadata-only publications retain collected evidence. */
	function refresh() {
		if (!active) return;
		const snapshot = owner.snapshot();
		const nextIdentity = JSON.stringify([snapshot.source?.sourceId, snapshot.source?.epoch]);
		const nextPublication = snapshot.source?.revision;
		if (identity !== nextIdentity) {
			cancel();
			pending.clear();
			project = !!options.collectProject;
			force = false;
			blocked = false;
			error.value = null;
			status.value = "idle";
			identity = nextIdentity;
		} else if (publication !== nextPublication) {
			cancel(true);
			blocked = false;
			error.value = null;
			if (status.value === "error") status.value = "idle";
		}
		publication = nextPublication;
		if (snapshot.status !== "ready" || snapshot.stale) cancel(true);
		else schedule();
	}
	/** Changed hidden variants must be discovered even with Watch disabled. */
	function invalidate(storyId) {
		if (!active || !options.collectProject && !options.collectStory) return;
		cancel(true);
		pending.add(storyId);
		blocked = false;
		schedule();
	}
	/** One request collects all variants; exact target/evidence checks protect concurrent preview facts. */
	async function drain() {
		const snapshot = owner.snapshot();
		if (!active || suspended || request || blocked || owner.running() || snapshot.status !== "ready" || snapshot.stale || snapshot.source?.mode !== "dev") return;
		if (!project && !pending.size) return;
		const storyId = !project && options.collectStory ? pending.values().next().value : void 0;
		const collect = storyId ? (signal, publish, collectionOptions) => options.collectStory(storyId, signal, publish, collectionOptions) : options.collectProject;
		if (!collect) return;
		if (storyId) pending.delete(storyId);
		else {
			project = false;
			pending.clear();
		}
		const targets = snapshot.catalog.stories.filter((story) => !story.docsOnly && (!storyId || story.id === storyId)).flatMap((story) => story.variants.map((variant) => ({
			storyId: story.id,
			variantId: variant.id
		})));
		const evidence = new Map(targets.map((target) => [getHistoireTargetKey(target), owner.entries().get(getHistoireTargetKey(target))]));
		const epochs = new Map(targets.map((target) => [target.storyId, owner.epoch(target.storyId)]));
		const source = sourceKey(snapshot);
		const current = {
			abort: new AbortController(),
			storyId,
			force
		};
		force = false;
		request = current;
		status.value = "collecting";
		error.value = null;
		progress.value = {
			completed: 0,
			total: targets.length
		};
		const admitted = new Set(targets.map(getHistoireTargetKey));
		const completed = /* @__PURE__ */ new Set();
		let runId;
		/** Partial publication advances our own evidence while preserving newer selected/execution facts. */
		function publish(result, terminal = false) {
			if (!active || request !== current || sourceKey(owner.snapshot()) !== source) return;
			validateProjectTestCollection(result, terminal ? targets : void 0);
			const execution = result.execution;
			if (execution.sourceId !== snapshot.source?.sourceId || execution.epoch !== snapshot.source?.epoch || execution.revision !== snapshot.source?.revision) throw new HistoireSdkError("STALE_REVISION", "Test discovery belongs to another source publication");
			if (runId && execution.runId !== runId) throw new HistoireSdkError("INVALID_ARGUMENT", "Test discovery operation changed");
			runId = execution.runId;
			for (const entry of result.variants) {
				const key = getHistoireTargetKey(entry.target);
				if (!admitted.has(key)) throw new HistoireSdkError("INVALID_ARGUMENT", "Test discovery target inventory changed");
				completed.add(key);
			}
			const valid = result.variants.filter((entry) => evidence.get(getHistoireTargetKey(entry.target)) === owner.entries().get(getHistoireTargetKey(entry.target)) && epochs.get(entry.target.storyId) === owner.epoch(entry.target.storyId));
			owner.apply(valid);
			for (const entry of valid) evidence.set(getHistoireTargetKey(entry.target), owner.entries().get(getHistoireTargetKey(entry.target)));
			progress.value = {
				completed: completed.size,
				total: targets.length
			};
		}
		try {
			const result = await collect(current.abort.signal, publish, current.force ? { force: true } : void 0);
			if (!active || request !== current || sourceKey(owner.snapshot()) !== source) return;
			publish(result, true);
			status.value = "completed";
		} catch (failure) {
			if (active && request === current && sourceKey(owner.snapshot()) === source) {
				error.value = failure;
				status.value = "error";
				blocked = true;
				if (storyId) pending.add(storyId);
				else project = true;
			}
		} finally {
			if (request === current) {
				request = void 0;
				schedule();
			}
		}
	}
	return {
		status,
		error,
		progress,
		refresh,
		invalidate,
		/** Capture owners pause background work; confirmed runner cleanup still owns lane release. */
		suspend() {
			suspended++;
			cancel(true);
			let released = false;
			return () => {
				if (released) return;
				released = true;
				suspended--;
				if (active && !suspended) schedule();
			};
		},
		/** Explicit Run all cancels background requests through same server lane. */
		preempt() {
			cancel();
			pending.clear();
			project = false;
			force = false;
			blocked = false;
			error.value = null;
		},
		/** Retry is explicit after dependency, transport, or collection failure. */
		retry() {
			cancel(true);
			blocked = false;
			project = !!options.collectProject;
			force = true;
			schedule();
		},
		/** No late collection may publish after model teardown. */
		close() {
			active = false;
			cancel();
			pending.clear();
		}
	};
}
/** Prefer one project worker or one worker per changed story, preserving finite fallback. */
function createWorkbenchTestJobs(targets, options, project) {
	if (project && options.runProject) return [{
		targets,
		bulk: true,
		run: options.runProject
	}];
	if (options.runStory) {
		const stories = /* @__PURE__ */ new Map();
		for (const target of targets) stories.set(target.storyId, [...stories.get(target.storyId) ?? [], target]);
		return [...stories].map(([storyId, targets]) => ({
			targets,
			bulk: true,
			run: (signal) => options.runStory(storyId, signal)
		}));
	}
	return options.run ? targets.map((target) => ({
		targets: [target],
		bulk: false,
		run: (signal) => options.run(target, signal)
	})) : [];
}
/** Optional server provenance must describe the exact publication captured at admission. */
function assertWorkbenchTestRunOwner(result, source) {
	const execution = result.execution;
	if (execution && (execution.mode !== "server" || execution.sourceId !== source?.sourceId || execution.epoch !== source?.epoch || execution.revision !== source?.revision)) throw new HistoireSdkError("STALE_REVISION", "Project test result belongs to another source publication");
}
/** Fan server cases into exact variant facts; project totals never become one variant's result. */
function projectWorkbenchTestResult(result, targets, catalog, bulk) {
	if (!bulk && targets.length === 1) return /* @__PURE__ */ new Map([[getHistoireTargetKey(targets[0]), {
		summary: result,
		error: null,
		collection: collectionFromTests(result.tests)
	}]]);
	const grouped = /* @__PURE__ */ new Map();
	for (const test of result.tests) {
		if (test.storyId === void 0 || test.variantId === void 0) throw new HistoireSdkError("INVALID_ARGUMENT", "Project test case has no target attribution");
		const key = getHistoireTargetKey({
			storyId: test.storyId,
			variantId: test.variantId
		});
		grouped.set(key, [...grouped.get(key) ?? [], test]);
	}
	const patches = /* @__PURE__ */ new Map();
	for (const target of targets) {
		if (target.variantId === null) continue;
		const key = getHistoireTargetKey(target);
		const relativePath = catalog.stories.find((story) => story.id === target.storyId)?.relativePath;
		const issue = result.uncollectedStories?.find((story) => story.relativePath === relativePath);
		if (issue) {
			patches.set(key, {
				summary: null,
				collection: null,
				error: issue.error
			});
			continue;
		}
		const tests = grouped.get(key) ?? [];
		const summary = createHistoireTestSummary(target.storyId, target.variantId, tests);
		if (result.execution) summary.execution = {
			...result.execution,
			target
		};
		patches.set(key, {
			summary,
			error: null,
			collection: collectionFromTests(tests)
		});
	}
	return patches;
}
/** Completed assertion work supplies current definitions, including successful empty collections. */
function collectionFromTests(tests) {
	return { definitions: tests.map((test) => ({
		id: test.id,
		name: test.name,
		fullName: test.fullName,
		...test.state === "skipped" ? { mode: "skip" } : {}
	})) };
}
/** Errors no variant could be blamed for: reported as the run failure while variant results stay. */
function workbenchRunError(result) {
	const messages = result.errors.flatMap((error) => typeof error === "object" && error.name === "HistoireUnhandledError" ? [formatTestError(error)] : []);
	return messages.length ? new Error(messages.join("\n\n")) : null;
}
/** New variants start data-only, without execution or guessed results. */
function emptyTestEntry(target) {
	return {
		target,
		collection: null,
		summary: null,
		duration: null,
		stale: false,
		error: null,
		running: false
	};
}
/** Build catalog-order rows and surface every collection diagnostic once. */
function projectTestRows(catalog, entries) {
	const rows = [];
	for (const story of catalog.stories) {
		if (story.docsOnly) continue;
		for (const variant of story.variants) {
			const target = {
				storyId: story.id,
				variantId: variant.id
			};
			const key = getHistoireTargetKey(target);
			const entry = entries.get(key) ?? emptyTestEntry(target);
			const issue = entry.error ?? entry.collection?.error ?? (!entry.collection ? entry.summary?.uncollectedStories?.[0]?.error : void 0);
			rows.push({
				...entry,
				error: issue,
				hasTests: variant.hasTests,
				key,
				storyTitle: story.title,
				variantTitle: variant.title,
				failed: !!issue || !entry.stale && (entry.summary?.failed ?? 0) > 0,
				notCollected: !!issue,
				selectable: true
			});
		}
	}
	const seen = /* @__PURE__ */ new Set();
	for (const diagnostic of catalog.diagnostics) {
		if (diagnostic.severity !== "error") continue;
		const story = catalog.stories.find((story) => story.id === diagnostic.storyId);
		const label = diagnostic.storyId ?? diagnostic.relativePath ?? diagnostic.message;
		if (seen.has(label)) continue;
		seen.add(label);
		const target = {
			storyId: diagnostic.storyId ?? label,
			variantId: null
		};
		rows.push({
			...emptyTestEntry(target),
			key: `diagnostic:${label}`,
			storyTitle: story?.title ?? diagnostic.relativePath ?? label,
			error: diagnostic.message,
			failed: true,
			notCollected: true,
			selectable: !!story
		});
	}
	return rows;
}
/** Successful current collection overrides historical results and catalog hints. */
function isVisibleTestRow(row) {
	if (row.notCollected || row.error) return true;
	if (row.collection) return row.collection.definitions.length > 0;
	return (row.summary?.total ?? 0) > 0 || row.hasTests === true;
}
/** Preserve unknown, skipped, failed and stale distinctions in summary. */
function summarizeTestRows(rows) {
	const summary = {
		passed: 0,
		failed: 0,
		skipped: 0,
		stale: 0,
		notCollected: 0,
		idle: 0,
		duration: 0
	};
	for (const row of rows) {
		if (row.notCollected) {
			summary.notCollected++;
			continue;
		}
		if (row.stale) {
			summary.stale++;
			continue;
		}
		summary.duration += row.duration ?? 0;
		if (row.summary) {
			summary.passed += row.summary.passed;
			summary.failed += row.summary.failed;
			summary.skipped += row.summary.skipped;
		} else for (const definition of row.collection?.definitions ?? []) if (definition.mode === "skip" || definition.mode === "todo") summary.skipped++;
		else summary.idle++;
	}
	return summary;
}
/** Capture catalog-executable provenance by story so unrelated catalog fields retain completed cache. */
function executableStoryProvenance(catalog) {
	return new Map(catalog.stories.filter((story) => !story.docsOnly).map((story) => [story.id, story.runtimeRevision]));
}
/** Exact keys of every catalog variant; recomputed only when the catalog is replaced. */
function catalogTargetKeys(catalog) {
	return new Set(catalog.stories.flatMap((story) => story.variants.map((variant) => getHistoireTargetKey({
		storyId: story.id,
		variantId: variant.id
	}))));
}
/** Aggregate project facts share actual SDK preview results and existing server execution. */
function createWorkbenchTestsModel(session, selected, options = {}) {
	const snapshot = shallowRef(session.getSnapshot());
	const entries = shallowRef(/* @__PURE__ */ new Map());
	const running = shallowRef(false);
	const error = shallowRef(null);
	const completed = shallowRef(0);
	const total = shallowRef(0);
	const runProgress = shallowRef(null);
	const executionDuration = shallowRef(null);
	const serverTargets = /* @__PURE__ */ new Set();
	const watchTests = shallowRef(false);
	const pending = /* @__PURE__ */ new Set();
	const epochs = /* @__PURE__ */ new Map();
	let active = true;
	let generation = 0;
	let abort;
	let source = JSON.stringify([snapshot.value.source?.sourceId, snapshot.value.source?.epoch]);
	let publication = snapshot.value.source?.revision;
	let executableStories = executableStoryProvenance(snapshot.value.catalog);
	let catalogTargets = catalogTargetKeys(snapshot.value.catalog);
	let settings = {};
	try {
		settings = JSON.parse(options.storage?.getItem("_histoire-ui-settings") ?? "{}");
		watchTests.value = settings.watchTests === true;
	} catch {}
	if (options.settings) watchTests.value = options.settings.state.watchTests;
	const stopSettings = options.settings ? watch(() => options.settings.state.watchTests, (value) => {
		watchTests.value = value;
		if (!value) pending.clear();
	}, { flush: "sync" }) : () => {};
	const catalog = computed(() => snapshot.value.catalog);
	const rows = computed(() => projectTestRows(catalog.value, entries.value));
	const visibleRows = computed(() => rows.value.filter(isVisibleTestRow));
	const summary = computed(() => ({
		...summarizeTestRows(visibleRows.value),
		...executionDuration.value === null ? {} : { duration: executionDuration.value }
	}));
	/** Copy map on publication so reactive subscribers see one coherent target update. */
	function update(target, patch) {
		updateTargets([target], () => patch);
	}
	/** Bulk publication copies one map, avoiding quadratic per-variant copies. */
	function updateTargets(targets, patch) {
		if (!active) return;
		const next = new Map(entries.value);
		for (const target of targets) {
			const key = getHistoireTargetKey(target);
			next.set(key, {
				...next.get(key) ?? emptyTestEntry(target),
				...patch(target)
			});
		}
		entries.value = next;
	}
	/** Cancellation suppresses late completion while actual engine retains its teardown lane. */
	function cancel(clearPending = true) {
		generation++;
		abort?.abort();
		abort = void 0;
		if (clearPending) pending.clear();
		running.value = false;
		const targets = [...entries.value.values()].filter((entry) => serverTargets.has(getHistoireTargetKey(entry.target))).map((entry) => entry.target);
		serverTargets.clear();
		updateTargets(targets, () => ({
			running: false,
			stale: true
		}));
	}
	const discovery = createWorkbenchTestDiscovery(options, {
		snapshot: () => snapshot.value,
		entries: () => entries.value,
		epoch: (id) => epochs.get(id) ?? 0,
		running: () => running.value,
		apply(variants) {
			const collections = new Map(variants.map((entry) => [getHistoireTargetKey(entry.target), entry.collection]));
			updateTargets(variants.map((entry) => entry.target), (target) => ({
				collection: collections.get(getHistoireTargetKey(target)),
				error: collections.get(getHistoireTargetKey(target)).error ?? null
			}));
		}
	});
	const missingDependencies = computed(() => discovery.error.value?.code === "DEPENDENCY_MISSING");
	const canRun = computed(() => !missingDependencies.value && !!(options.run || options.runProject || options.runStory) && snapshot.value.source?.mode === "dev" && snapshot.value.status === "ready" && !snapshot.value.stale && (snapshot.value.capabilities.serverTests.available || snapshot.value.capabilities.serverTests.reason === "SELECTION_REQUIRED"));
	/** Detect catalog-only executable changes when an exact HMR story event is absent. */
	function invalidateChangedExecutableStories(catalog) {
		const next = executableStoryProvenance(catalog);
		for (const [storyId, provenance] of next) {
			const previous = executableStories.get(storyId);
			if (previous === void 0 || provenance === void 0 || previous !== provenance) invalidate(storyId);
		}
		executableStories = next;
	}
	const stop = session.subscribe((value) => {
		const catalogChanged = snapshot.value.catalog !== value.catalog;
		snapshot.value = value;
		if (value.status !== "ready") cancel();
		else if (value.stale) cancel(false);
		if (publication !== value.source?.revision) {
			publication = value.source?.revision;
			cancel(false);
		}
		const selectedSource = selected?.state.value.source;
		if (value.status !== "ready" || value.stale || selectedSource && selectedSource.revision !== value.source?.revision) updateTargets([...entries.value.values()].filter((entry) => entry.running && !serverTargets.has(getHistoireTargetKey(entry.target))).map((entry) => entry.target), () => ({
			running: false,
			stale: true
		}));
		const identity = JSON.stringify([value.source?.sourceId, value.source?.epoch]);
		if (source !== identity) {
			source = identity;
			cancel();
			entries.value = /* @__PURE__ */ new Map();
			executionDuration.value = null;
			epochs.clear();
		}
		if (catalogChanged) {
			invalidateChangedExecutableStories(value.catalog);
			catalogTargets = catalogTargetKeys(value.catalog);
		}
		const targets = catalogTargets;
		if ([...entries.value.keys()].some((key) => !targets.has(key))) entries.value = new Map([...entries.value].filter(([key]) => targets.has(key)));
		discovery.refresh();
		if (value.status === "ready" && !value.stale) drain();
	});
	const stopSelected = selected ? watch(selected.state, (state) => {
		const current = session.getSnapshot();
		const target = state.target === void 0 ? current.selection : state.target;
		if (state.source && (state.source.sourceId !== current.source?.sourceId || state.source.epoch !== current.source?.epoch || state.source.revision !== current.source?.revision)) return;
		if (!target || target.variantId === null) return;
		const previous = entries.value.get(getHistoireTargetKey(target));
		const serverRunning = serverTargets.has(getHistoireTargetKey(target));
		if (state.status === "collecting" || state.status === "running") {
			update(target, {
				running: true,
				error: null
			});
			return;
		}
		if (state.status === "cancelled") {
			if (previous?.running) update(target, {
				running: serverRunning,
				stale: true
			});
			return;
		}
		if (!state.collection && !state.summary && !state.error) return;
		update(target, {
			running: serverRunning,
			collection: state.collection,
			summary: state.summary ?? previous?.summary ?? null,
			error: state.error ?? state.collection?.error ?? null,
			stale: state.summary ? false : previous?.stale ?? false
		});
	}, {
		flush: "sync",
		immediate: true
	}) : () => {};
	/** Exact changed story invalidates its targets and queues only those in watch mode. */
	function invalidate(storyId) {
		if (!active) return;
		epochs.set(storyId, (epochs.get(storyId) ?? 0) + 1);
		for (const entry of entries.value.values()) if (entry.target.storyId === storyId) update(entry.target, {
			stale: true,
			collection: null,
			error: null
		});
		discovery.invalidate(storyId);
		if (watchTests.value) {
			pending.add(storyId);
			drain();
		}
	}
	const stopChanged = options.onStoryChanged?.(invalidate) ?? (() => {});
	/** One shared-server batch per model; duplicate Run all requests are ignored. */
	async function execute(targets, project = false) {
		if (!active || running.value || !canRun.value) return;
		const jobs = createWorkbenchTestJobs(targets, options, project);
		if (!jobs.length) return;
		discovery.preempt();
		const current = ++generation;
		abort = new AbortController();
		const signal = abort.signal;
		running.value = true;
		error.value = null;
		completed.value = 0;
		total.value = targets.length;
		executionDuration.value = null;
		const batchStarted = performance.now();
		try {
			for (const job of jobs) {
				if (!active || current !== generation) break;
				const captured = new Map(job.targets.map((target) => [target.storyId, epochs.get(target.storyId) ?? 0]));
				const runSource = snapshot.value.source;
				const started = performance.now();
				for (const target of job.targets) serverTargets.add(getHistoireTargetKey(target));
				updateTargets(job.targets, () => ({
					running: true,
					error: null
				}));
				const base = completed.value;
				if (job.bulk) runProgress.value = {
					phase: "queued",
					completed: 0,
					total: 0
				};
				try {
					const result = await job.run(signal, (progress) => {
						if (!active || current !== generation || !Number.isFinite(progress.completed) || !Number.isFinite(progress.total)) return;
						runProgress.value = progress;
						if (progress.phase === "run") completed.value = base + Math.min(job.targets.length, Math.floor(progress.completed / progress.total * job.targets.length));
					});
					if (active && current === generation) {
						assertWorkbenchTestRunOwner(result, runSource);
						const patches = projectWorkbenchTestResult(result, job.targets, snapshot.value.catalog, job.bulk);
						updateTargets(job.targets.filter((target) => (epochs.get(target.storyId) ?? 0) === captured.get(target.storyId)), (target) => ({
							...patches.get(getHistoireTargetKey(target)),
							duration: job.bulk ? null : performance.now() - started,
							stale: false
						}));
						error.value = workbenchRunError(result) ?? error.value;
					}
				} catch (failure) {
					if (active && current === generation && !signal.aborted) {
						const retired = [
							"CANCELLED",
							"STALE_REVISION",
							"RUNTIME_CHANGED"
						].includes(failure?.code ?? "");
						if (!retired) error.value = failure;
						updateTargets(job.targets.filter((target) => (epochs.get(target.storyId) ?? 0) === captured.get(target.storyId)), () => ({
							error: retired ? null : failure,
							stale: retired
						}));
					}
				} finally {
					if (active && current === generation) {
						for (const target of job.targets) serverTargets.delete(getHistoireTargetKey(target));
						updateTargets(job.targets, () => ({ running: false }));
						runProgress.value = null;
						completed.value = base + job.targets.length;
					}
				}
			}
		} finally {
			if (active && current === generation) {
				running.value = false;
				if (jobs.some((job) => job.bulk)) executionDuration.value = performance.now() - batchStarted;
				abort = void 0;
				discovery.refresh();
				drain();
			}
		}
	}
	/** Watch changes during a run merge into one later affected-target batch. */
	async function drain() {
		if (!active || !watchTests.value || running.value || !pending.size || !canRun.value) return;
		const changed = new Set(pending);
		pending.clear();
		await execute(rows.value.filter((row) => row.target.variantId !== null && changed.has(row.target.storyId)).map((row) => row.target));
	}
	/** Persist only watch setting while retaining every unrelated settings field. */
	function setWatch(value) {
		watchTests.value = value;
		if (options.settings) {
			options.settings.update({ watchTests: value });
			if (!value) pending.clear();
			return;
		}
		try {
			settings = JSON.parse(options.storage?.getItem("_histoire-ui-settings") ?? JSON.stringify(settings));
		} catch {}
		settings = {
			...settings,
			watchTests: value
		};
		try {
			options.storage?.setItem("_histoire-ui-settings", JSON.stringify(settings));
		} catch {}
		if (!value) pending.clear();
	}
	discovery.refresh();
	return {
		missingDependencies,
		discoveryStatus: discovery.status,
		discoveryError: discovery.error,
		discoveryProgress: discovery.progress,
		retryCollection: discovery.retry,
		/** Explicit refresh is available only while an idle ready dev publication owns discovery. */
		canRefresh: computed(() => !!options.collectProject && snapshot.value.source?.mode === "dev" && snapshot.value.status === "ready" && !snapshot.value.stale && !running.value && discovery.status.value !== "collecting"),
		session,
		rows,
		visibleRows,
		summary,
		entries,
		running,
		error,
		completed,
		total,
		runProgress,
		watchTests,
		canRun,
		cancel,
		invalidate,
		setWatch,
		/** Pause only this provider's background definitions while an interactive capture owns work. */
		suspendDiscovery: discovery.suspend,
		/** Explicit execution of one exact variant, sharing the project execution lane. */
		run: (target) => execute([target]),
		/** Explicit project execution covers all collected non-document variants. */
		runAll: () => execute(rows.value.filter((row) => row.target.variantId !== null && row.selectable).map((row) => row.target), true),
		/** Close only project observers/requests; caller keeps canonical session ownership. */
		close() {
			if (!active) return;
			cancel();
			discovery.close();
			active = false;
			stop();
			stopSelected();
			stopChanged();
			stopSettings();
		}
	};
}
var key$1 = Symbol("Histoire project tests");
/** Provide explicitly owned aggregate facts alongside existing SDK selected-tests model. */
function provideWorkbenchTestsModel(model) {
	provide(key$1, model);
}
/** Optional lookup keeps public SDK components and static pages independently usable. */
function useWorkbenchTestsModel(session = useHistoireContext().session) {
	const model = inject(key$1, void 0);
	return model?.session === session ? model : void 0;
}
//#endregion
//#region node_modules/@histoire/app/dist/bundled/chunks/measurement-NZVq0d_Z.js
/** Built-in tabs in display order; plugin tabs follow them. Shared with native explorer panels. */
var INSPECTOR_BUILTIN_TABS = BUILTIN_INSPECTOR_TABS;
/** Standalone test surfaces require both a dev build and a connected dev source. */
function isInspectorTestsEnabled(devBuild, sourceMode) {
	return devBuild && sourceMode === "dev";
}
/** Available built-in tabs; also bounds keyboard navigation and URL fallback. */
function getInspectorTabs(testsEnabled) {
	return testsEnabled ? INSPECTOR_BUILTIN_TABS : INSPECTOR_BUILTIN_TABS.filter((tab) => tab.value !== "tests");
}
/** Unknown values and unavailable dev-only Tests URLs resolve to Props. */
function normalizeInspectorTab(value, testsEnabled = true) {
	return value === "docs" || value === "events" || value === "tests" && testsEnabled ? value : "";
}
/**
* Qualified descriptor id of a displayed tab value: `builtin:<name>` for built-in values,
* the plugin id itself otherwise. Sections attach to these ids.
* @param value Displayed tab value.
*/
function getInspectorTabId(value) {
	return INSPECTOR_BUILTIN_TABS.find((tab) => tab.value === value)?.id ?? value;
}
/**
* Element id fragment of a tab value; built-ins keep their historical fragments
* (`props`, `docs`, ...), plugin tabs use their qualified id.
* @param value Displayed tab value.
*/
function getInspectorTabKey(value) {
	return value || "props";
}
/**
* Resolves the route `?tab=` value. Built-in values map to their tab. A qualified plugin id is
* shown when available; before plugin setup settles it stays pending instead of falling back,
* so deep links survive startup. Afterwards an unknown plugin id falls back to Props and asks
* for a route rewrite. `builtin:` ids map to their built-in value.
* @param requested Route value.
* @param options Available tabs and host readiness.
*/
function resolveInspectorTab(requested, options) {
	const settled = (value, rewrite = false) => ({
		value,
		pending: false,
		rewrite
	});
	if (typeof requested !== "string") return settled("");
	if (options.pluginTabs.includes(requested)) return settled(requested);
	const qualified = parseQualifiedId(requested);
	if (!qualified) return settled(normalizeInspectorTab(requested, options.testsEnabled));
	if (qualified.namespace === "builtin") return settled(normalizeInspectorTab(qualified.localId === "props" ? "" : qualified.localId, options.testsEnabled));
	return options.ready ? settled("", true) : {
		value: requested,
		pending: true,
		rewrite: false
	};
}
/** Track unread events locally; retained history never crosses selected document. */
function createInspectorEventCounter() {
	let owner;
	let seen = 0;
	return { 
	/** Read event ownership only; accepts readonly provider snapshots without mutable state. */
observe(snapshot, visible) {
		const identity = JSON.stringify([
			snapshot.source?.sourceId,
			snapshot.source?.epoch,
			snapshot.selection,
			snapshot.runtime.runtimeId
		]);
		const items = snapshot.events.items.filter((event) => event.runtimeId === snapshot.runtime.runtimeId && event.target.storyId === snapshot.selection?.storyId && event.target.variantId === snapshot.selection?.variantId);
		const latest = items.reduce((sequence, event) => Math.max(sequence, event.sequence), 0);
		if (owner !== void 0 && owner !== identity || visible) seen = latest;
		owner = identity;
		return items.filter((event) => event.sequence > seen).length;
	} };
}
/** Compare generated text only; initial loading and unchanged snapshots stay unmarked. */
function findChangedSourceLine(previous, next) {
	if (previous === void 0 || previous === next) return -1;
	const before = previous.split("\n");
	const after = next.split("\n");
	const changed = after.findIndex((line, index) => line !== before[index]);
	return changed === -1 ? Math.max(0, after.length - 1) : changed;
}
var ExtensionOutlet_default = /* @__PURE__ */ defineComponent({
	__name: "ExtensionOutlet",
	props: {
		kind: {},
		context: {},
		filter: { type: Function },
		host: {}
	},
	setup(__props) {
		const props = __props;
		const host = props.host ?? useExtensionHost().host;
		const revision = ref(0);
		const ready = ref(false);
		const stop = host.subscribe(() => revision.value++);
		onBeforeUnmount(stop);
		host.ready.then(() => {
			ready.value = true;
		});
		/** Ordered contributions of this placement available in the current context. */
		const contributions = computed(() => {
			revision.value;
			const available = host.available(props.kind, props.context);
			return props.filter ? available.filter(props.filter) : available;
		});
		const pendingVisible = useLoadingDelay(() => !ready.value && !contributions.value.length);
		const keyOf = createContributionKeys();
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock(Fragment, null, [unref(pendingVisible) ? (openBlock(), createBlock(unref(LoadingDelayBoundary), { key: 0 }, {
				default: withCtx(() => [renderSlot(_ctx.$slots, "pending")]),
				_: 3
			})) : createCommentVNode("", true), (openBlock(true), createElementBlock(Fragment, null, renderList(contributions.value, (contribution) => {
				return renderSlot(_ctx.$slots, "default", {
					key: unref(keyOf)(contribution),
					contribution,
					context: __props.context
				}, () => [createVNode(ExtensionView_default, {
					contribution,
					context: __props.context,
					host: unref(host)
				}, null, 8, [
					"contribution",
					"context",
					"host"
				])]);
			}), 128))], 64);
		};
	}
});
/** Keep longest fitting prefix, reserving trigger only when something overflows. */
function fitOverflowItems(items, available, trigger, gap = 0, separator = 0) {
	let total = 0;
	let populated = false;
	const widths = items.map((item) => {
		if (item.width <= 0) return 0;
		const width = item.width + (populated ? gap + (item.separatorBefore ? separator : 0) : 0);
		populated = true;
		total += width;
		return width;
	});
	if (total <= available) return items.length;
	const budget = Math.max(0, available - trigger - gap);
	let used = 0;
	for (let index = 0; index < widths.length; index++) {
		used += widths[index];
		if (used > budget) return index;
	}
	return items.length;
}
/** Measure inline shape without mounting another component or moving focused DOM. */
function measureInlineItem(element, host) {
	const clone = element.cloneNode(true);
	clone.hidden = false;
	clone.dataset.toolbarPresentation = "inline";
	clone.dataset.separator = "false";
	clone.inert = true;
	clone.setAttribute("aria-hidden", "true");
	for (const node of [clone, ...clone.querySelectorAll("*")]) {
		for (const name of [
			"id",
			"aria-controls",
			"aria-describedby",
			"aria-labelledby"
		]) node.removeAttribute(name);
		if (node.matches("button, input, select, textarea, a, [tabindex]")) node.tabIndex = -1;
	}
	host.append(clone);
	try {
		const style = clone.ownerDocument.defaultView?.getComputedStyle(clone);
		return Number.parseFloat(style?.width ?? "") || clone.getBoundingClientRect().width;
	} finally {
		clone.remove();
	}
}
/** Resolve usable CSS width without including root border/padding or parent padding. */
function toolbarAvailableWidth(root) {
	const view = root.ownerDocument.defaultView;
	const parent = root.parentElement;
	if (!view || !parent) return 0;
	const style = view.getComputedStyle(parent);
	const chrome = view.getComputedStyle(root);
	/** Missing computed values occur in disconnected containers and DOM test hosts. */
	function pixels(value) {
		return Number.parseFloat(value) || 0;
	}
	const measured = pixels(style.width);
	const parentChrome = pixels(style.paddingLeft) + pixels(style.paddingRight) + pixels(style.borderLeftWidth) + pixels(style.borderRightWidth);
	const width = measured ? measured - (style.boxSizing === "border-box" ? parentChrome : 0) : parent.getBoundingClientRect().width - parentChrome;
	return Math.max(0, width - pixels(chrome.paddingLeft) - pixels(chrome.paddingRight) - pixels(chrome.borderLeftWidth) - pixels(chrome.borderRightWidth));
}
/** Attributes the overflow layout itself writes on item wrappers; they never change natural width. */
var PRESENTATION_ATTRIBUTES = /* @__PURE__ */ new Set([
	"data-toolbar-presentation",
	"data-separator",
	"hidden"
]);
/** True when a mutation only reflects the layout's own presentation output on an item wrapper. */
function isPresentationMutation(record) {
	return record.type === "attributes" && PRESENTATION_ATTRIBUTES.has(record.attributeName ?? "") && record.target.classList?.contains("overflow-toolbar-item");
}
/**
* Natural-width cache keyed by item content. Clone measurement forces layout, so items
* whose markup did not change reuse their last width until `clear()` (resize, fonts).
*/
function createItemWidthCache() {
	let cache = /* @__PURE__ */ new WeakMap();
	return {
		/** Cached width when content is unchanged, otherwise a fresh clone measurement. */
		measure(element, host) {
			const signature = `${element.className}\u0000${element.getAttribute("style") ?? ""}\u0000${element.innerHTML}`;
			const cached = cache.get(element);
			if (cached?.signature === signature) return cached.width;
			const width = measureInlineItem(element, host);
			cache.set(element, {
				signature,
				width
			});
			return width;
		},
		/** Drop every width after changes that can affect styling without touching markup. */
		clear() {
			cache = /* @__PURE__ */ new WeakMap();
		}
	};
}
//#endregion
//#region node_modules/@histoire/app/dist/bundled/chunks/shell-VHlsl1Wj.js
/** Each Vue workbench tree receives explicit caller-owned shell state. */
var key = Symbol("Histoire workbench shell");
/** Bind shell without taking session or lifecycle ownership. */
function provideShell(shell) {
	provide(key, shell);
}
/** Components depend on narrow shell contract instead of route/global state. */
function useShell() {
	const shell = inject(key);
	if (!shell) throw new Error("Histoire workbench shell is required");
	return shell;
}
//#endregion
export { createWorkbenchTestsModel as _, createInspectorEventCounter as a, fitOverflowItems as c, getInspectorTabs as d, isInspectorTestsEnabled as f, toolbarAvailableWidth as g, resolveInspectorTab as h, INSPECTOR_BUILTIN_TABS as i, getInspectorTabId as l, measureInlineItem as m, useShell as n, createItemWidthCache as o, isPresentationMutation as p, ExtensionOutlet_default as r, findChangedSourceLine as s, provideShell as t, getInspectorTabKey as u, provideWorkbenchTestsModel as v, useWorkbenchTestsModel as y };
