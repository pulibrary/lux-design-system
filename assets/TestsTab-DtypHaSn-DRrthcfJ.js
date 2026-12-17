import { withCtx, createTextVNode, defineComponent, Fragment, openBlock, createElementBlock, createCommentVNode, unref, createBlock, toDisplayString, createVNode } from "./b-vue--8DWN1iH.js";
import { r as WorkbenchEmptyState_default } from "./sandbox-shared-BFBQn1_a-DmP_8bLs.js";
import { m as HistoireTests } from "./extensions-D4ZHok30-y7eVFxLk.js";
import { t as WorkbenchErrorState_default } from "./WorkbenchErrorState-CItnmi-S-CGwmS4Ly.js";
import { t as WorkbenchLoadingState_default } from "./WorkbenchLoadingState-CWP4B4oj-wPocugwA.js";
import { t as InspectorGuideLink_default } from "./InspectorGuideLink-DuGebLR4-D6xb2jjg.js";
import { n as useInspectorModel } from "./StoryInspector-lyPz3AA2-VoxMJ8KD.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/TestsTab-DtypHaSn.js
var TestsTab_default = /* @__PURE__ */ defineComponent({
	__name: "TestsTab",
	emits: ["error"],
	setup(__props) {
		const { entry, cachedFailure, cachedCollection, cachedSummary } = useInspectorModel().tests;
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock(Fragment, null, [unref(cachedFailure) ? (openBlock(), createBlock(WorkbenchErrorState_default, {
				key: 0,
				title: "Tests unavailable"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(cachedFailure)), 1)]),
				_: 1
			})) : createCommentVNode("", true), !unref(cachedFailure) || unref(cachedCollection) ? (openBlock(), createBlock(unref(HistoireTests), {
				key: 1,
				classes: { root: "htw:pt-[2px] htw:px-inspector-gutter htw:pb-[16px] htw:text-[12px]" },
				summary: unref(cachedSummary),
				collection: unref(cachedCollection),
				running: unref(entry)?.running,
				onError: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("error", $event))
			}, {
				empty: withCtx(({ collected }) => [createVNode(WorkbenchEmptyState_default, {
					class: "htw:flex-1",
					icon: "chemistry",
					title: collected ? "No tests" : "Tests not collected"
				}, {
					actions: withCtx(() => [createVNode(InspectorGuideLink_default, { guide: "tests" })]),
					_: 1
				}, 8, ["title"])]),
				loading: withCtx(({ collecting }) => [createVNode(WorkbenchLoadingState_default, {
					class: "htw:flex-1",
					title: collecting ? "Collecting tests…" : "Running tests…"
				}, null, 8, ["title"])]),
				_: 1
			}, 8, [
				"summary",
				"collection",
				"running"
			])) : createCommentVNode("", true)], 64);
		};
	}
});
//#endregion
export { TestsTab_default as default };
