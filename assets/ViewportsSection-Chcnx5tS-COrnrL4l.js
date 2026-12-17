import { E as __exportAll, d as HstText, n as HstButton, s as HstNumber, t as BuiltinIcon } from "./controls-DpdwHd4q-B-vQPCyU.js";
import { withCtx, createTextVNode, defineComponent, withModifiers, Fragment, openBlock, ref, renderList, createElementBlock, normalizeClass, createCommentVNode, unref, createBlock, toDisplayString, createElementVNode as createBaseVNode, createVNode } from "./b-vue--8DWN1iH.js";
import { p as histoireConfig } from "./sandbox-shared-BFBQn1_a-DmP_8bLs.js";
import { r as usePresetConfigStore } from "./presets-config-CfdpjV2k-iCib2UXI.js";
import { t as SettingsRow_default } from "./SettingsRow-C4lda-j7-Cmo1S8Qw.js";
import { n as SettingsCard_default } from "./SettingsPage-yzu97HO_-CuWMSbEG.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/ViewportsSection-Chcnx5tS.js
var _hoisted_1 = {
	key: 0,
	class: "htw:text-[25px] htw:font-bold htw:m-[0_0_22px]"
};
var _hoisted_2 = { class: "htw:flex htw:items-center htw:justify-between htw:gap-[10px] htw:p-[13px_20px] htw:[border-bottom:1px_solid_var(--histoire-border,_#e4e4e7)]" };
var _hoisted_3 = { class: "htw:first:flex-1 htw:flex-1" };
var _hoisted_4 = { class: "htw:w-[125px] htw:text-muted htw:text-[12px]" };
var _hoisted_5 = {
	key: 0,
	role: "alert"
};
var _hoisted_6 = {
	key: 2,
	class: "htw:flex htw:flex-wrap htw:items-center htw:gap-[8px] htw:p-[10px_20px] htw:text-[12px]"
};
var ViewportsSection_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ViewportsSection",
	props: { embedded: { type: Boolean } },
	setup(__props) {
		const props = __props;
		const SaveToProject = void 0;
		const presets = usePresetConfigStore();
		const editing = ref(null);
		const draft = ref({
			label: "",
			width: 1024,
			height: 640
		});
		const error = ref("");
		/** Existing row identity survives collection removals and HMR reordering. */
		function edit(index) {
			const owner = index === null ? "new" : presets.viewportOwner(index);
			if (!owner) return;
			editing.value = owner;
			draft.value = index === null ? {
				label: "",
				width: 1024,
				height: 640
			} : { ...presets.responsivePresets.value[index] };
			error.value = "";
		}
		/** Validation remains in shared preset owner so toolbar never sees invalid dimensions. */
		function save() {
			try {
				const value = {
					...draft.value,
					height: draft.value.height === "" || draft.value.height == null ? null : draft.value.height
				};
				if (editing.value === "new") presets.addViewport(value);
				else if (editing.value) presets.updateViewport(editing.value, value);
				editing.value = null;
			} catch (reason) {
				error.value = reason instanceof Error ? reason.message : String(reason);
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("section", { class: normalizeClass(["htw:w-[min(100%,_740px)] htw:mx-auto", { "histoire-settings-embedded": props.embedded }]) }, [!__props.embedded ? (openBlock(), createElementBlock("h1", _hoisted_1, " Viewports ")) : createCommentVNode("", true), createVNode(SettingsCard_default, null, {
				default: withCtx(() => [
					createBaseVNode("header", _hoisted_2, [_cache[6] || (_cache[6] = createBaseVNode("strong", null, "Viewport presets", -1)), createVNode(unref(HstButton), {
						color: "default",
						class: "htw:inline-flex htw:items-center htw:gap-[6px]",
						type: "button",
						onClick: _cache[0] || (_cache[0] = ($event) => edit(null))
					}, {
						default: withCtx(() => [..._cache[5] || (_cache[5] = [createTextVNode(" + Add preset ", -1)])]),
						_: 1
					})]),
					(openBlock(true), createElementBlock(Fragment, null, renderList(unref(presets).responsivePresets.value, (preset, index) => {
						return openBlock(), createBlock(SettingsRow_default, {
							key: unref(presets).viewportKey(index),
							viewport: ""
						}, {
							default: withCtx(() => [
								createVNode(unref(BuiltinIcon), {
									icon: preset.width < 600 ? "mobile" : preset.width < 1e3 ? "tablet" : preset.width < 1280 ? "laptop" : "screen",
									size: 17
								}, null, 8, ["icon"]),
								createBaseVNode("strong", _hoisted_3, toDisplayString(preset.label), 1),
								createBaseVNode("code", _hoisted_4, toDisplayString(preset.width) + " × " + toDisplayString(preset.height ?? "Auto"), 1),
								createVNode(unref(HstButton), {
									"icon-only": "",
									color: "default",
									class: "htw:border-0 htw:bg-transparent htw:[&:hover]:bg-transparent htw:text-muted",
									type: "button",
									"aria-label": `Edit ${preset.label}`,
									onClick: ($event) => edit(index)
								}, {
									default: withCtx(() => [createVNode(unref(BuiltinIcon), {
										icon: "edit",
										size: 15
									})]),
									_: 1
								}, 8, ["aria-label", "onClick"]),
								createVNode(unref(HstButton), {
									"icon-only": "",
									color: "default",
									class: "htw:border-0 htw:bg-transparent htw:[&:hover]:bg-transparent htw:text-muted",
									type: "button",
									"aria-label": `Remove ${preset.label}`,
									onClick: ($event) => unref(presets).removeViewport(index)
								}, {
									default: withCtx(() => [createVNode(unref(BuiltinIcon), {
										icon: "trash-can",
										size: 15
									})]),
									_: 1
								}, 8, ["aria-label", "onClick"])
							]),
							_: 2
						}, 1024);
					}), 128)),
					editing.value !== null ? (openBlock(), createBlock(SettingsRow_default, {
						key: 0,
						as: "form",
						onSubmit: withModifiers(save, ["prevent"])
					}, {
						default: withCtx(() => [
							createVNode(unref(HstText), {
								modelValue: draft.value.label,
								"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => draft.value.label = $event),
								layout: "inline",
								class: "htw:min-w-0",
								"aria-label": "Preset name",
								placeholder: "Name",
								required: ""
							}, null, 8, ["modelValue"]),
							createVNode(unref(HstNumber), {
								modelValue: draft.value.width,
								"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => draft.value.width = $event),
								layout: "inline",
								class: "htw:min-w-0 htw:w-[90px]",
								"aria-label": "Viewport width",
								min: "1",
								required: ""
							}, null, 8, ["modelValue"]),
							createVNode(unref(HstNumber), {
								layout: "inline",
								"model-value": typeof draft.value.height === "number" ? draft.value.height : null,
								class: "htw:min-w-0 htw:w-[90px]",
								"aria-label": "Viewport height",
								min: "1",
								placeholder: "Auto",
								"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => draft.value.height = $event)
							}, null, 8, ["model-value"]),
							createVNode(unref(HstButton), {
								color: "default",
								type: "submit"
							}, {
								default: withCtx(() => [..._cache[7] || (_cache[7] = [createTextVNode(" Save ", -1)])]),
								_: 1
							}),
							createVNode(unref(HstButton), {
								color: "default",
								type: "button",
								onClick: _cache[4] || (_cache[4] = ($event) => editing.value = null)
							}, {
								default: withCtx(() => [..._cache[8] || (_cache[8] = [createTextVNode(" Cancel ", -1)])]),
								_: 1
							}),
							error.value ? (openBlock(), createElementBlock("span", _hoisted_5, toDisplayString(error.value), 1)) : createCommentVNode("", true)
						]),
						_: 1
					})) : createCommentVNode("", true),
					unref(SaveToProject) ? (openBlock(), createBlock(unref(SaveToProject), {
						key: 1,
						path: "responsivePresets",
						value: unref(presets).responsivePresets.value,
						"project-value": unref(histoireConfig).responsivePresets,
						local: unref(presets).viewportsOverridden.value,
						onReset: unref(presets).resetViewports,
						onSaved: unref(presets).resetViewports
					}, null, 8, [
						"value",
						"project-value",
						"local",
						"onReset",
						"onSaved"
					])) : unref(presets).viewportsOverridden.value ? (openBlock(), createElementBlock("div", _hoisted_6, [createVNode(unref(HstButton), {
						color: "default",
						type: "button",
						onClick: unref(presets).resetViewports
					}, {
						default: withCtx(() => [..._cache[9] || (_cache[9] = [createTextVNode(" Reset to project ", -1)])]),
						_: 1
					}, 8, ["onClick"])])) : createCommentVNode("", true)
				]),
				_: 1
			})], 2);
		};
	}
});
var ViewportsSection_exports = /* @__PURE__ */ __exportAll({ default: () => ViewportsSection_default });
var ViewportsSection_default = ViewportsSection_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { ViewportsSection_exports as n, ViewportsSection_default as t };
