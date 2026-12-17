import { N as useHistoireSnapshot, j as useHistoireContext } from "./extensions-D4ZHok30-B5M4v-zt.js";
import { computed } from "./b-vue-Da0clLYU.js";
// node_modules/@histoire/app/dist/bundled/chunks/selection-DkuCiCBn.js
/** Workbench selection reads canonical snapshots from its exact provider session. */
function useSelection() {
	const { session } = useHistoireContext();
	const snapshot = useHistoireSnapshot();
	const story = computed(() => snapshot.value.catalog.stories.find((item) => item.id === snapshot.value.selection?.storyId));
	/** Runtime/router authority remains in session's explicit selection adapter. */
	function select(target) {
		return session.selection.select(target);
	}
	/** Missing variant preserves standalone remembered/chooser behavior. */
	function selectStory(storyId) {
		return select({ storyId });
	}
	/** Select exact opaque variant identity, without splitting composite IDs. */
	function selectVariant(storyId, variantId) {
		return select({
			storyId,
			variantId
		});
	}
	return {
		session,
		snapshot,
		story,
		variant: computed(() => story.value?.variants.find((item) => item.id === snapshot.value.selection?.variantId)),
		select,
		selectStory,
		selectVariant
	};
}
export { useSelection as t };
