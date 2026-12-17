import { t as WorkbenchGuideLink_default } from "./WorkbenchGuideLink-COO1XNvp-sNH2MVCa.js";
import { t as useSelection } from "./selection-DkuCiCBn-C5ircNy2.js";
import { defineComponent, openBlock, computed, createBlock } from "./b-vue-Da0clLYU.js";
// node_modules/@histoire/app/dist/bundled/chunks/InspectorGuideLink-DuGebLR4.js
var InspectorGuideLink_default = /* @__PURE__ */ defineComponent({
	__name: "InspectorGuideLink",
	props: { guide: {} },
	setup(__props) {
		const props = __props;
		const { story } = useSelection();
		const href = computed(() => {
			if (props.guide === "tests") return "https://histoire.dev/guide/testing.html";
			return `https://histoire.dev/guide/${story.value?.supportPluginId?.startsWith("svelte") ? "svelte3" : "vue3"}/${props.guide}.html`;
		});
		const label = computed(() => ({
			docs: "Add documentation",
			events: "Log events",
			tests: "Add tests"
		})[props.guide]);
		return (_ctx, _cache) => {
			return openBlock(), createBlock(WorkbenchGuideLink_default, {
				href: href.value,
				label: label.value
			}, null, 8, ["href", "label"]);
		};
	}
});
export { InspectorGuideLink_default as t };
