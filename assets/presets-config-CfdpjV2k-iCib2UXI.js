import { provide, computed, inject, shallowRef } from "./b-vue--8DWN1iH.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/presets-config-CfdpjV2k.js
/** Validates user viewport dimensions before storage or runtime consumption. */
function validateViewport(value) {
	if (!value.label?.trim()) throw new Error("Preset label is required");
	if (!Number.isFinite(value.width) || value.width <= 0) throw new Error("Viewport width must be positive");
	if (value.height != null && (!Number.isFinite(value.height) || value.height <= 0)) throw new Error("Viewport height must be positive");
}
/** Validates background data without rewriting CSS colors. */
function validateBackground(value) {
	if (!value.label?.trim() || typeof value.color !== "string" || !value.color.trim()) throw new Error("Background label and color are required");
}
/** Creates one merged collection while storing only differences from project defaults. */
function collection(options) {
	const overrides = shallowRef([]);
	let nextLocalId = 1;
	try {
		const raw = options.storage?.getItem(options.key);
		if (raw) {
			const saved = JSON.parse(raw);
			if (!Array.isArray(saved) || saved.length > 1e3) throw new Error("Invalid preset overrides");
			const identities = /* @__PURE__ */ new Set();
			for (const item of saved) {
				if (!item || typeof item.label !== "string" || !item.label) throw new Error("Invalid preset label");
				if (item.localId !== void 0 && (!Number.isSafeInteger(item.localId) || item.localId < 1)) throw new Error("Invalid preset identity");
				if (item.localId !== void 0) {
					if (identities.has(item.localId)) throw new Error("Duplicate preset identity");
					identities.add(item.localId);
				}
				if (item.value !== null) options.validate(item.value);
			}
			nextLocalId = Math.max(0, ...saved.map((item) => item.localId ?? 0)) + 1;
			overrides.value = saved;
		}
	} catch {
		(options.warn ?? console.warn)("Corrupt Histoire preset settings discarded");
		try {
			options.storage?.removeItem(options.key);
		} catch {}
	}
	const items = computed(() => {
		const existing = new Set(options.defaults().map((item) => item.label));
		const editedLabels = new Set(overrides.value.flatMap((entry) => entry.value ? [entry.value.label] : []));
		return [...options.defaults().flatMap((item) => {
			const override = overrides.value.find((entry) => entry.localId === void 0 && entry.label === item.label);
			if (!override && editedLabels.has(item.label)) return [];
			return override ? override.value === null ? [] : [{ ...override.value }] : [{ ...item }];
		}), ...overrides.value.flatMap((entry) => (entry.localId !== void 0 || !existing.has(entry.label)) && entry.value ? [{ ...entry.value }] : [])];
	});
	/** Persist updates atomically as one small JSON value. */
	function persist() {
		try {
			options.storage?.setItem(options.key, JSON.stringify(overrides.value));
		} catch {}
	}
	/** Replace exact source/local owner, without confusing identity and display label. */
	function put(label, value, localId) {
		overrides.value = [...overrides.value.filter((item) => localId !== void 0 ? item.localId !== localId : item.localId !== void 0 || item.label !== label), {
			label,
			value,
			localId
		}];
		persist();
	}
	/** Resolves visible rows back to their durable source/local owner. */
	function owner(index) {
		const value = items.value[index];
		if (!value) return;
		const override = overrides.value.find((item) => item.value?.label === value.label);
		return override ? {
			label: override.label,
			localId: override.localId
		} : { label: value.label };
	}
	/** Removed rows cannot receive a stale draft after list changes. */
	function exists(owner) {
		const override = overrides.value.find((item) => item.localId === owner.localId && item.label === owner.label);
		return override ? override.value !== null : owner.localId === void 0 && options.defaults().some((item) => item.label === owner.label);
	}
	/** Stable Vue keys prevent a reordered source row from inheriting another row state. */
	function key(index) {
		const value = owner(index);
		return value ? value.localId === void 0 ? `source:${value.label}` : `local:${value.localId}` : `missing:${index}`;
	}
	return {
		items,
		overridden: computed(() => overrides.value.length > 0),
		/** Adds a unique preset; existing rows require explicit edit. */
		add(value) {
			options.validate(value);
			if (items.value.some((item) => item.label === value.label)) throw new Error("Preset label already exists");
			put(value.label, { ...value }, nextLocalId++);
		},
		/** Exposes durable ownership for Settings drafts that outlive row ordering. */
		owner,
		/** Provides durable keys for reordered source and local preset rows. */
		key,
		/** Renaming retains the original label as the override's stable project identity. */
		update(target, value) {
			options.validate(value);
			const source = typeof target === "number" ? owner(target) : target;
			if (!source || !exists(source)) throw new Error("Preset no longer exists");
			if (items.value.some((item, index) => {
				const current = owner(index);
				return current && (current.label !== source.label || current.localId !== source.localId) && item.label === value.label;
			})) throw new Error("Preset label already exists");
			put(source.label, { ...value }, source.localId);
		},
		/** Hide project presets; remove entirely for a local addition. */
		remove(index) {
			const previous = items.value[index];
			if (!previous) return;
			const original = overrides.value.find((entry) => entry.value?.label === previous.label);
			const label = original?.label ?? previous.label;
			if (original?.localId === void 0 && options.defaults().some((item) => item.label === label)) put(label, null);
			else {
				overrides.value = overrides.value.filter((item) => item !== original);
				persist();
			}
		},
		/** Removes only this collection's local edits. */
		reset() {
			overrides.value = [];
			try {
				options.storage?.removeItem(options.key);
			} catch {}
		}
	};
}
/** Toolbar and Settings share this scoped preset owner. */
function createPresetConfigStore(options) {
	const viewports = collection({
		defaults: () => options.config().responsivePresets ?? [],
		key: "_histoire-ui-viewports",
		validate: validateViewport,
		...options
	});
	const backgrounds = collection({
		defaults: () => options.config().backgroundPresets ?? [],
		key: "_histoire-ui-backgrounds",
		validate: validateBackground,
		...options
	});
	return {
		responsivePresets: viewports.items,
		backgroundPresets: backgrounds.items,
		viewportsOverridden: viewports.overridden,
		backgroundsOverridden: backgrounds.overridden,
		addViewport: viewports.add,
		updateViewport: viewports.update,
		viewportOwner: viewports.owner,
		viewportKey: viewports.key,
		removeViewport: viewports.remove,
		resetViewports: viewports.reset,
		addBackground: backgrounds.add,
		updateBackground: backgrounds.update,
		backgroundOwner: backgrounds.owner,
		backgroundKey: backgrounds.key,
		removeBackground: backgrounds.remove,
		resetBackgrounds: backgrounds.reset
	};
}
/** Nearest workbench injection keeps embeds isolated. */
var presetsKey = Symbol("histoire-preset-config");
/** Installs one shared preset owner for toolbar and Settings. */
function providePresetConfigStore(store) {
	provide(presetsKey, store);
}
/** Optional in reusable surfaces; their descriptor remains their default source. */
function usePresetConfigStore() {
	return inject(presetsKey, void 0);
}
//#endregion
export { providePresetConfigStore as n, usePresetConfigStore as r, createPresetConfigStore as t };
