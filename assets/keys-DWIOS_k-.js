//#region node_modules/@histoire/app/node_modules/@histoire/plugin-kit/dist/render/keys.js
/**
* Render keys for hosts that list contributions (outlets, toolbars). Keys follow contribution
* objects: a contribution re-registered under the same id
* is a new object and remounts its view; context changes never do.
*/
function createContributionKeys() {
	const keys = /* @__PURE__ */ new WeakMap();
	let next = 0;
	return (contribution) => {
		let key = keys.get(contribution);
		if (key === void 0) keys.set(contribution, key = `contribution-${next++}`);
		return key;
	};
}
//#endregion
export { createContributionKeys as t };
