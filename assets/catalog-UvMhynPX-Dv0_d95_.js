//#region node_modules/@histoire/app/dist/bundled/chunks/catalog-UvMhynPX.js
/** Resolve a subtree without array-index references or stale catalog entries. */
function collectNodes(nodes, byId) {
	return nodes.flatMap((node) => node.kind === "story" ? byId.has(node.storyId) ? [byId.get(node.storyId)] : [] : collectNodes(node.children, byId));
}
/** Shared tree-order projection used by guides and same-group Markdown navigation. */
function orderedStories(catalog) {
	const byId = new Map(catalog.stories.map((story) => [story.id, story]));
	const ordered = collectNodes(catalog.tree, byId);
	const seen = /* @__PURE__ */ new Set();
	return [...ordered, ...catalog.stories].filter((story) => {
		if (seen.has(story.id)) return false;
		seen.add(story.id);
		return true;
	});
}
/** Empty/stale top-level groups never produce misleading browse cards. */
function browseSections(catalog) {
	const byId = new Map(catalog.stories.map((story) => [story.id, story]));
	return catalog.tree.flatMap((node, index) => {
		const stories = collectNodes([node], byId);
		if (!stories.length) return [];
		const first = stories.find((story) => !story.docsOnly) ?? stories[0];
		return [{
			id: `${node.kind}:${"id" in node ? node.id ?? index : index}`,
			title: node.title.trim() ? node.title : stories.every((story) => story.docsOnly) ? "Guides" : "Stories",
			stories: stories.filter((story) => !story.docsOnly).length,
			variants: stories.reduce((count, story) => count + (story.docsOnly ? 0 : story.variants.length), 0),
			guides: stories.filter((story) => story.docsOnly).length,
			target: first.docsOnly ? {
				storyId: first.id,
				variantId: null
			} : { storyId: first.id },
			storyIds: stories.map((story) => story.id),
			storyTitles: stories.map((story) => story.title)
		}];
	});
}
//#endregion
export { orderedStories as n, browseSections as t };
