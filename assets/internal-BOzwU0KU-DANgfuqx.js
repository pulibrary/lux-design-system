//#region node_modules/@histoire/app/dist/bundled/chunks/internal-BOzwU0KU.js
/** Owns automatic definition collection for one first-party Tests surface. */
function createHistoireTestsCollector(session, model, options = {}) {
	let active = true;
	let owner = null;
	let cancelPending = () => {};
	/** Starts the collection of the current target. */
	function collect() {
		model.controller.collect().catch(() => {});
	}
	/** Collects once for each exact ready source, target, and runtime identity. */
	function synchronize() {
		const snapshot = session.getSnapshot();
		if (!active) return;
		if (snapshot.status !== "ready" || snapshot.stale || snapshot.runtime.status !== "ready" || !snapshot.selection?.variantId || !snapshot.capabilities.previewTests.available) {
			owner = null;
			cancelPending();
			return;
		}
		const current = JSON.stringify([
			snapshot.source,
			snapshot.selection,
			snapshot.runtime.runtimeId
		]);
		if (current === owner) return;
		owner = current;
		cancelPending();
		if (!options.defer) {
			collect();
			return;
		}
		cancelPending = options.defer(() => {
			cancelPending = () => {};
			if (active && owner === current) collect();
		});
	}
	const stop = session.subscribe(synchronize);
	synchronize();
	return { 
	/** Stops observation and retires in-flight panel work exactly once. */
close() {
		if (!active) return;
		active = false;
		stop();
		cancelPending();
		model.controller.close();
	} };
}
//#endregion
export { createHistoireTestsCollector as t };
