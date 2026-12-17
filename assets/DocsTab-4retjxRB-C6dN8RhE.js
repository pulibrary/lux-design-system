import { withCtx, defineComponent, openBlock, unref, createBlock, createVNode } from "./b-vue--8DWN1iH.js";
import { r as WorkbenchEmptyState_default } from "./sandbox-shared-BFBQn1_a-UJvY4oS8.js";
import { s as HistoireDocs } from "./extensions-D4ZHok30-y7eVFxLk.js";
import { t as useSelection } from "./selection-DkuCiCBn-McKBF6Xm.js";
import { t as InspectorGuideLink_default } from "./InspectorGuideLink-DuGebLR4-D6xb2jjg.js";
import { n as useInspectorModel } from "./StoryInspector-lyPz3AA2-q89H62ys.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/DocsTab-4retjxRB.js
var DocsTab_default = /* @__PURE__ */ defineComponent({
	__name: "DocsTab",
	emits: ["error"],
	setup(__props) {
		const { story } = useSelection();
		const { docsAnchor } = useInspectorModel();
		return (_ctx, _cache) => {
			return unref(story)?.content.docs ? (openBlock(), createBlock(unref(HistoireDocs), {
				key: 0,
				classes: { root: "htw:pt-[2px] htw:px-inspector-gutter htw:pb-[16px] htw:text-body htw:text-[12px] htw:leading-[1.7] htw:[&_:is(h1,h2,h3,h4)]:text-text htw:[&_:is(h1,h2,h3,h4)]:font-extrabold htw:[&_table]:w-full htw:[&_table]:text-[11px] htw:[&_table]:border-collapse htw:[&_:is(th,td)]:p-[9px] htw:[&_:is(th,td)]:text-left htw:[&_:is(th,td)]:border-b htw:[&_:is(th,td)]:border-border" },
				anchor: unref(docsAnchor),
				onError: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("error", $event))
			}, null, 8, ["anchor"])) : (openBlock(), createBlock(WorkbenchEmptyState_default, {
				key: 1,
				icon: "document-blank",
				title: "No documentation"
			}, {
				actions: withCtx(() => [createVNode(InspectorGuideLink_default, { guide: "docs" })]),
				_: 1
			}));
		};
	}
});
//#endregion
export { DocsTab_default as default };
