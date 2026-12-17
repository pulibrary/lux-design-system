import { d as HstText, f as HstTextarea, l as HstSelect, n as HstButton, r as HstButtonGroup, s as HstNumber, t as BuiltinIcon, u as HstSwitch } from "./controls-DpdwHd4q-B-vQPCyU.js";
import { _l as getHistoireMatrixRange, bl as getHistoireNumericMatrixValues, vl as getHistoireMatrixRangeValues } from "./vendor-Dus3wX5f.js";import { withCtx, createTextVNode, defineComponent, watch, renderSlot, withModifiers, Fragment, resolveDynamicComponent, openBlock, withKeys, ref, renderList, useId, computed, createElementBlock, createCommentVNode, unref, createBlock, toDisplayString, nextTick, createElementVNode as createBaseVNode, onMounted, createVNode } from "./b-vue--8DWN1iH.js";
import { r as WorkbenchEmptyState_default } from "./sandbox-shared-BFBQn1_a-CDP6oLZW.js";
import { M as useHistoireResource, j as useHistoireContext } from "./extensions-D4ZHok30-CqHsjBqm.js";
import { a as formatMatrixValue, c as matrixValueKey, f as useMatrixStore, i as formatMatrixCustomValues, l as matrixVariantSnippet, n as equalMatrixValue, r as filterMatrixValues, s as isNumericMatrixAxis, u as parseMatrixCustomValues } from "./matrix-BPPIGW-q-9ZrIs1Rh.js";
import { t as useSelection } from "./selection-DkuCiCBn-z-r_Hb66.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/MatrixInspector-CYtq-YlB.js
var MatrixAxisForm_default = /* @__PURE__ */ defineComponent({
	__name: "MatrixAxisForm",
	props: { as: { default: "div" } },
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createBlock(resolveDynamicComponent(__props.as), { class: "htw:grid htw:gap-2 htw:min-w-0 htw:p-2.5 htw:border htw:border-solid htw:border-border htw:rounded-panel htw:[--histoire-control-margin:0px] htw:[--histoire-control-wrapper-padding:0px] htw:[--histoire-control-gap:6px]" }, {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			});
		};
	}
});
var _hoisted_1$6 = { class: "htw:flex htw:justify-end htw:items-center htw:gap-2" };
var MatrixAxisFormActions_default = /* @__PURE__ */ defineComponent({
	__name: "MatrixAxisFormActions",
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$6, [renderSlot(_ctx.$slots, "default")]);
		};
	}
});
var _hoisted_1$5 = {
	key: 0,
	class: "htw:text-danger htw:text-[12px]",
	role: "alert"
};
var MatrixCustomValues_default = /* @__PURE__ */ defineComponent({
	__name: "MatrixCustomValues",
	props: { name: {} },
	emits: ["close"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const matrix = useMatrixStore();
		const draft = ref("");
		const error = ref("");
		const field = ref();
		const values = computed(() => matrix.customAxes.value[props.name] ?? matrix.axes.value.find((axis) => axis.name === props.name)?.values);
		watch([
			() => matrix.storyId.value,
			() => props.name,
			() => JSON.stringify(values.value)
		], synchronizeDraft, { immediate: true });
		onMounted(() => field.value?.focus());
		/** Restore saved values and clear errors without publishing draft edits. */
		function synchronizeDraft() {
			draft.value = formatMatrixCustomValues(values.value ?? []);
			error.value = "";
		}
		/** Publish only a complete valid domain; malformed drafts remain local. */
		function apply() {
			try {
				matrix.setCustomAxis(props.name, parseMatrixCustomValues(draft.value));
				error.value = "";
				emit("close");
			} catch (cause) {
				error.value = cause.message;
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(MatrixAxisForm_default, {
				role: "group",
				"aria-label": `${__props.name} custom values`,
				onKeydown: [
					_cache[2] || (_cache[2] = withKeys(withModifiers(($event) => emit("close"), ["stop"]), ["esc"])),
					withKeys(withModifiers(apply, [
						"ctrl",
						"exact",
						"prevent"
					]), ["enter"]),
					withKeys(withModifiers(apply, [
						"meta",
						"exact",
						"prevent"
					]), ["enter"])
				]
			}, {
				default: withCtx(() => [
					createVNode(unref(HstTextarea), {
						ref_key: "field",
						ref: field,
						modelValue: draft.value,
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => draft.value = $event),
						"input-class": "htw:font-mono htw:text-[12px]",
						title: "Values",
						"aria-label": "Values",
						placeholder: "One value per line",
						spellcheck: "false",
						rows: Math.min(Math.max(draft.value.split("\n").length, 3), 8)
					}, null, 8, ["modelValue", "rows"]),
					error.value ? (openBlock(), createElementBlock("span", _hoisted_1$5, toDisplayString(error.value), 1)) : createCommentVNode("", true),
					createVNode(MatrixAxisFormActions_default, null, {
						default: withCtx(() => [createVNode(unref(HstButton), {
							color: "flat",
							type: "button",
							onClick: _cache[1] || (_cache[1] = ($event) => emit("close"))
						}, {
							default: withCtx(() => [..._cache[3] || (_cache[3] = [createTextVNode(" Cancel ", -1)])]),
							_: 1
						}), createVNode(unref(HstButton), {
							color: "primary",
							type: "button",
							onClick: apply
						}, {
							default: withCtx(() => [..._cache[4] || (_cache[4] = [createTextVNode(" Apply ", -1)])]),
							_: 1
						})]),
						_: 1
					})
				]),
				_: 1
			}, 8, ["aria-label", "onKeydown"]);
		};
	}
});
/** Parse a complete decimal/scientific token; blank or JavaScript syntax is invalid. */
function parseMatrixNumber(input) {
	const text = input.trim();
	if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(text)) return;
	const value = Number(text);
	return Number.isFinite(value) ? value === 0 ? 0 : value : void 0;
}
/** Validate the entire list before publishing any numeric matrix changes. */
function parseMatrixNumericValues(input) {
	const parsed = input.split(",").map(parseMatrixNumber);
	if (parsed.includes(void 0)) throw new Error("Enter comma-separated finite numbers");
	const values = getHistoireNumericMatrixValues(parsed);
	if (!values) throw new Error("Values must contain 2–64 distinct finite numbers");
	return values;
}
var _hoisted_1$4 = {
	key: 1,
	class: "htw:grid htw:grid-cols-3 htw:gap-2"
};
var _hoisted_2$4 = {
	key: 2,
	class: "htw:text-danger htw:text-[12px]",
	role: "alert"
};
var MatrixNumericValues_default = /* @__PURE__ */ defineComponent({
	__name: "MatrixNumericValues",
	props: { name: {} },
	emits: ["close"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const matrix = useMatrixStore();
		const axis = computed(() => matrix.axes.value.find((axis) => axis.name === props.name));
		const mode = ref("values");
		const values = ref("");
		const min = ref("");
		const max = ref("");
		const step = ref("");
		const error = ref("");
		watch([
			() => matrix.storyId.value,
			() => props.name,
			() => JSON.stringify(axis.value?.values)
		], (current, previous) => {
			if (current[0] !== previous?.[0] || current[1] !== previous?.[1]) mode.value = "values";
			synchronizeDraft();
		}, { immediate: true });
		/** Populate both editor modes from current domain, clearing unfinished input. */
		function synchronizeDraft() {
			const domain = axis.value?.values ?? [];
			values.value = domain.join(", ");
			const numeric = getHistoireNumericMatrixValues(domain);
			const range = numeric && getHistoireMatrixRange(numeric);
			min.value = range ? String(range.min) : "";
			max.value = range ? String(range.max) : "";
			step.value = range ? String(range.step) : "";
			error.value = "";
		}
		/** Reset discards local values and closes the editor. */
		function reset() {
			try {
				matrix.resetNumericValues(props.name);
				emit("close");
			} catch (cause) {
				error.value = cause.message;
			}
		}
		/** Publish validated list/range only when the whole draft is usable. */
		function apply() {
			try {
				let domain;
				if (mode.value === "values") domain = parseMatrixNumericValues(values.value);
				else {
					const range = getHistoireMatrixRangeValues({
						min: parseMatrixNumber(min.value),
						max: parseMatrixNumber(max.value),
						step: parseMatrixNumber(step.value)
					});
					const numeric = getHistoireNumericMatrixValues(range);
					if (!numeric) throw new Error("Enter an increasing range with a positive step and 2–64 values");
					domain = numeric;
				}
				matrix.setNumericValues(props.name, domain);
				error.value = "";
				emit("close");
			} catch (cause) {
				error.value = cause.message;
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(MatrixAxisForm_default, {
				role: "group",
				"aria-label": `${__props.name} numeric values`,
				onKeydown: _cache[6] || (_cache[6] = withKeys(withModifiers(($event) => emit("close"), ["stop"]), ["esc"]))
			}, {
				default: withCtx(() => [
					createVNode(unref(HstButtonGroup), {
						modelValue: mode.value,
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => mode.value = $event),
						layout: "inline",
						"aria-label": `${__props.name} value input`,
						options: [{
							value: "values",
							label: "Values"
						}, {
							value: "range",
							label: "Range"
						}]
					}, null, 8, ["modelValue", "aria-label"]),
					mode.value === "values" ? (openBlock(), createBlock(unref(HstText), {
						key: 0,
						modelValue: values.value,
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => values.value = $event),
						title: "Values",
						"aria-label": `${__props.name} values`,
						spellcheck: "false",
						onKeydown: withKeys(withModifiers(apply, ["prevent"]), ["enter"])
					}, null, 8, [
						"modelValue",
						"aria-label",
						"onKeydown"
					])) : (openBlock(), createElementBlock("div", _hoisted_1$4, [
						createVNode(unref(HstText), {
							modelValue: min.value,
							"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => min.value = $event),
							title: "Min",
							"aria-label": `${__props.name} min`,
							onKeydown: withKeys(withModifiers(apply, ["prevent"]), ["enter"])
						}, null, 8, [
							"modelValue",
							"aria-label",
							"onKeydown"
						]),
						createVNode(unref(HstText), {
							modelValue: max.value,
							"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => max.value = $event),
							title: "Max",
							"aria-label": `${__props.name} max`,
							onKeydown: withKeys(withModifiers(apply, ["prevent"]), ["enter"])
						}, null, 8, [
							"modelValue",
							"aria-label",
							"onKeydown"
						]),
						createVNode(unref(HstText), {
							modelValue: step.value,
							"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => step.value = $event),
							title: "Step",
							"aria-label": `${__props.name} step`,
							onKeydown: withKeys(withModifiers(apply, ["prevent"]), ["enter"])
						}, null, 8, [
							"modelValue",
							"aria-label",
							"onKeydown"
						])
					])),
					error.value ? (openBlock(), createElementBlock("span", _hoisted_2$4, toDisplayString(error.value), 1)) : createCommentVNode("", true),
					createVNode(MatrixAxisFormActions_default, null, {
						default: withCtx(() => [
							createVNode(unref(HstButton), {
								class: "htw:me-auto",
								color: "flat",
								type: "button",
								onClick: reset
							}, {
								default: withCtx(() => [..._cache[7] || (_cache[7] = [createTextVNode(" Reset values ", -1)])]),
								_: 1
							}),
							createVNode(unref(HstButton), {
								color: "flat",
								type: "button",
								onClick: _cache[5] || (_cache[5] = ($event) => emit("close"))
							}, {
								default: withCtx(() => [..._cache[8] || (_cache[8] = [createTextVNode(" Cancel ", -1)])]),
								_: 1
							}),
							createVNode(unref(HstButton), {
								color: "primary",
								type: "button",
								onClick: apply
							}, {
								default: withCtx(() => [..._cache[9] || (_cache[9] = [createTextVNode(" Apply ", -1)])]),
								_: 1
							})
						]),
						_: 1
					})
				]),
				_: 1
			}, 8, ["aria-label"]);
		};
	}
});
var _hoisted_1$3 = ["data-open"];
var _hoisted_2$3 = { class: "htw:flex htw:items-center htw:gap-2 htw:min-w-0 htw:min-h-6 htw:font-mono htw:text-[11px]" };
var _hoisted_3$2 = { class: "htw:flex-none htw:text-text htw:text-[12px]" };
var _hoisted_4$2 = {
	key: 0,
	class: "htw:flex-1 htw:min-w-0 htw:overflow-hidden htw:text-muted htw:text-right htw:text-ellipsis htw:whitespace-nowrap htw:data-[accent]:text-accent-link",
	"data-accent": ""
};
var _hoisted_5$2 = ["title"];
var _hoisted_6$1 = { class: "htw:flex htw:flex-none htw:gap-0.5 htw:me-[-4px] htw:empty:hidden" };
var _hoisted_7$1 = ["aria-label"];
var _hoisted_8$1 = {
	key: 1,
	class: "htw:text-danger htw:text-[12px]",
	role: "alert"
};
var MatrixAxisEntry_default = /* @__PURE__ */ defineComponent({
	__name: "MatrixAxisEntry",
	props: {
		name: {},
		dimension: {}
	},
	setup(__props) {
		const props = __props;
		const matrix = useMatrixStore();
		const editor = matrix.axisEditor;
		const error = ref("");
		const axis = computed(() => matrix.axes.value.find((axis) => axis.name === props.name));
		const custom = computed(() => Object.hasOwn(matrix.customAxes.value, props.name));
		/** Custom axes always use the line editor, even when all values are numbers. */
		const numeric = computed(() => !custom.value && !!axis.value && isNumericMatrixAxis(axis.value, matrix.props.value));
		const open = computed(() => editor.editing.value === props.name && (custom.value || numeric.value));
		const values = computed(() => matrix.customAxes.value[props.name] ?? axis.value?.values ?? []);
		const filter = computed(() => props.dimension === "rows" ? matrix.rowValues.value : props.dimension === "cols" ? matrix.colValues.value : void 0);
		/** Compact one-line summary using editor notation, so `"2"` and `2` stay distinct. */
		const summary = computed(() => formatMatrixCustomValues(values.value).split("\n").join(", "));
		const selected = computed(() => axis.value ? filterMatrixValues(axis.value, filter.value) : []);
		/** Toggle this axis editor; opening it closes any other one. */
		function toggle() {
			if (open.value) editor.close();
			else editor.edit(props.name);
		}
		/** Close this editor only when it still owns the shared editing slot. */
		function close() {
			if (editor.editing.value === props.name) editor.close();
		}
		/** Axis subsets are multi-selection filters, including intentionally empty sets. */
		function toggleValue(value) {
			if (!props.dimension || !axis.value) return;
			const active = selected.value.some((item) => equalMatrixValue(item, value));
			matrix.setFilter(props.dimension, active ? selected.value.filter((item) => !equalMatrixValue(item, value)) : [...selected.value, value]);
		}
		/** Removal restores current source defaults, or retires the axis entirely. */
		function remove() {
			try {
				matrix.removeCustomAxis(props.name);
				error.value = "";
				close();
			} catch (cause) {
				error.value = cause.message;
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: "histoire-matrix-axis htw:grid htw:gap-2 htw:min-w-0 htw:mb-4",
				"data-open": open.value || void 0
			}, [
				createBaseVNode("div", _hoisted_2$3, [
					createBaseVNode("code", _hoisted_3$2, toDisplayString(__props.name), 1),
					__props.dimension ? (openBlock(), createElementBlock("span", _hoisted_4$2, toDisplayString(__props.dimension === "rows" ? "rows" : "columns") + " · " + toDisplayString(selected.value.length) + " of " + toDisplayString(values.value.length), 1)) : (openBlock(), createElementBlock("span", {
						key: 1,
						class: "htw:flex-1 htw:min-w-0 htw:overflow-hidden htw:text-muted htw:text-right htw:text-ellipsis htw:whitespace-nowrap htw:data-[accent]:text-accent-link",
						title: summary.value
					}, toDisplayString(summary.value), 9, _hoisted_5$2)),
					createBaseVNode("span", _hoisted_6$1, [custom.value || numeric.value ? (openBlock(), createBlock(unref(HstButton), {
						key: 0,
						class: "htw:[--histoire-icon-button-size:24px] htw:text-muted htw:hover:text-text htw:aria-pressed:text-text",
						"icon-only": "",
						color: "flat",
						type: "button",
						"aria-label": `Edit ${__props.name} values`,
						title: "Edit values",
						"aria-pressed": open.value,
						onClick: toggle
					}, {
						default: withCtx(() => [createVNode(unref(BuiltinIcon), {
							icon: "edit",
							size: 14
						})]),
						_: 1
					}, 8, ["aria-label", "aria-pressed"])) : createCommentVNode("", true), custom.value ? (openBlock(), createBlock(unref(HstButton), {
						key: 1,
						class: "htw:[--histoire-icon-button-size:24px] htw:text-muted htw:hover:text-text htw:aria-pressed:text-text",
						"icon-only": "",
						color: "flat",
						type: "button",
						"aria-label": `Remove ${__props.name} axis`,
						title: "Remove custom axis",
						onClick: remove
					}, {
						default: withCtx(() => [createVNode(unref(BuiltinIcon), {
							icon: "trash-can",
							size: 14
						})]),
						_: 1
					}, 8, ["aria-label"])) : createCommentVNode("", true)])
				]),
				__props.dimension && axis.value ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: "histoire-button-group-options",
					role: "group",
					"aria-label": `${__props.name} values`
				}, [(openBlock(true), createElementBlock(Fragment, null, renderList(axis.value.values, (value) => {
					return openBlock(), createBlock(unref(HstButton), {
						key: unref(matrixValueKey)(value),
						class: "htw:flex-1 htw:min-w-0 htw:overflow-hidden htw:text-ellipsis",
						title: unref(formatMatrixValue)(value),
						color: "flat",
						type: "button",
						"aria-pressed": selected.value.some((item) => unref(equalMatrixValue)(item, value)),
						onClick: ($event) => toggleValue(value)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(formatMatrixValue)(value)), 1)]),
						_: 2
					}, 1032, [
						"title",
						"aria-pressed",
						"onClick"
					]);
				}), 128))], 8, _hoisted_7$1)) : createCommentVNode("", true),
				error.value ? (openBlock(), createElementBlock("span", _hoisted_8$1, toDisplayString(error.value), 1)) : createCommentVNode("", true),
				open.value && custom.value ? (openBlock(), createBlock(MatrixCustomValues_default, {
					key: 2,
					name: __props.name,
					onClose: close
				}, null, 8, ["name"])) : open.value ? (openBlock(), createBlock(MatrixNumericValues_default, {
					key: __props.name,
					name: __props.name,
					onClose: close
				}, null, 8, ["name"])) : createCommentVNode("", true)
			], 8, _hoisted_1$3);
		};
	}
});
var _hoisted_1$2 = ["data-edited"];
var _hoisted_2$2 = { class: "htw:flex htw:items-center htw:justify-between htw:gap-2 htw:text-muted htw:font-mono htw:text-[13px]" };
var _hoisted_3$1 = { class: "htw:text-text htw:text-[13px]" };
var _hoisted_4$1 = {
	key: 0,
	class: "htw:text-accent-link htw:text-[13px]"
};
var _hoisted_5$1 = {
	key: 5,
	class: "htw:text-danger htw:text-[13px]",
	role: "alert"
};
var MatrixBaseProp_default = /* @__PURE__ */ defineComponent({
	__name: "MatrixBaseProp",
	props: {
		prop: {},
		value: {},
		values: {},
		edited: { type: Boolean }
	},
	emits: ["update"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const error = ref("");
		/** Select must use current domain instance after persisted object values are cloned. */
		const selected = computed(() => props.values?.find((value) => {
			try {
				return equalMatrixValue(value, props.value);
			} catch {
				return false;
			}
		}) ?? props.value);
		const text = computed(() => {
			if (typeof props.value === "string") return props.value;
			try {
				return JSON.stringify(props.value, null, 2) ?? "";
			} catch {
				return "";
			}
		});
		/** Structured values accept JSON only; input never evaluates JavaScript. */
		function structured(value) {
			try {
				emit("update", JSON.parse(value));
				error.value = "";
			} catch {
				error.value = "Enter valid JSON";
			}
		}
		/** Number edits reject unfinished/non-finite values without changing previews. */
		function number(value) {
			if (Number.isFinite(value)) emit("update", value);
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: "histoire-matrix-base-prop htw:flex htw:flex-col htw:gap-2 htw:mb-4",
				"data-edited": __props.edited
			}, [
				createBaseVNode("span", _hoisted_2$2, [createBaseVNode("code", _hoisted_3$1, [createTextVNode(toDisplayString(__props.prop.name), 1), __props.edited ? (openBlock(), createElementBlock("small", _hoisted_4$1, " · edited")) : createCommentVNode("", true)]), createBaseVNode("span", null, toDisplayString(__props.prop.type), 1)]),
				__props.values?.length ? (openBlock(), createBlock(unref(HstSelect), {
					key: 0,
					layout: "inline",
					"aria-label": __props.prop.name,
					"model-value": selected.value,
					options: __props.values.map((option) => ({
						value: option,
						label: unref(formatMatrixValue)(option)
					})),
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => emit("update", $event))
				}, null, 8, [
					"aria-label",
					"model-value",
					"options"
				])) : __props.prop.type === "boolean" || typeof __props.value === "boolean" ? (openBlock(), createBlock(unref(HstSwitch), {
					key: 1,
					layout: "inline",
					"aria-label": __props.prop.name,
					"model-value": Boolean(__props.value),
					"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => emit("update", $event))
				}, null, 8, ["aria-label", "model-value"])) : __props.prop.type === "number" || typeof __props.value === "number" ? (openBlock(), createBlock(unref(HstNumber), {
					key: 2,
					layout: "inline",
					"aria-label": __props.prop.name,
					"model-value": __props.value,
					"onUpdate:modelValue": number
				}, null, 8, ["aria-label", "model-value"])) : __props.prop.type === "string" || typeof __props.value === "string" || __props.value === void 0 ? (openBlock(), createBlock(unref(HstText), {
					key: 3,
					layout: "inline",
					"aria-label": __props.prop.name,
					type: "text",
					"model-value": String(__props.value ?? ""),
					"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => emit("update", $event))
				}, null, 8, ["aria-label", "model-value"])) : (openBlock(), createBlock(unref(HstTextarea), {
					key: 4,
					layout: "inline",
					"aria-label": __props.prop.name,
					"model-value": text.value,
					rows: "3",
					"onUpdate:modelValue": structured
				}, null, 8, ["aria-label", "model-value"])),
				error.value ? (openBlock(), createElementBlock("span", _hoisted_5$1, toDisplayString(error.value), 1)) : createCommentVNode("", true)
			], 8, _hoisted_1$2);
		};
	}
});
var _hoisted_1$1 = { class: "htw:grid htw:min-w-0" };
var _hoisted_2$1 = {
	key: 1,
	class: "htw:text-danger htw:text-[12px]",
	role: "alert"
};
var MatrixCustomAxes_default = /* @__PURE__ */ defineComponent({
	__name: "MatrixCustomAxes",
	setup(__props) {
		const matrix = useMatrixStore();
		const editor = matrix.axisEditor;
		const prop = ref("");
		const name = ref("");
		const draft = ref("");
		const error = ref("");
		const form = ref();
		const candidates = computed(() => matrix.props.value.filter((prop) => !matrix.usableAxes.value.some((axis) => axis.name === prop.name)));
		const unselected = computed(() => Object.keys(matrix.customAxes.value).filter((name) => name !== matrix.rows.value && name !== matrix.cols.value));
		watch(editor.adding, async (adding) => {
			prop.value = "";
			name.value = "";
			draft.value = "";
			error.value = "";
			if (!adding) return;
			await nextTick();
			const element = form.value?.$el;
			element?.scrollIntoView?.({ block: "nearest" });
			element?.querySelector("input[aria-label=\"Prop name\"]")?.focus();
		}, { immediate: true });
		/** New domains publish once, after name/domain/capacity/payload validation. */
		function add() {
			const selected = (prop.value || name.value).trim();
			if (Object.hasOwn(matrix.customAxes.value, selected)) {
				editor.edit(selected);
				return;
			}
			try {
				matrix.setCustomAxis(selected, parseMatrixCustomValues(draft.value));
				editor.close();
			} catch (cause) {
				error.value = cause.message;
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$1, [(openBlock(true), createElementBlock(Fragment, null, renderList(unselected.value, (axisName) => {
				return openBlock(), createBlock(MatrixAxisEntry_default, {
					key: axisName,
					name: axisName
				}, null, 8, ["name"]);
			}), 128)), unref(editor).adding.value ? (openBlock(), createBlock(MatrixAxisForm_default, {
				key: 0,
				ref_key: "form",
				ref: form,
				as: "form",
				"aria-label": "Add matrix axis",
				onSubmit: withModifiers(add, ["prevent"]),
				onKeydown: withKeys(withModifiers(unref(editor).close, ["stop"]), ["esc"])
			}, {
				default: withCtx(() => [
					createVNode(unref(HstSelect), {
						modelValue: prop.value,
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => prop.value = $event),
						title: "Prop",
						"aria-label": "Prop",
						options: [{
							value: "",
							label: "Custom name"
						}, ...candidates.value.map((prop) => ({
							value: prop.name,
							label: prop.name
						}))]
					}, null, 8, ["modelValue", "options"]),
					!prop.value ? (openBlock(), createBlock(unref(HstText), {
						key: 0,
						modelValue: name.value,
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => name.value = $event),
						title: "Prop name",
						"aria-label": "Prop name",
						spellcheck: "false"
					}, null, 8, ["modelValue"])) : createCommentVNode("", true),
					createVNode(unref(HstTextarea), {
						modelValue: draft.value,
						"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => draft.value = $event),
						"input-class": "htw:font-mono htw:text-[12px]",
						title: "Values",
						"aria-label": "Values",
						placeholder: "One value per line",
						rows: Math.min(Math.max(draft.value.split("\n").length, 3), 8),
						spellcheck: "false",
						onKeydown: [withKeys(withModifiers(add, [
							"ctrl",
							"exact",
							"prevent"
						]), ["enter"]), withKeys(withModifiers(add, [
							"meta",
							"exact",
							"prevent"
						]), ["enter"])]
					}, null, 8, [
						"modelValue",
						"rows",
						"onKeydown"
					]),
					error.value ? (openBlock(), createElementBlock("span", _hoisted_2$1, toDisplayString(error.value), 1)) : createCommentVNode("", true),
					createVNode(MatrixAxisFormActions_default, null, {
						default: withCtx(() => [createVNode(unref(HstButton), {
							color: "flat",
							type: "button",
							onClick: unref(editor).close
						}, {
							default: withCtx(() => [..._cache[3] || (_cache[3] = [createTextVNode(" Cancel ", -1)])]),
							_: 1
						}, 8, ["onClick"]), createVNode(unref(HstButton), {
							color: "primary",
							type: "submit"
						}, {
							default: withCtx(() => [..._cache[4] || (_cache[4] = [createTextVNode(" Add axis ", -1)])]),
							_: 1
						})]),
						_: 1
					})
				]),
				_: 1
			}, 8, ["onKeydown"])) : (openBlock(), createBlock(unref(HstButton), {
				key: 1,
				class: "htw:w-full htw:border htw:border-dashed htw:border-border htw:text-muted htw:hover:border-muted htw:hover:text-text",
				color: "flat",
				type: "button",
				onClick: unref(editor).add
			}, {
				default: withCtx(() => [createVNode(unref(BuiltinIcon), {
					icon: "add",
					size: 16
				}), _cache[5] || (_cache[5] = createTextVNode(" Add axis ", -1))]),
				_: 1
			}, 8, ["onClick"]))]);
		};
	}
});
var _hoisted_1 = { class: "htw:px-inspector-gutter htw:pt-0 htw:pb-4" };
var _hoisted_2 = { class: "htw:flex htw:items-center htw:gap-2 htw:min-w-0 htw:m-[2px_0_20px]" };
var _hoisted_3 = { class: "htw:flex htw:flex-col htw:gap-2.5 htw:min-w-0 htw:p-3 htw:border htw:border-solid htw:border-border htw:rounded-panel htw:bg-transparent htw:text-[11px] htw:text-muted" };
var _hoisted_4 = {
	key: 0,
	class: "htw:flex htw:flex-col htw:gap-2 htw:m-0 htw:text-text"
};
var _hoisted_5 = { class: "htw:grid htw:grid-cols-2 htw:gap-3" };
var _hoisted_6 = { class: "htw:min-w-0 htw:m-0 htw:[overflow-wrap:anywhere]" };
var _hoisted_7 = { class: "htw:font-mono" };
var _hoisted_8 = { class: "htw:min-w-0 htw:m-0 htw:[overflow-wrap:anywhere] htw:text-right" };
var _hoisted_9 = { class: "htw:grid htw:grid-cols-2 htw:gap-3" };
var _hoisted_10 = { class: "htw:min-w-0 htw:m-0 htw:[overflow-wrap:anywhere]" };
var _hoisted_11 = { class: "htw:font-mono" };
var _hoisted_12 = { class: "htw:min-w-0 htw:m-0 htw:[overflow-wrap:anywhere] htw:text-right" };
var _hoisted_13 = { "aria-label": "Matrix axes" };
var _hoisted_14 = { "aria-label": "Matrix base props" };
var _hoisted_15 = { class: "htw:flex htw:items-baseline htw:justify-between" };
var _hoisted_16 = { class: "htw:text-muted htw:text-[10px]" };
var _hoisted_17 = {
	key: 0,
	class: "htw:block htw:mt-2 htw:text-accent-link htw:text-[11px]",
	"aria-live": "polite"
};
var MatrixInspector_default = /* @__PURE__ */ defineComponent({
	__name: "MatrixInspector",
	emits: ["error"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const matrix = useMatrixStore();
		const context = useHistoireContext();
		const { session, story, variant } = useSelection();
		const copying = ref(false);
		const copied = ref(false);
		/** Connect toolbar label to the inline preset select. */
		const presetId = `histoire-matrix-preset-${useId()}`;
		const fields = computed(() => matrix.props.value.filter((prop) => prop.name !== matrix.rows.value && prop.name !== matrix.cols.value));
		const dimensions = computed(() => [{
			id: "rows",
			axis: matrix.rowAxis.value
		}, {
			id: "cols",
			axis: matrix.colAxis.value
		}].filter((dimension) => dimension.axis));
		let active = true;
		useHistoireResource(() => {
			active = false;
		});
		watch(() => matrix.selectedCell.value, () => copied.value = false);
		/** Changing base preset reuses exact canonical selection and its source generator. */
		function preset(id) {
			if (!story.value) return;
			session.selection.select({
				storyId: story.value.id,
				variantId: id
			}).catch((error) => active && emit("error", error));
		}
		/** Reset base editing without touching canonical controls or selected variant. */
		function reset() {
			matrix.resetBase(Object.fromEntries(fields.value.map((prop) => [prop.name, prop.value])));
		}
		/** Framework-generated cell source is copied only while original cell still owns it. */
		async function copyVariant() {
			const cell = matrix.selectedCell.value;
			if (!cell || copying.value) return;
			copying.value = true;
			try {
				const source = await matrix.sourceForSelected();
				if (!active || matrix.selectedCell.value?.props !== cell.props) return;
				const clipboard = context.root.value?.ownerDocument.defaultView?.navigator.clipboard;
				if (!clipboard) throw new Error("Clipboard unavailable");
				const tag = story.value?.supportPluginId?.includes("svelte") ? "Hst.Variant" : "Variant";
				await clipboard.writeText(matrixVariantSnippet(`${formatMatrixValue(cell.row)} · ${formatMatrixValue(cell.col)}`, source, tag));
				if (active && matrix.selectedCell.value?.props === cell.props) copied.value = true;
			} catch (error) {
				if (active && matrix.selectedCell.value?.props === cell.props) emit("error", error);
			} finally {
				if (active) copying.value = false;
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [
				createBaseVNode("div", _hoisted_2, [
					createBaseVNode("label", {
						for: presetId,
						class: "htw:inline-flex htw:items-center htw:gap-2 htw:flex-none htw:text-muted htw:text-[12px] htw:whitespace-nowrap"
					}, [createVNode(unref(BuiltinIcon), {
						icon: "bookmark",
						size: 16
					}), _cache[0] || (_cache[0] = createBaseVNode("span", null, "Base preset", -1))]),
					createVNode(unref(HstSelect), {
						id: presetId,
						class: "htw:flex-1 htw:min-w-0",
						title: "Base preset",
						layout: "inline",
						"model-value": unref(variant)?.id ?? unref(story)?.variants[0]?.id,
						options: (unref(story)?.variants ?? []).map((item) => ({
							value: item.id,
							label: item.title
						})),
						"onUpdate:modelValue": preset
					}, null, 8, ["model-value", "options"]),
					createVNode(unref(HstButton), {
						class: "htw:text-muted",
						"icon-only": "",
						color: "flat",
						type: "button",
						"aria-label": "Reset matrix base props",
						title: "Reset matrix base props",
						onClick: reset
					}, {
						default: withCtx(() => [createVNode(unref(BuiltinIcon), {
							icon: "reset",
							size: 16
						})]),
						_: 1
					})
				]),
				createBaseVNode("div", _hoisted_3, [
					_cache[1] || (_cache[1] = createBaseVNode("span", null, "Selected cell", -1)),
					unref(matrix).selectedCell.value ? (openBlock(), createElementBlock("dl", _hoisted_4, [createBaseVNode("div", _hoisted_5, [createBaseVNode("dt", _hoisted_6, [createBaseVNode("code", _hoisted_7, toDisplayString(unref(matrix).rowAxis.value.name), 1)]), createBaseVNode("dd", _hoisted_8, toDisplayString(unref(formatMatrixValue)(unref(matrix).selectedCell.value.row)), 1)]), createBaseVNode("div", _hoisted_9, [createBaseVNode("dt", _hoisted_10, [createBaseVNode("code", _hoisted_11, toDisplayString(unref(matrix).colAxis.value.name), 1)]), createBaseVNode("dd", _hoisted_12, toDisplayString(unref(formatMatrixValue)(unref(matrix).selectedCell.value.col)), 1)])])) : (openBlock(), createBlock(WorkbenchEmptyState_default, {
						key: 1,
						flush: "",
						class: "htw:my-2 htw:mx-0",
						icon: "grid",
						title: "No cell selected"
					})),
					createVNode(unref(HstButton), {
						class: "htw:w-full htw:whitespace-nowrap",
						color: "flat",
						type: "button",
						disabled: !unref(matrix).canCopy.value || copying.value,
						onClick: copyVariant
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(copied.value ? "Copied" : copying.value ? "Copying…" : "Save as variant"), 1)]),
						_: 1
					}, 8, ["disabled"])
				]),
				createBaseVNode("section", _hoisted_13, [
					_cache[2] || (_cache[2] = createBaseVNode("h3", { class: "htw:mt-[22px] htw:mb-[14px] htw:mx-0 htw:text-muted htw:text-[10px] htw:font-extrabold htw:uppercase" }, " Axes ", -1)),
					(openBlock(true), createElementBlock(Fragment, null, renderList(dimensions.value, (dimension) => {
						return openBlock(), createBlock(MatrixAxisEntry_default, {
							key: dimension.id,
							name: dimension.axis.name,
							dimension: dimension.id
						}, null, 8, ["name", "dimension"]);
					}), 128)),
					createVNode(MatrixCustomAxes_default)
				]),
				createBaseVNode("section", _hoisted_14, [createBaseVNode("div", _hoisted_15, [_cache[3] || (_cache[3] = createBaseVNode("h3", { class: "htw:mt-[22px] htw:mb-[14px] htw:mx-0 htw:text-muted htw:text-[10px] htw:font-extrabold htw:uppercase" }, " Base props ", -1)), createBaseVNode("span", _hoisted_16, "all " + toDisplayString(unref(matrix).cells.value.length) + " cells", 1)]), (openBlock(true), createElementBlock(Fragment, null, renderList(fields.value, (prop) => {
					return openBlock(), createBlock(MatrixBaseProp_default, {
						key: prop.name,
						prop,
						value: Object.hasOwn(unref(matrix).base.value, prop.name) ? unref(matrix).base.value[prop.name] : prop.value,
						values: unref(matrix).axes.value.find((axis) => axis.name === prop.name)?.values,
						edited: Object.hasOwn(unref(matrix).base.value, prop.name) && !Object.is(unref(matrix).base.value[prop.name], prop.value),
						onUpdate: ($event) => unref(matrix).setBase(prop.name, $event)
					}, null, 8, [
						"prop",
						"value",
						"values",
						"edited",
						"onUpdate"
					]);
				}), 128))]),
				copied.value ? (openBlock(), createElementBlock("output", _hoisted_17, "Variant snippet copied")) : createCommentVNode("", true)
			]);
		};
	}
});
//#endregion
export { MatrixInspector_default as default };
