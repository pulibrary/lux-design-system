import { onScopeDispose, ref } from "./b-vue--8DWN1iH.js";
import { r as parseQualifiedId } from "./ids-DwcfmkbI.js";
import { t as createContributionKeys } from "./keys-DWIOS_k-.js";
import { o as useOptionalExtensionHost } from "./WorkbenchPanelAction-SLby10Vh-BgzEcOYs.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/shell-registry-dTiCKXFh.js
/**
* Whether `value` is syntactically a plugin-qualified id (`<plugin>:<id>`), not a built-in one.
* @param value Candidate route or persisted value.
*/
function isPluginContributionId(value) {
	if (typeof value !== "string") return false;
	const parsed = parseQualifiedId(value);
	return parsed !== null && parsed.namespace !== "builtin";
}
/**
* Presence of `id` among `available` contributions.
* @param id Candidate id.
* @param available Contributions currently available.
* @param settled Whether plugin setup settled.
*/
function resolvePresence(id, available, settled) {
	if (!isPluginContributionId(id)) return "missing";
	if (available.some((contribution) => contribution.id === id)) return "available";
	return settled ? "missing" : "pending";
}
/**
* Stable render key of one contribution object. A re-registered contribution with the same
* id is a new object, so keying views by it remounts them.
*/
var contributionKey = createContributionKeys();
/** Lookup used when no extension host exists: every plugin destination is missing. */
function createEmptyContributionLookup() {
	return {
		list: () => [],
		presence: () => "missing",
		subscribe: () => () => {}
	};
}
/**
* Creates a registry view of one root-scoped kind (`shell.pane`, `settings.section`,
* `home.section`). Reads are lazy, so guards created before plugins load stay correct.
* @param workbench Extension host of the workbench.
* @param kind Contribution kind.
*/
function createContributionLookup(workbench, kind) {
	const { host, context } = workbench;
	let settled = false;
	const ready = host.ready.then(() => {
		settled = true;
	});
	/** Available contributions in the root context. */
	const list = () => host.available(kind, context);
	return {
		list,
		presence: (id) => resolvePresence(id, list(), settled),
		subscribe(listener) {
			let active = true;
			const stop = host.subscribe(listener);
			ready.then(() => {
				if (active) listener();
			});
			return () => {
				active = false;
				stop();
			};
		}
	};
}
//#endregion
//#region node_modules/@histoire/app/dist/bundled/chunks/shell-extensions-BRqMTtWV.js
/**
* Registry view of one root-scoped kind whose reads are tracked by Vue: computeds and
* templates reading `list()` or `presence()` re-run on registry, context and readiness changes.
* The subscription lives as long as the calling component or effect scope.
* @param kind Contribution kind.
* @param workbench Extension host; defaults to the nearest workbench's (a workbench cannot inject its own).
*/
function useContributionLookup(kind, workbench = useOptionalExtensionHost()) {
	const lookup = workbench ? createContributionLookup(workbench, kind) : createEmptyContributionLookup();
	const revision = ref(0);
	onScopeDispose(lookup.subscribe(() => revision.value++));
	return {
		workbench,
		list: () => {
			revision.value;
			return lookup.list();
		},
		presence: (id) => {
			revision.value;
			return lookup.presence(id);
		},
		subscribe: lookup.subscribe
	};
}
//#endregion
export { isPluginContributionId as i, contributionKey as n, createContributionLookup as r, useContributionLookup as t };
