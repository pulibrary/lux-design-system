import { t as BuiltinIcon } from "./controls-DpdwHd4q-B-vQPCyU.js";
import { withCtx, defineComponent, renderSlot, openBlock, unref, createBlock, createElementVNode as createBaseVNode, createVNode, createSlots } from "./b-vue--8DWN1iH.js";
import { i as WorkbenchStateLayout_default } from "./sandbox-shared-BFBQn1_a-DmP_8bLs.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/WorkbenchErrorState-CItnmi-S.js
var _hoisted_1 = {
	class: "htw:grid htw:place-items-center htw:flex-none htw:size-12 htw:mb-2 htw:rounded-full htw:text-danger-text htw:bg-danger-soft",
	"aria-hidden": "true"
};
var WorkbenchErrorState_default = /* @__PURE__ */ defineComponent({
	__name: "WorkbenchErrorState",
	props: {
		icon: { default: "error-filled" },
		title: {},
		fill: { type: Boolean },
		flush: { type: Boolean }
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createBlock(WorkbenchStateLayout_default, {
				title: __props.title,
				fill: __props.fill,
				flush: __props.flush,
				role: "alert",
				atomic: ""
			}, createSlots({
				visual: withCtx(() => [createBaseVNode("span", _hoisted_1, [createVNode(unref(BuiltinIcon), {
					icon: __props.icon,
					size: 22
				}, null, 8, ["icon"])])]),
				_: 2
			}, [_ctx.$slots.default ? {
				name: "default",
				fn: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				key: "0"
			} : void 0, _ctx.$slots.actions ? {
				name: "actions",
				fn: withCtx(() => [renderSlot(_ctx.$slots, "actions")]),
				key: "1"
			} : void 0]), 1032, [
				"title",
				"fill",
				"flush"
			]);
		};
	}
});
//#endregion
export { WorkbenchErrorState_default as t };
