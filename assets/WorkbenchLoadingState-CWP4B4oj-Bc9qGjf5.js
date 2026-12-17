import { T as useLoadingDelay, c as HstPulsatingDisc } from "./controls-DpdwHd4q-B-vQPCyU.js";
import { withCtx, defineComponent, renderSlot, openBlock, createCommentVNode, unref, createBlock, createElementVNode as createBaseVNode, createVNode, createSlots } from "./b-vue--8DWN1iH.js";
import { i as WorkbenchStateLayout_default } from "./sandbox-shared-BFBQn1_a-UJvY4oS8.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/WorkbenchLoadingState-CWP4B4oj.js
var _hoisted_1 = {
	class: "htw:grid htw:place-items-center htw:flex-none htw:size-12 htw:mb-2 htw:text-accent",
	"aria-hidden": "true"
};
var WorkbenchLoadingState_default = /* @__PURE__ */ defineComponent({
	__name: "WorkbenchLoadingState",
	props: {
		title: {},
		fill: { type: Boolean },
		flush: { type: Boolean },
		immediate: {
			type: Boolean,
			default: false
		}
	},
	setup(__props) {
		const props = __props;
		const visible = useLoadingDelay(() => !props.immediate);
		return (_ctx, _cache) => {
			return __props.immediate || unref(visible) ? (openBlock(), createBlock(WorkbenchStateLayout_default, {
				key: 0,
				title: __props.title,
				fill: __props.fill,
				flush: __props.flush,
				role: "status",
				atomic: ""
			}, createSlots({
				visual: withCtx(() => [createBaseVNode("div", _hoisted_1, [createVNode(unref(HstPulsatingDisc), {
					immediate: "",
					size: 32
				})])]),
				_: 2
			}, [_ctx.$slots.default ? {
				name: "default",
				fn: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				key: "0"
			} : void 0]), 1032, [
				"title",
				"fill",
				"flush"
			])) : createCommentVNode("", true);
		};
	}
});
//#endregion
export { WorkbenchLoadingState_default as t };
