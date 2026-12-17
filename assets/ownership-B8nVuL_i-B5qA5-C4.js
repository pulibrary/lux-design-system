import { Sl as getHistoireTargetKey } from "./vendor-Dus3wX5f.js";
import { M as useHistoireResource } from "./extensions-D4ZHok30-CqHsjBqm.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/ownership-B8nVuL_i.js
/** Target-only identities never authorize completion against a newer source publication. */
function samePageOwner(owner, current) {
	return owner.source?.sourceId === current.source?.sourceId && owner.source?.epoch === current.source?.epoch && owner.source?.revision === current.source?.revision && (owner.selection ? getHistoireTargetKey(owner.selection) : null) === (current.selection ? getHistoireTargetKey(current.selection) : null);
}
/** Shared page lifetime and canonical-selection guard keeps async completions attributable. */
function usePageOwnership(session) {
	let active = true;
	useHistoireResource(() => {
		active = false;
	});
	/** Capture current completed source and document without retaining reactive references. */
	function capture() {
		const value = session.getSnapshot();
		return {
			source: value.source,
			selection: value.selection
		};
	}
	/** Only live page, exact source and exact document can publish UI feedback. */
	function owns(owner) {
		const value = session.getSnapshot();
		return active && value.status === "ready" && !value.stale && samePageOwner(owner, value);
	}
	/** Await SDK facade selection, then notify only while its synchronously accepted target survives. */
	async function select(input, notify, error) {
		let owner = capture();
		try {
			const operation = session.selection.select(input);
			owner = {
				source: owner.source,
				selection: session.getSnapshot().selection
			};
			await operation;
			if (owns(owner) && owner.selection?.storyId === input.storyId && (input.variantId === void 0 || owner.selection.variantId === input.variantId)) notify(owner.selection);
		} catch (failure) {
			if (owns(owner)) error(failure);
		}
	}
	return {
		capture,
		owns,
		select
	};
}
//#endregion
export { usePageOwnership as n, samePageOwner as t };
