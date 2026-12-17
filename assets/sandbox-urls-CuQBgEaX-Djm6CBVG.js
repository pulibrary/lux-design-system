import { setFramePurpose } from "./dist-AS4Ta3cT.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/sandbox-urls-CuQBgEaX.js
/** Plain HTTP can lack randomUUID; counter still separates same-tick allocations. */
var nextDocument = 0;
/** Reused Explorer mount must never mint an identity retired by an earlier inner wrapper. */
function createRuntimeDocumentId(mountId) {
	return `${mountId}:document:${globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${++nextDocument}-${Math.random().toString(36).slice(2)}`}`;
}
/** Exact sandbox document owner; WindowProxy alone survives navigation. */
function createRuntimeDocumentOwner() {
	let documentId = null;
	let target = null;
	let selectionVersion = 0;
	return {
		/** Allocate before navigation; all previous replies become stale immediately. */
		replace(id, next) {
			documentId = id;
			target = next;
			selectionVersion = 0;
		},
		/** Retained documents version new selection intent and replacement actors after reload. */
		select(next, restarted = false) {
			if (restarted || target?.storyId !== next.storyId || target.variantId !== next.variantId) selectionVersion++;
			target = next;
		},
		/** Story matches separately from variant; IDs may contain separators. */
		accepts(message, anyVariant = false) {
			return documentId !== null && message.documentId === documentId && message.storyId === target?.storyId && (anyVariant || message.variantId === target?.variantId);
		},
		/** Current host intent version, scoped to this exact document. */
		get selectionVersion() {
			return selectionVersion;
		},
		/** Runtime identity used by requests and publications. */
		get id() {
			return documentId;
		},
		/** Selected structured identity. */
		get target() {
			return target;
		},
		/** Mark inactive before resource teardown. */
		close() {
			documentId = null;
			target = null;
		}
	};
}
/** Base sandbox URL carrying the exact target identities; every caller holds a selected variant. */
function createSandboxUrl(base, target) {
	const url = new URL("__sandbox.html", base);
	url.searchParams.set("storyId", target.storyId);
	url.searchParams.set("variantId", target.variantId);
	return url;
}
/**
* Interactive primary runtime document (also used by canvas replicas and Matrix
* cells). Purpose stays implicit: absence means `interactive`, and `matrix=true`
* is only a presentation flag.
*/
function createRuntimeFrameUrl(base, options) {
	const url = createSandboxUrl(base, options.target);
	url.searchParams.set("documentId", options.documentId);
	url.searchParams.set("selectionVersion", String(options.selectionVersion));
	url.searchParams.set("embed", "true");
	if (options.standalone) url.searchParams.set("standalone", "true");
	else if (options.padding) url.searchParams.set("padding", String(options.padding));
	if (options.standalone && base.searchParams.get("nativeScroll") === "true") url.searchParams.set("nativeScroll", "true");
	if (options.standalone && base.searchParams.get("matrix") === "true") url.searchParams.set("matrix", "true");
	return url.href;
}
/** Hidden in-book test-worker document running exactly one test case. */
function createTestWorkerUrl(base, target, documentId) {
	const url = createSandboxUrl(base, target);
	url.searchParams.set("documentId", documentId);
	url.searchParams.set("embed", "true");
	setFramePurpose(url, "test-worker");
	return url.href;
}
/** Custom controls replica document rendering only the story's controls slot. */
function createControlsReplicaUrl(base, target, documentId) {
	const url = createSandboxUrl(base, target);
	setFramePurpose(url, "controls");
	url.searchParams.set("documentId", documentId);
	return url.href;
}
//#endregion
export { createTestWorkerUrl as a, createRuntimeFrameUrl as i, createRuntimeDocumentId as n, createRuntimeDocumentOwner as r, createControlsReplicaUrl as t };
