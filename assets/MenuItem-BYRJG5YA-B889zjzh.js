import { n as HstButton, t as BuiltinIcon } from "./controls-DpdwHd4q-B-vQPCyU.js";
import { withCtx, defineComponent, renderSlot, openBlock, createElementBlock, normalizeClass, createCommentVNode, unref, createBlock, toDisplayString, createElementVNode as createBaseVNode } from "./b-vue--8DWN1iH.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/MenuItem-BYRJG5YA.js
var _hoisted_1 = {
	key: 1,
	class: "htw:ml-auto htw:text-muted htw:font-mono htw:text-[10px] htw:font-normal"
};
var MenuItem_default = /* @__PURE__ */ defineComponent({
	__name: "MenuItem",
	props: {
		label: {},
		icon: {},
		shortcut: {},
		disabled: {},
		submenu: { type: Boolean },
		ai: { type: Boolean }
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(HstButton), {
				color: "flat",
				type: "button",
				role: "menuitem",
				tabindex: "-1",
				class: "htw:flex htw:w-full htw:min-h-[31px] htw:items-center htw:justify-start htw:gap-2.5 htw:py-1.5 htw:px-[9px] htw:text-body htw:text-left",
				disabled: Boolean(__props.disabled),
				"aria-disabled": Boolean(__props.disabled),
				title: __props.disabled,
				"aria-haspopup": __props.submenu ? "menu" : void 0
			}, {
				default: withCtx(() => [
					__props.icon ? (openBlock(), createBlock(unref(BuiltinIcon), {
						key: 0,
						icon: __props.icon,
						size: 16,
						class: normalizeClass(["htw:block htw:flex-none", __props.ai ? "htw:text-agent" : "htw:text-muted"])
					}, null, 8, ["icon", "class"])) : createCommentVNode("", true),
					createBaseVNode("span", null, toDisplayString(__props.label), 1),
					__props.shortcut ? (openBlock(), createElementBlock("span", _hoisted_1, toDisplayString(__props.shortcut), 1)) : createCommentVNode("", true),
					__props.submenu ? (openBlock(), createBlock(unref(BuiltinIcon), {
						key: 2,
						class: normalizeClass(["htw:ml-auto htw:block htw:flex-none", __props.ai ? "htw:text-agent" : "htw:text-muted"]),
						icon: "chevron-right",
						size: 12
					}, null, 8, ["class"])) : createCommentVNode("", true),
					renderSlot(_ctx.$slots, "default")
				]),
				_: 3
			}, 8, [
				"disabled",
				"aria-disabled",
				"title",
				"aria-haspopup"
			]);
		};
	}
});
//#endregion
export { MenuItem_default as t };
