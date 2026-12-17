import { provide, watch, ref, inject, reactive } from "./b-vue--8DWN1iH.js";import { packageManagers } from "./dist-AS4Ta3cT.js";
import { i as isPluginContributionId } from "./shell-extensions-BRqMTtWV-ChmLl6v3.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/settings-B8QvkMcW.js
/** Fresh browser-local defaults for hydration and Settings reset. */
function marketplaceDefaults() {
	return {
		community: false,
		packageManager: "auto",
		afterInstall: "restart",
		skippedVersions: {}
	};
}
/** Validate saved marketplace fields independently, preserving valid preferences. */
function validateMarketplacePrefs(saved) {
	const defaults = marketplaceDefaults();
	if (saved && typeof saved === "object") {
		const value = saved;
		if (typeof value.community === "boolean") defaults.community = value.community;
		if (typeof value.packageManager === "string" && packageManagers.includes(value.packageManager)) defaults.packageManager = value.packageManager;
		if (value.afterInstall === "restart" || value.afterInstall === "ask") defaults.afterInstall = value.afterInstall;
		if (value.skippedVersions && typeof value.skippedVersions === "object" && !Array.isArray(value.skippedVersions)) defaults.skippedVersions = Object.fromEntries(Object.entries(value.skippedVersions).filter(([, version]) => typeof version === "string"));
	}
	return defaults;
}
/** Settings sections, ordered like the supplied design. */
var SETTINGS_SECTIONS = [
	{
		id: "general",
		label: "General",
		icon: "settings"
	},
	{
		id: "appearance",
		label: "Appearance",
		icon: "palette"
	},
	{
		id: "viewports",
		label: "Viewports",
		icon: "monitor"
	},
	{
		id: "tests",
		label: "Tests",
		icon: "flask-conical",
		devOnly: true
	},
	{
		id: "agents",
		label: "AI agents (ACP)",
		icon: "bot",
		devOnly: true
	},
	{
		id: "mcp",
		label: "MCP server",
		icon: "plug",
		devOnly: true
	},
	{
		id: "shortcuts",
		label: "Keyboard shortcuts",
		icon: "keyboard"
	},
	{
		id: "plugins",
		label: "Plugins",
		icon: "puzzle",
		/** Shared store badge source. */ badge: "marketplaceUpdates"
	},
	{
		id: "about",
		label: "About",
		icon: "info"
	}
];
/**
* Hidden dev sections and invalid URLs recover to Appearance. Plugin sections (`<plugin>:<id>`)
* are kept while available or possibly still loading, so deep links survive plugin setup.
* @param section Route section parameter.
* @param dev Dev builds expose tests, agents and MCP.
* @param sections Plugin section registry; without one (no workbench bound yet) plugin
* sections are kept for the page to resolve.
*/
function normalizeSettingsSection(section, dev, sections) {
	if (isPluginContributionId(section)) return !sections || sections.presence(section) !== "missing" ? section : "appearance";
	return SETTINGS_SECTIONS.find((item) => item.id === section && (dev || !("devOnly" in item)))?.id ?? "appearance";
}
/** Creates one workbench preference owner; no active Pinia/global state. */
function createUiSettingsStore(options) {
	/** Each reset receives fresh nested values. */
	const defaults = () => ({
		density: "comfortable",
		syncZoom: false,
		watchTests: false,
		marketplace: marketplaceDefaults()
	});
	const state = reactive(defaults());
	const singleViewport = reactive({ mode: "responsive" });
	const defaultArrange = ref();
	try {
		const raw = options.storage?.getItem("_histoire-ui-settings");
		if (raw) {
			const saved = JSON.parse(raw);
			if (!saved || !["comfortable", "compact"].includes(saved.density) || typeof saved.syncZoom !== "boolean" || typeof saved.watchTests !== "boolean") throw new Error("Invalid settings");
			Object.assign(state, {
				density: saved.density,
				syncZoom: saved.syncZoom,
				watchTests: saved.watchTests,
				marketplace: validateMarketplacePrefs(saved.marketplace)
			});
		}
		const arrange = options.storage?.getItem("_histoire-ui-arrange");
		if (arrange) {
			const value = JSON.parse(arrange);
			if (value === "single" || value === "grid" || value === "list") defaultArrange.value = value;
		}
	} catch {
		(options.warn ?? console.warn)("Corrupt Histoire UI settings discarded");
		try {
			options.storage?.removeItem("_histoire-ui-settings");
		} catch {}
	}
	/** One persistence path also observes nested preference edits and replacement. */
	const stop = watch(state, persist, {
		deep: true,
		flush: "sync"
	});
	/** Serialize the owning settings state, including direct marketplace edits. */
	function persist() {
		try {
			options.storage?.setItem("_histoire-ui-settings", JSON.stringify(state));
		} catch {}
	}
	/** Apply partial local preferences through the same persistence owner. */
	function update(patch) {
		Object.assign(state, patch);
	}
	return {
		/** Release persistence observation with the owning workbench. */
		dispose: stop,
		state,
		defaultArrange,
		singleViewport,
		update,
		/** Arrangement override is separate from the documented local-only settings shape. */
		setArrange(value) {
			defaultArrange.value = value;
			try {
				if (value) options.storage?.setItem("_histoire-ui-arrange", JSON.stringify(value));
				else options.storage?.removeItem("_histoire-ui-arrange");
			} catch {}
		},
		/** Reset keeps project defaults authoritative. */
		reset() {
			update(defaults());
		}
	};
}
/** Single nearest-provider owner, absent on reusable embedded surfaces. */
var settingsKey = Symbol("histoire-ui-settings");
/** Installs standalone-owned preferences beneath its HistoireProvider. */
function provideUiSettingsStore(store) {
	provide(settingsKey, store);
}
/** Reads only owning workbench preferences. */
function useUiSettingsStore() {
	return inject(settingsKey, void 0);
}
//#endregion
export { useUiSettingsStore as a, provideUiSettingsStore as i, createUiSettingsStore as n, normalizeSettingsSection as r, SETTINGS_SECTIONS as t };
