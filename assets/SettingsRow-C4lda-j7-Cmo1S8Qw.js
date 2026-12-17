import { withCtx, defineComponent, renderSlot, resolveDynamicComponent, openBlock, normalizeClass, createBlock } from "./b-vue--8DWN1iH.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/SettingsRow-C4lda-j7.js
var SettingsRow_default = /* @__PURE__ */ defineComponent({
	__name: "SettingsRow",
	props: {
		as: {},
		wrap: { type: Boolean },
		viewport: { type: Boolean }
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createBlock(resolveDynamicComponent(__props.as ?? "div"), {
				"data-wrap": __props.wrap,
				class: normalizeClass(["htw:flex htw:items-center htw:gap-[18px] htw:px-5 htw:[border-bottom:1px_solid_var(--histoire-border,_#e4e4e7)] htw:last:[border-bottom:0] htw:[@media(max-width:_600px)]:gap-[8px] htw:[@media(max-width:_600px)]:flex-wrap htw:[@media(max-width:_600px)]:px-[14px] htw:data-[wrap=true]:flex-wrap", __props.viewport ? "htw:py-row-viewport" : "htw:py-row-settings htw:[@media(max-width:_600px)]:py-[calc(var(--histoire-settings-row-padding,_20px)_-_6px)]"])
			}, {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 8, ["data-wrap", "class"]);
		};
	}
});
//#endregion
export { SettingsRow_default as t };
