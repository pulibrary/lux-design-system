import { d as HstText, n as HstButton } from "./controls-DpdwHd4q-B-vQPCyU.js";
import { withCtx, createTextVNode, defineComponent, withModifiers, Fragment, openBlock, ref, renderList, normalizeStyle, computed, createElementBlock, createCommentVNode, unref, createBlock, toDisplayString, createElementVNode as createBaseVNode, createVNode } from "./b-vue--8DWN1iH.js";
import { p as histoireConfig } from "./sandbox-shared-BFBQn1_a-UJvY4oS8.js";
import { N as useHistoireSnapshot } from "./extensions-D4ZHok30-y7eVFxLk.js";
import { r as useHistoireSession } from "./src-BC3l2JoZ-BAfEMnCh.js";
import { a as useUiSettingsStore } from "./settings-B8QvkMcW-COfiDzm5.js";
import { i as getBackgroundPresetStyle, r as getBackgroundPreset } from "./background-CUUIkZVL-DbtEB8gi.js";
import { r as usePresetConfigStore } from "./presets-config-CfdpjV2k-iCib2UXI.js";
import { t as backgroundPatch } from "./settings-BbefKI5N-CzlbYA7h.js";
import { t as SettingsRow_default } from "./SettingsRow-C4lda-j7-Cmo1S8Qw.js";
import { n as SettingsCard_default } from "./SettingsPage-yzu97HO_-DRUscXlI.js";
import { t as SettingsChoices_default } from "./SettingsChoices-BoESgi62-CxwDNx30.js";
import { t as ViewportsSection_default } from "./ViewportsSection-Chcnx5tS-8q_9Bvii.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/AppearanceSection-DKEXkTbE.js
var _hoisted_1$1 = { class: "htw:flex htw:items-center htw:justify-between htw:gap-[10px] htw:p-[13px_20px] htw:[border-bottom:1px_solid_var(--histoire-border,_#e4e4e7)]" };
var _hoisted_2$1 = { class: "htw:flex htw:flex-wrap htw:gap-[10px] htw:p-[20px]" };
var _hoisted_3 = { class: "htw:flex htw:justify-center htw:gap-[8px]" };
var _hoisted_4 = {
	key: 2,
	class: "htw:flex htw:flex-wrap htw:items-center htw:gap-[8px] htw:p-[10px_20px] htw:text-[12px]"
};
var _hoisted_5 = {
	key: 3,
	role: "alert"
};
var BackgroundsSection_default = /* @__PURE__ */ defineComponent({
	__name: "BackgroundsSection",
	setup(__props) {
		const SaveToProject = void 0;
		const session = useHistoireSession();
		const snapshot = useHistoireSnapshot();
		const presets = usePresetConfigStore();
		const editing = ref(null);
		const draft = ref({
			label: "",
			color: "#ffffff"
		});
		const error = ref("");
		/** Clicking swatches updates canonical story background immediately. */
		async function select(value) {
			try {
				const patch = backgroundPatch(value);
				if (!patch) throw new Error("Background color is not supported");
				await session.settings.update(patch);
				error.value = "";
			} catch (reason) {
				error.value = reason instanceof Error ? reason.message : String(reason);
			}
		}
		/** Editor retains source/local owner while other rows are removed or reordered. */
		function edit(index) {
			const owner = index === null ? "new" : presets.backgroundOwner(index);
			if (!owner) return;
			editing.value = owner;
			draft.value = index === null ? {
				label: "",
				color: "#ffffff"
			} : { ...presets.backgroundPresets.value[index] };
			error.value = "";
		}
		/** Persist only validated color data and labels. */
		function save() {
			try {
				if (editing.value === "new") presets.addBackground(draft.value);
				else if (editing.value) presets.updateBackground(editing.value, draft.value);
				editing.value = null;
			} catch (reason) {
				error.value = reason instanceof Error ? reason.message : String(reason);
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(SettingsCard_default, null, {
				default: withCtx(() => [
					createBaseVNode("header", _hoisted_1$1, [_cache[6] || (_cache[6] = createBaseVNode("strong", null, "Story backgrounds", -1)), createVNode(unref(HstButton), {
						color: "default",
						class: "htw:inline-flex htw:items-center htw:gap-[6px]",
						type: "button",
						onClick: _cache[0] || (_cache[0] = ($event) => edit(null))
					}, {
						default: withCtx(() => [..._cache[5] || (_cache[5] = [createTextVNode(" + Add background ", -1)])]),
						_: 1
					})]),
					createBaseVNode("div", _hoisted_2$1, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(presets).backgroundPresets.value, (preset, index) => {
						return openBlock(), createElementBlock("div", {
							key: unref(presets).backgroundKey(index),
							class: "htw:w-[100px] htw:flex htw:flex-col htw:text-center htw:gap-[6px] htw:text-[12px]"
						}, [
							createVNode(unref(HstButton), {
								class: "htw:w-full htw:h-[60px] htw:font-semibold htw:[&[aria-pressed=true]]:[outline:2px_solid_var(--histoire-accent,_#10b981)] htw:[&[aria-pressed=true]]:[outline-offset:2px]",
								color: "flat",
								type: "button",
								style: normalizeStyle(unref(getBackgroundPresetStyle)(preset)),
								"aria-label": `Select ${preset.label} background`,
								"aria-pressed": unref(getBackgroundPreset)(unref(snapshot).settings) === preset.color,
								onClick: ($event) => select(preset.color)
							}, {
								default: withCtx(() => [..._cache[7] || (_cache[7] = [createTextVNode(" Aa ", -1)])]),
								_: 1
							}, 8, [
								"style",
								"aria-label",
								"aria-pressed",
								"onClick"
							]),
							createBaseVNode("span", null, toDisplayString(preset.label), 1),
							createBaseVNode("div", _hoisted_3, [createVNode(unref(HstButton), {
								class: "htw:text-muted",
								color: "flat",
								type: "button",
								"aria-label": `Edit ${preset.label} background`,
								onClick: ($event) => edit(index)
							}, {
								default: withCtx(() => [..._cache[8] || (_cache[8] = [createTextVNode(" Edit ", -1)])]),
								_: 1
							}, 8, ["aria-label", "onClick"]), createVNode(unref(HstButton), {
								class: "htw:text-muted",
								color: "flat",
								type: "button",
								"aria-label": `Remove ${preset.label} background`,
								onClick: ($event) => unref(presets).removeBackground(index)
							}, {
								default: withCtx(() => [..._cache[9] || (_cache[9] = [createTextVNode(" Remove ", -1)])]),
								_: 1
							}, 8, ["aria-label", "onClick"])])
						]);
					}), 128))]),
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
								"aria-label": "Background name",
								placeholder: "Name",
								required: ""
							}, null, 8, ["modelValue"]),
							createVNode(unref(HstText), {
								modelValue: draft.value.color,
								"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => draft.value.color = $event),
								layout: "inline",
								class: "htw:min-w-0",
								"aria-label": "Background color",
								placeholder: "#ffffff",
								required: ""
							}, null, 8, ["modelValue"]),
							createVNode(unref(HstText), {
								modelValue: draft.value.contrastColor,
								"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => draft.value.contrastColor = $event),
								layout: "inline",
								class: "htw:min-w-0",
								"aria-label": "Text contrast color",
								placeholder: "Text color"
							}, null, 8, ["modelValue"]),
							createVNode(unref(HstButton), {
								color: "default",
								type: "submit"
							}, {
								default: withCtx(() => [..._cache[10] || (_cache[10] = [createTextVNode(" Save ", -1)])]),
								_: 1
							}),
							createVNode(unref(HstButton), {
								color: "default",
								type: "button",
								onClick: _cache[4] || (_cache[4] = ($event) => editing.value = null)
							}, {
								default: withCtx(() => [..._cache[11] || (_cache[11] = [createTextVNode(" Cancel ", -1)])]),
								_: 1
							})
						]),
						_: 1
					})) : createCommentVNode("", true),
					unref(SaveToProject) ? (openBlock(), createBlock(unref(SaveToProject), {
						key: 1,
						path: "backgroundPresets",
						value: unref(presets).backgroundPresets.value,
						"project-value": unref(histoireConfig).backgroundPresets,
						local: unref(presets).backgroundsOverridden.value,
						onReset: unref(presets).resetBackgrounds,
						onSaved: unref(presets).resetBackgrounds
					}, null, 8, [
						"value",
						"project-value",
						"local",
						"onReset",
						"onSaved"
					])) : unref(presets).backgroundsOverridden.value ? (openBlock(), createElementBlock("div", _hoisted_4, [createVNode(unref(HstButton), {
						color: "default",
						type: "button",
						onClick: unref(presets).resetBackgrounds
					}, {
						default: withCtx(() => [..._cache[12] || (_cache[12] = [createTextVNode(" Reset to project ", -1)])]),
						_: 1
					}, 8, ["onClick"])])) : createCommentVNode("", true),
					error.value ? (openBlock(), createElementBlock("span", _hoisted_5, toDisplayString(error.value), 1)) : createCommentVNode("", true)
				]),
				_: 1
			});
		};
	}
});
var _hoisted_1 = { class: "htw:w-[min(100%,_740px)] htw:mx-auto" };
var _hoisted_2 = {
	key: 2,
	role: "alert"
};
var AppearanceSection_default = /* @__PURE__ */ defineComponent({
	__name: "AppearanceSection",
	setup(__props) {
		const SaveToProject = void 0;
		const session = useHistoireSession();
		const snapshot = useHistoireSnapshot();
		const settings = useUiSettingsStore();
		const error = ref("");
		const scheme = computed(() => snapshot.value.settings.colorScheme);
		/** Runtime settings remain canonical, including system mode and existing persistence keys. */
		async function setScheme(value) {
			try {
				await session.settings.update({ colorScheme: value });
				error.value = "";
			} catch (reason) {
				error.value = reason instanceof Error ? reason.message : String(reason);
			}
		}
		/** Saved project default supersedes the browser override after runtime restarts. */
		function clearColorPreference() {
			try {
				(histoireConfig.theme.storeColorScheme ? localStorage : sessionStorage).removeItem("histoire-color-scheme");
			} catch {}
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("section", _hoisted_1, [
				_cache[4] || (_cache[4] = createBaseVNode("h1", { class: "htw:text-[25px] htw:font-bold htw:m-[0_0_22px]" }, " Appearance ", -1)),
				createVNode(SettingsCard_default, null, {
					default: withCtx(() => [
						!unref(histoireConfig).theme.hideColorSchemeSwitch ? (openBlock(), createBlock(SettingsRow_default, {
							key: 0,
							wrap: ""
						}, {
							default: withCtx(() => [_cache[2] || (_cache[2] = createBaseVNode("strong", { class: "htw:first:flex-1" }, "Color scheme", -1)), createVNode(SettingsChoices_default, {
								"aria-label": "Color scheme",
								"model-value": scheme.value,
								options: [
									{
										value: "auto",
										label: "System"
									},
									{
										value: "light",
										label: "Light"
									},
									{
										value: "dark",
										label: "Dark"
									}
								],
								"onUpdate:modelValue": setScheme
							}, null, 8, ["model-value"])]),
							_: 1
						})) : createCommentVNode("", true),
						unref(SaveToProject) && !unref(histoireConfig).theme.hideColorSchemeSwitch ? (openBlock(), createBlock(unref(SaveToProject), {
							key: 1,
							path: "theme.defaultColorScheme",
							value: scheme.value,
							"project-value": unref(histoireConfig).theme.defaultColorScheme,
							local: scheme.value !== unref(histoireConfig).theme.defaultColorScheme,
							onReset: _cache[0] || (_cache[0] = ($event) => setScheme(unref(histoireConfig).theme.defaultColorScheme ?? "auto")),
							onSaved: clearColorPreference
						}, null, 8, [
							"value",
							"project-value",
							"local"
						])) : createCommentVNode("", true),
						createVNode(SettingsRow_default, { wrap: "" }, {
							default: withCtx(() => [_cache[3] || (_cache[3] = createBaseVNode("strong", { class: "htw:first:flex-1" }, "Density", -1)), createVNode(SettingsChoices_default, {
								"aria-label": "Density",
								"model-value": unref(settings).state.density,
								options: [{
									value: "comfortable",
									label: "Comfortable"
								}, {
									value: "compact",
									label: "Compact"
								}],
								"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(settings).update({ density: $event }))
							}, null, 8, ["model-value"])]),
							_: 1
						}),
						error.value ? (openBlock(), createElementBlock("p", _hoisted_2, toDisplayString(error.value), 1)) : createCommentVNode("", true)
					]),
					_: 1
				}),
				createVNode(ViewportsSection_default, { embedded: "" }),
				createVNode(BackgroundsSection_default)
			]);
		};
	}
});
//#endregion
export { AppearanceSection_default as default };
