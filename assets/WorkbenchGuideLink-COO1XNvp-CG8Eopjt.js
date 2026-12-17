import { n as HstButton } from "./controls-DpdwHd4q-B-vQPCyU.js";
import { withCtx, createTextVNode, defineComponent, openBlock, unref, createBlock, toDisplayString } from "./b-vue--8DWN1iH.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/WorkbenchGuideLink-COO1XNvp.js
var WorkbenchGuideLink_default = /* @__PURE__ */ defineComponent({
	__name: "WorkbenchGuideLink",
	props: {
		href: {},
		label: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(HstButton), {
				as: "a",
				color: "flat",
				tone: "accent",
				href: __props.href,
				target: "_blank",
				rel: "noopener noreferrer"
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(__props.label), 1)]),
				_: 1
			}, 8, ["href"]);
		};
	}
});
//#endregion
export { WorkbenchGuideLink_default as t };
