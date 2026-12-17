import { El as isHistoirePluginId } from "./vendor-Dus3wX5f.js";
//#region node_modules/@histoire/app/node_modules/@histoire/plugin-kit/dist/errors.js
/** Invalid plugin definition or id, attributed to the plugin when its id is known. */
var PluginDefinitionError = class extends Error {
	/** Offending plugin id, when it was readable. */
	pluginId;
	/**
	* @param message Failure description without attribution prefix.
	* @param pluginId Plugin the failure belongs to, if known.
	*/
	constructor(message, pluginId) {
		super(pluginId === void 0 ? `[histoire plugin] ${message}` : `[histoire plugin "${pluginId}"] ${message}`);
		this.name = "PluginDefinitionError";
		this.pluginId = pluginId;
	}
};
//#endregion
//#region node_modules/@histoire/app/node_modules/@histoire/plugin-kit/dist/ids.js
/** Namespace reserved for built-in workbench contributions (`builtin:props`). */
var BUILTIN_NAMESPACE = "builtin";
/** Local contribution ids: non-empty, no whitespace, no `:` (it separates the namespace). */
var LOCAL_ID_PATTERN = /^[^\s:]+$/;
/**
* Whether `id` is usable as a plugin id (`[a-z][a-z0-9-]*`, at most 64 characters, not
* `builtin`). Same grammar as the Node descriptor and channel validation (`@histoire/protocol`).
* @param id Candidate value of any type.
*/
function isValidPluginId(id) {
	return isHistoirePluginId(id);
}
/**
* Throws an attributed error unless `id` is a valid plugin id.
* @param id Candidate value of any type.
*/
function assertPluginId(id) {
	if (id === "builtin") throw new PluginDefinitionError(`plugin id "${BUILTIN_NAMESPACE}" is reserved for built-in contributions`);
	if (!isValidPluginId(id)) throw new PluginDefinitionError(`invalid plugin id ${JSON.stringify(id)}; expected at most 64 lowercase letters, digits and dashes, starting with a letter`);
}
/**
* Qualifies a local contribution id as `${pluginId}:${localId}`.
* @param pluginId Owning plugin; `builtin` is rejected.
* @param localId Id as written by the plugin.
*/
function qualifyId(pluginId, localId) {
	assertPluginId(pluginId);
	if (typeof localId !== "string" || !LOCAL_ID_PATTERN.test(localId)) throw new PluginDefinitionError(`invalid contribution id ${JSON.stringify(localId)}; expected a non-empty id without whitespace or ":"`, pluginId);
	return `${pluginId}:${localId}`;
}
/**
* Splits a qualified id. Returns `null` for unqualified or malformed ids.
* @param id Qualified id such as `acme:panel` or `builtin:props`.
*/
function parseQualifiedId(id) {
	const separator = id.indexOf(":");
	if (separator < 0) return null;
	const namespace = id.slice(0, separator);
	const localId = id.slice(separator + 1);
	return (namespace === "builtin" || isValidPluginId(namespace)) && LOCAL_ID_PATTERN.test(localId) ? {
		namespace,
		localId
	} : null;
}
//#endregion
export { PluginDefinitionError as a, qualifyId as i, assertPluginId as n, parseQualifiedId as r, BUILTIN_NAMESPACE as t };
