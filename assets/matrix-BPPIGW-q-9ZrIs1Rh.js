import { Sl as getHistoireTargetKey, Tl as isHistoireMatrixPropName, Wc as HISTOIRE_MATRIX_NUMERIC_VALUES, bl as getHistoireNumericMatrixValues } from "./vendor-Dus3wX5f.js";import { provide, watch, computed, inject, shallowRef } from "./b-vue--8DWN1iH.js";import { normalizeHistoireMatrixHint, getHistoireFiniteMatrixValues, measureWireValue } from "./dist-AS4Ta3cT.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/matrix-BPPIGW-q.js
/** Matrix edits share the isolated runtime's bounded JSON payload policy. */
var MATRIX_VALUES_BYTES = 65536;
/** Canonical containers make JSON object identity independent of insertion order. */
function canonical(value) {
	if (Array.isArray(value)) return Object.freeze(value.map(canonical));
	if (value && typeof value === "object") return Object.freeze(Object.fromEntries(Object.keys(value).sort().map((key) => [key, canonical(value[key])])));
	return value === 0 ? 0 : value;
}
/** Stable typed identity; JSON distinguishes strings, numbers, booleans and null. */
function matrixValueKey(value) {
	return JSON.stringify(canonical(value));
}
/** Filters and layout use structural equality after storage or runtime cloning. */
function equalMatrixValue(left, right) {
	return Object.is(left, right) || matrixValueKey(left) === matrixValueKey(right);
}
/** Scalars retain existing labels; containers expose complete compact JSON. */
function formatMatrixValue(value) {
	return value && typeof value === "object" ? matrixValueKey(value) : String(value);
}
/** Validate every member before normalization, deduplication, or freezing. */
function normalizeMatrixCustomValues(input) {
	if (!Array.isArray(input) || input.length > 64) throw new Error("Values must contain 2–64 distinct JSON values");
	measureWireValue(input, { maxBytes: MATRIX_VALUES_BYTES });
	const values = [...new Map(input.map((value) => {
		const normalized = canonical(value);
		return [JSON.stringify(normalized), normalized];
	})).values()];
	if (values.length < 2) throw new Error("Values must contain 2–64 distinct JSON values");
	return Object.freeze(values);
}
/** Parse JSON text, or return `fallback` when it is not valid JSON. */
function tryParseJson(input, fallback) {
	try {
		return JSON.parse(input);
	} catch {
		return fallback;
	}
}
/**
* Authoring input holds one value per line. Each line is a JSON literal when
* valid (`1`, `true`, `"1"`, `{"a":1}`), otherwise plain text. A complete JSON
* array (pasted or pretty-printed) is accepted as the whole list.
* Invalid drafts never partially apply.
*/
function parseMatrixCustomValues(input) {
	const whole = tryParseJson(input, void 0);
	if (Array.isArray(whole)) return normalizeMatrixCustomValues(whole);
	const lines = input.split("\n").map((line) => line.trim()).filter(Boolean);
	if (lines.length < 2) throw new Error("Enter at least two values, one per line");
	return normalizeMatrixCustomValues(lines.map((line) => tryParseJson(line, line)));
}
/** Inverse of `parseMatrixCustomValues`: plain text stays bare, ambiguous strings are quoted. */
function formatMatrixCustomValues(values) {
	/** Strings that would not read back as the same plain text need JSON quotes. */
	const ambiguous = (value) => value !== value.trim() || !value || value.includes("\n") || tryParseJson(value, void 0) !== void 0;
	const format = (quote) => values.map((value) => typeof value === "string" && !(quote || ambiguous(value)) ? value : matrixValueKey(value)).join("\n");
	const text = format(false);
	return Array.isArray(tryParseJson(text, void 0)) ? format(true) : text;
}
/** User-provided property names cannot select internal/prototype state. */
var isMatrixPropName = isHistoireMatrixPropName;
/** Only record state carries named props; array-root state remains valid SDK data. */
function getMatrixState(value) {
	return value !== null && typeof value === "object" && !Array.isArray(value) ? value : {};
}
/** Read structural auto-prop definitions safely from cleaned runtime state. */
function components(definitions) {
	if (!Array.isArray(definitions)) return [];
	return definitions.filter((item) => item && Array.isArray(item.props)).map((component) => ({
		index: Number.isSafeInteger(component.index) ? component.index : 0,
		props: component.props.filter((prop) => prop && typeof prop.name === "string").map((prop) => ({
			name: prop.name,
			types: Array.isArray(prop.types) ? prop.types.filter((type) => typeof type === "string") : [],
			values: prop.values,
			...Object.hasOwn(prop, "value") ? { value: prop.value } : {},
			default: prop.default
		}))
	}));
}
/** Finite definitions, numeric samples and explicit story hints define axes. */
function discoverMatrixAxes(definitions, hint, state, options = {}) {
	const numericValues = options.numericValues === false ? void 0 : options.numericValues ?? HISTOIRE_MATRIX_NUMERIC_VALUES;
	const axes = /* @__PURE__ */ new Map();
	const owners = /* @__PURE__ */ new Set();
	const hintedNames = /* @__PURE__ */ new Set();
	for (const component of components(definitions)) for (const prop of component.props) {
		if (!isMatrixPropName(prop.name) || owners.has(prop.name)) continue;
		owners.add(prop.name);
		let values = getHistoireFiniteMatrixValues(prop.values);
		if (!values && prop.types?.length) {
			if (prop.types.every((type) => type === "boolean")) values = [false, true];
			else if (prop.types.every((type) => type === "number")) values = numericValues;
		}
		if (values?.length) axes.set(prop.name, {
			name: prop.name,
			values
		});
	}
	for (const [name, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(getMatrixState(state)))) {
		if (!descriptor.enumerable || !isMatrixPropName(name) || owners.has(name)) continue;
		if (typeof descriptor.value === "boolean") axes.set(name, {
			name,
			values: [false, true]
		});
		else if (typeof descriptor.value === "number" && Number.isFinite(descriptor.value) && numericValues) axes.set(name, {
			name,
			values: numericValues
		});
	}
	for (const [name, values] of Object.entries(normalizeHistoireMatrixHint(hint)?.axes ?? {})) if (isMatrixPropName(name) && values?.length) {
		axes.set(name, {
			name,
			values
		});
		hintedNames.add(name);
	}
	const hints = [...hintedNames].slice(0, 32);
	const automatic = [...axes.keys()].filter((name) => !hintedNames.has(name)).slice(0, 32 - hints.length);
	const retained = /* @__PURE__ */ new Set([...hints, ...automatic]);
	return [...axes.values()].filter((axis) => retained.has(axis.name));
}
/** Independently valid URL axes win, then saved choices, explicit hints and small domains. */
function resolveMatrixAxisPair(axes, requested = {}, saved = {}, hinted = []) {
	const usable = axes.filter((axis) => axis.values.length >= 2);
	if (usable.length < 2) return;
	const names = new Set(usable.map((axis) => axis.name));
	const requestedRows = names.has(requested.rows ?? "") ? requested.rows : void 0;
	const requestedCols = names.has(requested.cols ?? "") && requested.cols !== requestedRows ? requested.cols : void 0;
	let rows = requestedRows ?? (names.has(saved.rows ?? "") && saved.rows !== requestedCols ? saved.rows : void 0);
	let cols = requestedCols ?? (names.has(saved.cols ?? "") && saved.cols !== rows ? saved.cols : void 0);
	const fallback = [...hinted.filter((name) => names.has(name)), ...[...usable].sort((a, b) => a.values.length - b.values.length).map((axis) => axis.name)];
	rows ??= fallback.find((name) => name !== cols);
	cols ??= fallback.find((name) => name !== rows);
	return rows && cols ? {
		rows,
		cols
	} : void 0;
}
/** Base editing uses first component owner, matching additive runtime overrides. */
function discoverMatrixProps(input = {}) {
	const state = getMatrixState(input);
	const props = /* @__PURE__ */ new Map();
	const overrides = state._hPropState;
	for (const component of components(state._hPropDefs)) for (const prop of component.props) {
		if (!isMatrixPropName(prop.name) || props.has(prop.name)) continue;
		const owner = overrides?.[String(component.index ?? 0)];
		const fallback = prop.types?.length && prop.types.every((type) => type === "object" || type === "array") && prop.default !== null && typeof prop.default !== "object" ? void 0 : prop.default;
		const value = owner && Object.hasOwn(owner, prop.name) ? owner[prop.name] : Object.hasOwn(prop, "value") ? prop.value : Object.hasOwn(state, prop.name) ? state[prop.name] : fallback;
		props.set(prop.name, {
			name: prop.name,
			value,
			type: prop.types?.[0] ?? typeof value,
			...prop.types?.length && prop.types.every((type) => type === "number") ? { numeric: true } : {}
		});
	}
	for (const [name, descriptor] of Object.entries(Object.getOwnPropertyDescriptors(state))) {
		if (!descriptor.enumerable || !Object.hasOwn(descriptor, "value")) continue;
		const value = descriptor.value;
		if (isMatrixPropName(name) && !props.has(name)) props.set(name, {
			name,
			value,
			type: typeof value,
			...typeof value === "number" && Number.isFinite(value) ? { numeric: true } : {}
		});
	}
	return [...props.values()];
}
/** Typed JSON key avoids collisions such as number 1 and string "1". */
function matrixCellKey(storyId, rows, row, cols, col) {
	return `[${JSON.stringify(storyId)},${JSON.stringify(rows)},${matrixValueKey(row)},${JSON.stringify(cols)},${matrixValueKey(col)}]`;
}
/** Missing filter means all values; empty filter intentionally means no cells. */
function filterMatrixValues(axis, filter) {
	return filter === void 0 ? axis.values : axis.values.filter((value) => filter.some((item) => equalMatrixValue(item, value)));
}
/** Axis props override shared base props, without mutating either input. */
function expandMatrixCells(storyId, rows, cols, base, rowFilter, colFilter) {
	return filterMatrixValues(rows, rowFilter).flatMap((row) => filterMatrixValues(cols, colFilter).map((col) => ({
		key: matrixCellKey(storyId, rows.name, row, cols.name, col),
		row,
		col,
		props: {
			...structuredClone(base),
			[rows.name]: structuredClone(row),
			[cols.name]: structuredClone(col)
		}
	})));
}
/** Wrap framework-generated markup without writing project source files. */
function matrixVariantSnippet(title, source, tag = "Variant") {
	let escaped = title.replaceAll("&", "&amp;").replaceAll("\"", "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
	if (tag === "Hst.Variant") escaped = escaped.replaceAll("{", "&#123;").replaceAll("}", "&#125;");
	return `<${tag} title="${escaped}">\n${source.split("\n").map((line) => `  ${line}`).join("\n")}\n</${tag}>`;
}
/**
* Axis authoring UI state shared by the inspector and canvas guidance.
* At most one editor is open: either the new-axis form or one axis' values.
*/
function createMatrixAxisEditor(storyId) {
	const editing = shallowRef("");
	const adding = shallowRef(false);
	watch(storyId, close, { flush: "sync" });
	/** Open values editor for one axis, closing any other editor. */
	function edit(name) {
		adding.value = false;
		editing.value = name;
	}
	/** Open the new-axis form, closing any axis editor. */
	function add() {
		editing.value = "";
		adding.value = true;
	}
	/** Close whichever editor is open. */
	function close() {
		editing.value = "";
		adding.value = false;
	}
	return {
		/** Name of the axis whose values editor is open, or empty. */
		editing: computed(() => editing.value),
		/** Whether the new-axis form is open. */
		adding: computed(() => adding.value),
		edit,
		add,
		close
	};
}
/** Numeric domains are editable even when their author supplied no runtime type. */
function isNumericMatrixAxis(axis, props) {
	return Boolean(props.find((prop) => prop.name === axis.name)?.numeric) || axis.values.length > 0 && axis.values.every((value) => typeof value === "number" && Number.isFinite(value));
}
/** Restore valid overrides independently; corrupt entries never erase other preferences. */
function restoreMatrixNumericValues(input) {
	if (!input || typeof input !== "object" || Array.isArray(input)) return {};
	return Object.fromEntries(Object.entries(input).flatMap(([name, input]) => {
		const values = getHistoireNumericMatrixValues(input);
		return isMatrixPropName(name) && values ? [[name, values]] : [];
	}));
}
/** Corrupt entries are ignored individually, including combined payload overflow. */
function restoreCustomAxes(input) {
	const result = {};
	if (!input || typeof input !== "object" || Array.isArray(input)) return result;
	for (const [name, values] of Object.entries(input)) {
		if (!isMatrixPropName(name) || name !== name.trim() || Object.keys(result).length >= 32) continue;
		try {
			const normalized = normalizeMatrixCustomValues(values);
			measureWireValue({
				...result,
				[name]: normalized
			}, { maxBytes: MATRIX_VALUES_BYTES });
			result[name] = normalized;
		} catch {}
	}
	return result;
}
/** Restored filters accept valid JSON members without requiring a nonempty domain. */
function restoreFilter(input) {
	if (!Array.isArray(input)) return;
	return input.slice(0, 64).filter((value) => {
		try {
			measureWireValue(value, { maxBytes: MATRIX_VALUES_BYTES });
			return true;
		} catch {
			return false;
		}
	});
}
/** Old records remain compatible; each new preference field validates independently. */
function restoreMatrixPreferences(saved) {
	return {
		rows: typeof saved?.rows === "string" ? saved.rows : "",
		cols: typeof saved?.cols === "string" ? saved.cols : "",
		rowValues: restoreFilter(saved?.rowValues),
		colValues: restoreFilter(saved?.colValues),
		base: Object.fromEntries(Object.entries(saved?.base ?? {}).filter(([name]) => isMatrixPropName(name))),
		numericValues: restoreMatrixNumericValues(saved?.numericValues),
		customAxes: restoreCustomAxes(saved?.customAxes)
	};
}
/** Story domains reserve capacity, then local axes, then automatic candidates. */
function composeMatrixAxes(defaults, props, state, hints) {
	const axes = new Map(defaults.map((axis) => {
		const values = state.numericValues?.[axis.name];
		return [axis.name, values && isNumericMatrixAxis(axis, props) ? {
			...axis,
			values
		} : axis];
	}));
	for (const [name, values] of Object.entries(state.customAxes ?? {})) axes.set(name, {
		name,
		values
	});
	const priority = [
		...hints,
		...Object.keys(state.customAxes ?? {}),
		...axes.keys()
	];
	const retained = new Set([...new Set(priority)].filter((name) => axes.has(name)).slice(0, 32));
	return [...axes.values()].filter((axis) => retained.has(axis.name));
}
/** Partial selection exposes the first added axis before a second exists. */
function resolveMatrixSelection(axes, requested, saved, hints) {
	const pair = resolveMatrixAxisPair(axes, requested, saved, hints);
	if (pair) return pair;
	const name = axes.find((axis) => axis.values.length >= 2)?.name ?? "";
	return saved.cols === name && saved.rows !== name ? {
		rows: "",
		cols: name
	} : {
		rows: name,
		cols: ""
	};
}
/** Filters belong to prop names and compare JSON structurally across reloads. */
function matrixAxisPreferences(axes, rows, cols, previous) {
	const filters = /* @__PURE__ */ new Map([[previous.rows, previous.rowValues], [previous.cols, previous.colValues]]);
	/** Reconcile only supplied filters; missing still means entire domain. */
	function subset(name) {
		const filter = filters.get(name);
		const axis = axes.find((axis) => axis.name === name);
		return filter === void 0 || !axis ? void 0 : filterMatrixValues(axis, filter);
	}
	return {
		rows,
		cols,
		rowValues: subset(rows),
		colValues: subset(cols)
	};
}
/** Validate complete cell payloads before an atomic local preference publication. */
function validateMatrixDomainEdit(storyId, axes, state, base) {
	measureWireValue(state.customAxes ?? {}, { maxBytes: MATRIX_VALUES_BYTES });
	const rows = axes.find((axis) => axis.name === state.rows);
	const cols = axes.find((axis) => axis.name === state.cols);
	const props = Object.fromEntries(Object.entries(base).filter(([name]) => name !== rows?.name && name !== cols?.name));
	if (rows && cols) for (const cell of expandMatrixCells(storyId, rows, cols, props)) measureWireValue(cell.props, { maxBytes: MATRIX_VALUES_BYTES });
	else if (rows || cols) {
		const axis = rows ?? cols;
		for (const value of axis.values) measureWireValue({
			...props,
			[axis.name]: value
		}, { maxBytes: MATRIX_VALUES_BYTES });
	}
}
/** Current executable generation for an exact existing variant target. */
function getCanvasTargetGeneration(snapshot, target) {
	if (snapshot.status !== "ready" || snapshot.stale || !snapshot.source) return;
	const story = snapshot.catalog.stories.find((story) => story.id === target.storyId);
	if (!story || !story.variants.some((variant) => variant.id === target.variantId)) return;
	const source = snapshot.source;
	return JSON.stringify([
		source.url,
		source.sourceId,
		source.epoch,
		story.runtimeRevision ?? source.revision
	]);
}
/** Observe existing previews without owning sessions or executing extra stories. */
function createMatrixRuntime(onCapture) {
	const projections = /* @__PURE__ */ new Map();
	const seenStates = /* @__PURE__ */ new WeakMap();
	let current;
	let closed = false;
	/** Only exact current runtime state may advertise component metadata. */
	function capture(snapshot, canonical) {
		const state = snapshot.state;
		if (closed || !current || !state || snapshot.runtime.status !== "ready" || !snapshot.runtime.runtimeId || state.runtimeId !== snapshot.runtime.runtimeId || state.target.storyId !== snapshot.selection?.storyId || state.target.variantId !== snapshot.selection?.variantId || state.target.storyId !== current.selection?.storyId) return false;
		const generation = getCanvasTargetGeneration(snapshot, state.target);
		if (!generation || generation !== getCanvasTargetGeneration(current, state.target)) return false;
		const previousGeneration = seenStates.get(state);
		if (previousGeneration && previousGeneration !== generation) return false;
		seenStates.set(state, generation);
		const key = getHistoireTargetKey(state.target);
		const previous = projections.get(key);
		if (!canonical && previous?.canonical) return false;
		if (previousGeneration === generation && previous?.canonical === canonical) return false;
		const value = getMatrixState(state.value);
		const props = structuredClone(discoverMatrixProps(value));
		projections.set(key, {
			target: { ...state.target },
			generation,
			canonical,
			axes: discoverMatrixAxes(value._hPropDefs, void 0, value, { numericValues: false }),
			base: Object.fromEntries(props.map((prop) => [prop.name, prop.value])),
			props
		});
		return true;
	}
	/** Invalidate first, then accept canonical publication for current generation. */
	function synchronize(snapshot) {
		if (closed) return;
		current = snapshot;
		for (const [key, entry] of projections) if (entry.target.storyId !== snapshot.selection?.storyId || getCanvasTargetGeneration(snapshot, entry.target) !== entry.generation) projections.delete(key);
		else if (snapshot.runtime.status !== "ready" || snapshot.state?.runtimeId !== snapshot.runtime.runtimeId) entry.canonical = false;
		capture(snapshot, true);
	}
	/** Chooser deterministically uses first collected variant, independent of reply order. */
	function getProjection() {
		if (!current || closed) return;
		const story = current.catalog.stories.find((story) => story.id === current?.selection?.storyId);
		const variantId = current.selection?.variantId ?? story?.variants[0]?.id;
		if (!story || !variantId) return;
		return projections.get(getHistoireTargetKey({
			storyId: story.id,
			variantId
		}));
	}
	/** Closing callback ownership retains only valid detached generation-scoped metadata. */
	function registerRuntimeObserver() {
		let active = !closed;
		return {
			/** Accept real ready state already published by an ordinary passive session. */
			capture(snapshot) {
				if (active && capture(snapshot, false)) onCapture();
			},
			/** Retire before retry/replacement/unmount can publish late snapshots. */
			close() {
				active = false;
			}
		};
	}
	return {
		synchronize,
		getProjection,
		registerRuntimeObserver,
		/** Teardown drops all observations; caller retains canonical session ownership. */
		close() {
			closed = true;
			current = void 0;
			projections.clear();
		}
	};
}
/** Independent backing shared by matrix canvas and inspector in one workbench. */
function createMatrixStore(options = {}) {
	const storyId = shallowRef("");
	const defaultAxes = shallowRef([]);
	const props = shallowRef([]);
	/** A ready projection can contain zero axes; availability is a separate question. */
	const metadataReady = shallowRef(false);
	const state = shallowRef({
		rows: "",
		cols: "",
		base: {}
	});
	let hintedNames = [];
	const axes = computed(() => composeMatrixAxes(defaultAxes.value, props.value, state.value, hintedNames));
	const provisional = shallowRef();
	const effective = computed(() => ({
		...state.value,
		...provisional.value
	}));
	const seed = shallowRef({});
	const selectedKey = shallowRef();
	const records = /* @__PURE__ */ new Map();
	const sources = /* @__PURE__ */ new Map();
	const sourceRevision = shallowRef(0);
	/** Explicit domain edits publish axis-name changes independently of passive discovery. */
	const axisRevision = shallowRef(0);
	let storage = options.storage;
	let closed = false;
	let currentSnapshot;
	let currentQuery = {};
	const runtime = createMatrixRuntime(refresh);
	const axisEditor = createMatrixAxisEditor(storyId);
	const usableAxes = computed(() => axes.value.filter((axis) => axis.values.length >= 2));
	const rowAxis = computed(() => usableAxes.value.find((axis) => axis.name === effective.value.rows));
	const colAxis = computed(() => usableAxes.value.find((axis) => axis.name === effective.value.cols));
	const baseProps = computed(() => Object.fromEntries(Object.entries({
		...seed.value,
		...state.value.base
	}).filter(([name]) => name !== effective.value.rows && name !== effective.value.cols)));
	const cells = computed(() => rowAxis.value && colAxis.value ? expandMatrixCells(storyId.value, rowAxis.value, colAxis.value, baseProps.value, effective.value.rowValues, effective.value.colValues) : []);
	const selectedCell = computed(() => cells.value.find((cell) => cell.key === selectedKey.value));
	const canCopy = computed(() => {
		sourceRevision.value;
		return Boolean(selectedCell.value && sources.has(selectedCell.value.key));
	});
	/** Persist atomic preference record; private browsing never breaks editing. */
	function save() {
		if (!storyId.value || closed) return;
		records.set(storyId.value, state.value);
		try {
			storage?.setItem(`_histoire-ui-matrix/${storyId.value}`, JSON.stringify(state.value));
		} catch {}
	}
	/** Publishing removes selection when its filtered cell disappears. */
	function update(value) {
		if (closed) return;
		state.value = {
			...state.value,
			...value
		};
		if (Object.hasOwn(value, "rows") || Object.hasOwn(value, "cols")) provisional.value = void 0;
		if (!cells.value.some((cell) => cell.key === selectedKey.value)) selectedKey.value = void 0;
		save();
	}
	/** Axis names resolve independently so a valid column survives invalid rows. */
	function selectAxes(rows, cols) {
		if (usableAxes.value.length < 2) return;
		const { rows: row, cols: col } = resolveMatrixSelection(axes.value, {
			rows,
			cols
		}, effective.value, hintedNames);
		const base = Object.fromEntries(Object.entries(state.value.base).filter(([name]) => name !== row && name !== col));
		update({
			...matrixAxisPreferences(axes.value, row, col, effective.value),
			base
		});
	}
	/** Source publications update candidates, retaining saved edits per exact story. */
	function activate(id, candidates, base, query = {}, hints = [], fields, ready = true) {
		if (closed) return;
		const changed = storyId.value !== id;
		storyId.value = id;
		hintedNames = hints;
		defaultAxes.value = candidates;
		props.value = fields ?? discoverMatrixProps(base);
		metadataReady.value = ready;
		seed.value = Object.fromEntries(Object.entries(base).filter(([name, value]) => isMatrixPropName(name) && value !== void 0));
		if (changed) {
			selectedKey.value = void 0;
			let saved = records.get(id);
			if (!saved) try {
				const parsed = JSON.parse(storage?.getItem(`_histoire-ui-matrix/${id}`) ?? "null");
				if (parsed && typeof parsed === "object" && parsed.base && typeof parsed.base === "object" && !Array.isArray(parsed.base)) saved = parsed;
			} catch {}
			state.value = restoreMatrixPreferences(saved);
		}
		provisional.value = void 0;
		if (ready) selectAxes(query.rows, query.cols);
		else {
			const pair = resolveMatrixSelection(axes.value, query, state.value, hintedNames);
			if (pair.rows && pair.cols) provisional.value = matrixAxisPreferences(axes.value, pair.rows, pair.cols, state.value);
		}
		if (!cells.value.some((cell) => cell.key === selectedKey.value)) selectedKey.value = void 0;
	}
	/** Recompute from owned metadata; passive callbacks never change canonical selection/state. */
	function refresh() {
		const snapshot = currentSnapshot;
		if (closed || !snapshot) return;
		const story = snapshot.catalog.stories.find((item) => item.id === snapshot.selection?.storyId);
		if (!story) {
			storyId.value = "";
			state.value = {
				rows: "",
				cols: "",
				base: {}
			};
			seed.value = {};
			defaultAxes.value = [];
			props.value = [];
			metadataReady.value = false;
			selectedKey.value = void 0;
			provisional.value = void 0;
			return;
		}
		const projection = runtime.getProjection();
		const definitions = [{ props: projection?.props.map((prop) => ({
			name: prop.name,
			types: prop.numeric ? ["number"] : [],
			values: projection.axes.find((axis) => axis.name === prop.name)?.values
		})) ?? [] }];
		const hints = snapshot.status === "ready" && !snapshot.stale && snapshot.source ? story.matrix : void 0;
		activate(story.id, discoverMatrixAxes(definitions, hints, void 0, { numericValues: options.numericValues?.() }), projection?.base ?? {}, currentQuery, Object.keys(hints?.axes ?? {}), projection?.props ?? [], Boolean(projection));
	}
	/** All arrangements discover candidates using exact source, runtime and target ownership. */
	function synchronize(snapshot, query = {}) {
		if (closed) return;
		currentSnapshot = snapshot;
		currentQuery = query;
		runtime.synchronize(snapshot);
		refresh();
	}
	/** Only advertised values can survive a restored or user-selected filter. */
	function setFilter(dimension, values) {
		const axis = dimension === "rows" ? rowAxis.value : colAxis.value;
		if (!axis) return;
		update({
			...matrixAxisPreferences(axes.value, effective.value.rows, effective.value.cols, effective.value),
			...dimension === "rows" ? { rowValues: filterMatrixValues(axis, values) } : { colValues: filterMatrixValues(axis, values) }
		});
	}
	/** Validate complete candidate/cell projection before publishing a domain edit. */
	function publishDomain(name, patch) {
		const next = {
			...state.value,
			...effective.value,
			...patch,
			...effective.value.rows === name ? { rowValues: void 0 } : {},
			...effective.value.cols === name ? { colValues: void 0 } : {}
		};
		const candidates = composeMatrixAxes(defaultAxes.value, props.value, next, hintedNames);
		const pair = resolveMatrixSelection(candidates, {}, next, hintedNames);
		const value = {
			...next,
			...matrixAxisPreferences(candidates, pair.rows, pair.cols, next)
		};
		validateMatrixDomainEdit(storyId.value, candidates, value, {
			...seed.value,
			...value.base
		});
		const changed = pair.rows !== effective.value.rows || pair.cols !== effective.value.cols;
		update(value);
		if (changed) axisRevision.value++;
	}
	/** User-authored domains can introduce literal props absent from runtime metadata. */
	function setCustomAxis(input, values) {
		if (closed || !storyId.value) return;
		const name = input.trim();
		if (!isMatrixPropName(name)) throw new Error("Enter a valid prop name");
		const customAxes = {
			...state.value.customAxes,
			[name]: normalizeMatrixCustomValues(values)
		};
		if (!Object.hasOwn(state.value.customAxes ?? {}, name) && (/* @__PURE__ */ new Set([...hintedNames, ...Object.keys(customAxes)])).size > 32) throw new Error("Matrix supports at most 32 axes");
		const numericValues = { ...state.value.numericValues };
		delete numericValues[name];
		publishDomain(name, {
			customAxes,
			numericValues
		});
	}
	/** Removing a local domain restores latest source defaults, or removes its axis. */
	function removeCustomAxis(name) {
		if (closed) return;
		const customAxes = { ...state.value.customAxes };
		const numericValues = { ...state.value.numericValues };
		delete customAxes[name];
		delete numericValues[name];
		publishDomain(name, {
			customAxes,
			numericValues
		});
	}
	/** Numeric editing shares custom entries when user explicitly introduced this axis. */
	function setNumericValues(name, input) {
		const values = getHistoireNumericMatrixValues(input);
		if (!values) throw new Error("Values must contain 2–64 distinct finite numbers");
		if (state.value.customAxes?.[name]) return setCustomAxis(name, values);
		const axis = defaultAxes.value.find((axis) => axis.name === name);
		if (closed || !axis || !isNumericMatrixAxis(axis, props.value)) return;
		publishDomain(name, { numericValues: {
			...state.value.numericValues,
			[name]: values
		} });
	}
	/** Reset removes local domain edits and restores current source values. */
	function resetNumericValues(name) {
		removeCustomAxis(name);
	}
	/** Base props never shadow selected axes or internal control definitions. */
	function setBase(name, value) {
		if (!isMatrixPropName(name) || name === effective.value.rows || name === effective.value.cols) return;
		update({ base: {
			...state.value.base,
			[name]: value
		} });
	}
	/** Reset only shared overrides; canonical runtime state remains unchanged. */
	function resetBase(base) {
		seed.value = Object.fromEntries(Object.entries(base).filter(([name, value]) => isMatrixPropName(name) && value !== void 0));
		update({ base: {} });
	}
	/** Swap also transfers each axis filter rather than positional subsets. */
	function swapAxes() {
		selectAxes(effective.value.cols, effective.value.rows);
	}
	/** Cell selection stays local and never dispatches session selection. */
	function selectCell(key) {
		if (!closed && cells.value.some((cell) => cell.key === key)) selectedKey.value = key;
	}
	/** Runtime-owned source generator registration cannot remove its successor. */
	function registerSource(key, source) {
		if (closed) return () => {};
		sources.set(key, source);
		sourceRevision.value++;
		return () => {
			if (sources.get(key) !== source) return;
			sources.delete(key);
			sourceRevision.value++;
		};
	}
	/** Await framework source only while same cell and props still own request. */
	async function sourceForSelected() {
		const cell = selectedCell.value;
		const source = cell && sources.get(cell.key);
		if (closed || !cell || !source) throw new Error("Selected matrix cell is not ready");
		const result = await source();
		if (closed || selectedCell.value?.props !== cell.props || sources.get(cell.key) !== source) throw new Error("Selected matrix cell changed");
		return result;
	}
	/** Attach exact caller storage before first story activation. */
	function restore(value) {
		if (!closed && !storage) storage = value;
	}
	/** Dispose local registrations; caller retains canonical session. */
	function close() {
		closed = true;
		metadataReady.value = false;
		runtime.close();
		currentSnapshot = void 0;
		sources.clear();
		sourceRevision.value++;
		records.clear();
		storage = void 0;
	}
	return {
		storyId: computed(() => storyId.value),
		axes,
		axisRevision: computed(() => axisRevision.value),
		customAxes: computed(() => Object.freeze({ ...state.value.customAxes })),
		props: computed(() => props.value),
		metadataReady: computed(() => metadataReady.value),
		usableAxes,
		rowAxis,
		colAxis,
		cells,
		selectedCell,
		canCopy,
		rows: computed(() => effective.value.rows),
		cols: computed(() => effective.value.cols),
		rowValues: computed(() => effective.value.rowValues),
		colValues: computed(() => effective.value.colValues),
		base: baseProps,
		available: computed(() => usableAxes.value.length >= 2),
		activate,
		synchronize,
		selectAxes,
		setFilter,
		setCustomAxis,
		removeCustomAxis,
		setNumericValues,
		resetNumericValues,
		setBase,
		resetBase,
		swapAxes,
		selectCell,
		registerSource,
		sourceForSelected,
		registerRuntimeObserver: runtime.registerRuntimeObserver,
		restore,
		close,
		axisEditor
	};
}
var key = Symbol("Histoire props matrix");
/** Share local state without taking caller session ownership. */
function provideMatrix(store) {
	provide(key, store);
}
/** Matrix canvas and inspector consume same small explicit backing. */
function useMatrixStore() {
	const store = inject(key);
	if (!store) throw new Error("Props matrix requires provideMatrix()");
	return store;
}
//#endregion
export { formatMatrixValue as a, matrixValueKey as c, provideMatrix as d, useMatrixStore as f, formatMatrixCustomValues as i, matrixVariantSnippet as l, equalMatrixValue as n, getCanvasTargetGeneration as o, filterMatrixValues as r, isNumericMatrixAxis as s, createMatrixStore as t, parseMatrixCustomValues as u };
