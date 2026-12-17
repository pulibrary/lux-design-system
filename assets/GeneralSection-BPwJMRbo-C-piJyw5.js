import { n as HstButton, u as HstSwitch } from "./controls-DpdwHd4q-B-vQPCyU.js";
import { withCtx, createTextVNode, defineComponent, openBlock, createElementBlock, createCommentVNode, unref, createBlock, createElementVNode as createBaseVNode, createVNode } from "./b-vue--8DWN1iH.js";
import { p as histoireConfig } from "./sandbox-shared-BFBQn1_a-UJvY4oS8.js";
import { a as useUiSettingsStore } from "./settings-B8QvkMcW-COfiDzm5.js";
import { t as SettingsRow_default } from "./SettingsRow-C4lda-j7-Cmo1S8Qw.js";
import { n as SettingsCard_default } from "./SettingsPage-yzu97HO_-DRUscXlI.js";
import { t as SettingsChoices_default } from "./SettingsChoices-BoESgi62-CxwDNx30.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/GeneralSection-BPwJMRbo.js
var _hoisted_1 = { class: "htw:w-[min(100%,_740px)] htw:mx-auto" };
var GeneralSection_default = /* @__PURE__ */ defineComponent({
	__name: "GeneralSection",
	setup(__props) {
		const SaveToProject = void 0;
		const settings = useUiSettingsStore();
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("section", _hoisted_1, [_cache[8] || (_cache[8] = createBaseVNode("h1", { class: "htw:text-[25px] htw:font-bold htw:m-[0_0_22px]" }, " General ", -1)), createVNode(SettingsCard_default, null, {
				default: withCtx(() => [
					createVNode(SettingsRow_default, { wrap: "" }, {
						default: withCtx(() => [_cache[4] || (_cache[4] = createBaseVNode("strong", { class: "htw:first:flex-1" }, "Default arrangement", -1)), createVNode(SettingsChoices_default, {
							"aria-label": "Default arrangement",
							"model-value": unref(settings).defaultArrange.value ?? unref(histoireConfig).ui?.defaultArrange ?? "grid",
							options: [
								{
									value: "single",
									label: "Single variant"
								},
								{
									value: "grid",
									label: "Grid"
								},
								{
									value: "list",
									label: "List"
								}
							],
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(settings).setArrange($event))
						}, null, 8, ["model-value"])]),
						_: 1
					}),
					unref(SaveToProject) ? (openBlock(), createBlock(unref(SaveToProject), {
						key: 0,
						path: "ui.defaultArrange",
						value: unref(settings).defaultArrange.value ?? unref(histoireConfig).ui?.defaultArrange ?? "grid",
						"project-value": unref(histoireConfig).ui?.defaultArrange,
						local: unref(settings).defaultArrange.value !== void 0,
						onReset: _cache[1] || (_cache[1] = ($event) => unref(settings).setArrange(void 0)),
						onSaved: _cache[2] || (_cache[2] = ($event) => unref(settings).setArrange(void 0))
					}, null, 8, [
						"value",
						"project-value",
						"local"
					])) : createCommentVNode("", true),
					createVNode(SettingsRow_default, null, {
						default: withCtx(() => [_cache[5] || (_cache[5] = createBaseVNode("label", {
							class: "htw:first:flex-1",
							for: "histoire-sync-zoom"
						}, "Sync zoom across stories", -1)), createVNode(unref(HstSwitch), {
							id: "histoire-sync-zoom",
							class: "htw:ms-auto",
							layout: "inline",
							"model-value": unref(settings).state.syncZoom,
							"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(settings).update({ syncZoom: $event }))
						}, null, 8, ["model-value"])]),
						_: 1
					}),
					createVNode(SettingsRow_default, null, {
						default: withCtx(() => [_cache[7] || (_cache[7] = createBaseVNode("strong", { class: "htw:first:flex-1" }, "Local preferences", -1)), createVNode(unref(HstButton), {
							color: "default",
							type: "button",
							onClick: unref(settings).reset
						}, {
							default: withCtx(() => [..._cache[6] || (_cache[6] = [createTextVNode(" Reset preferences ", -1)])]),
							_: 1
						}, 8, ["onClick"])]),
						_: 1
					})
				]),
				_: 1
			})]);
		};
	}
});
//#endregion
export { GeneralSection_default as default };
