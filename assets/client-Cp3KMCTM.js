const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/HstJsonEditor-BOlekyn--iPNM16dX.js","assets/vendor-Dus3wX5f.js","assets/rolldown-runtime-D7D4PA-g.js"])))=>i.map(i=>d[i]);
import { $ as vModelCheckbox, $t as ref$1, At as onBeforeUpdate, Ct as h$1, Fr as useThrottleFn, Ht as useAttrs$1, It as provide$1, Mt as onMounted$1, Ot as nextTick$1, Pt as onUpdated, Q as render, Qt as reactive$1, Rt as renderSlot$1, St as getCurrentInstance, Tt as isVNode, Xt as isReadonly, Y as projectVariantState, Z as createApp$1, Zt as isRef, cn as O, ct as Fragment$1, dn as k, dt as cloneVNode, en as toRaw$1, et as vModelDynamic, ft as computed$2, ht as createCommentVNode$1, kt as onBeforeUnmount$1, ln as R$1, lt as Suspense, nt as vModelSelect, on as F, qt as watch$2, rr as createLoadingDelay, rt as vModelText$1, ru as registerFrameworkInspection, sn as M, st as Comment, tn as unref$1, tt as vModelRadio, un as U$1, ut as Text, wt as inject$1, xt as defineComponent$1 } from "./vendor-Dus3wX5f.js";import { withCtx, createTextVNode, onScopeDispose, defineComponent, provide, watch, renderSlot, withModifiers, Fragment, withDirectives, resolveDynamicComponent, openBlock, guardReactiveProps, withKeys, ref, renderList, h, normalizeStyle, isRef as isRef$2, onBeforeUnmount, useId, computed, inject, mergeProps, createApp, toValue, normalizeProps, createElementBlock, useAttrs, normalizeClass, createCommentVNode, unref, vModelText, onUnmounted, toRaw, createBlock, shallowRef, toDisplayString, nextTick, createElementVNode as createBaseVNode, onMounted, createVNode, createSlots, reactive } from "./b-vue--8DWN1iH.js";import { getControlsHost, withStoryExecution, useHistoireGlobals, indent, applyState, omitInheritStoryProps, registerStoryExecutionTargetResolver, getHistoireFiniteMatrixValues, voidElements, registerHistoireGlobalsAdapter, onHistoireDarkChange, serializeJs, createAutoBuildingObject, getHistoireMatrixValues } from "./dist-AS4Ta3cT.js";import { Dropdown as kt$1 } from "./b-floating-vue-BwKpgYQs.js";
import { t as __vitePreload } from "./preload-helper-B30mSam1.js";
//#region node_modules/@histoire/plugin-vue/dist/bundled/client/chunks/setup-hooks-DOh9RsmR.js
var r = /* @__PURE__ */ new WeakMap();
function i(e) {
	return r.get(e);
}
function a(e) {
	let t = {
		beforeMount: [],
		mounted: [],
		ready: []
	}, n = [], i = !1, a = !1, o, s = {
		api: {
			onBeforeMount: (e) => t.beforeMount.push(e),
			onMounted: (e) => t.mounted.push(e),
			onReady: (e) => t.ready.push(e),
			onCleanup: (e) => {
				a ? e() : n.push(e);
			},
			setRunWithContext: (e) => {
				let t = o;
				o = t ? (n) => t(() => e(n)) : e;
			}
		},
		get retired() {
			return i;
		},
		async run(e) {
			for (let n of t[e]) {
				if (i) return;
				await n();
			}
		},
		cleanup() {
			i = !0;
			let e;
			for (; n.length;) try {
				n.pop()();
			} catch (t) {
				e ??= t;
			}
			if (e) throw e;
		},
		close() {
			a = !0, s.cleanup();
		},
		runWithContext: (e) => o ? o(e) : e()
	};
	return r.set(e, s), s;
}
async function o(r, i, a) {
	async function o(t) {
		typeof t != "function" || i.retired || await i.runWithContext(() => withStoryExecution(() => t(r), r.app.__HST_STORY_MOUNT_TARGET__));
	}
	await o(void 0), await o(void 0), a && !i.retired && await a(), await o(r.variant?.setupApp);
}
//#endregion
//#region node_modules/@histoire/controls/dist/index.es.js
var Y$1 = /* @__PURE__ */ defineComponent({
	name: "HstButton",
	__name: "HstButton",
	props: {
		color: {},
		tone: {},
		as: {},
		iconOnly: { type: Boolean }
	},
	setup(e, { expose: t }) {
		let n = F(), r = ref();
		function a() {
			r.value?.focus();
		}
		return t({
			focus: a,
			element: r
		}), (t, i) => (openBlock(), createBlock(resolveDynamicComponent(e.as ?? "button"), {
			ref_key: "button",
			ref: r,
			type: e.as === "a" ? void 0 : "button",
			class: normalizeClass(["histoire-button", { "histoire-icon-button": e.iconOnly }]),
			"data-color": e.color ?? "default",
			"data-tone": e.tone,
			"data-histoire-control-appearance": unref(n) ? "dark" : "light"
		}, {
			default: withCtx(() => [renderSlot(t.$slots, "default")]),
			_: 3
		}, 8, [
			"type",
			"class",
			"data-color",
			"data-tone",
			"data-histoire-control-appearance"
		]));
	}
});
function X$1(e) {
	return Array.isArray(e) ? e.map((e) => typeof e == "object" && e ? e : {
		value: e,
		label: String(e)
	}) : Object.entries(e).map(([e, t]) => ({
		value: e,
		label: String(t)
	}));
}
var ie = ["data-block"];
var ae = /* @__PURE__ */ defineComponent({
	name: "HstButtonGroup",
	inheritAttrs: !1,
	__name: "HstButtonGroup",
	props: {
		title: {},
		modelValue: {},
		options: {},
		disabled: { type: Boolean },
		block: { type: Boolean },
		classes: {},
		layout: {}
	},
	emits: ["update:modelValue"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = computed(() => X$1(r.options)), a = ref();
		function u() {
			r.disabled || (a.value?.querySelector("button[aria-pressed=\"true\"]:not(:disabled)") ?? a.value?.querySelector("button:not(:disabled)"))?.focus();
		}
		t({ focus: u });
		let h = n;
		return (t, n) => (openBlock(), createBlock(U$1, mergeProps({ role: "group" }, t.$attrs, {
			"aria-label": t.$attrs["aria-label"] ?? e.title,
			title: e.title,
			layout: e.layout,
			block: e.block,
			class: "histoire-button-group"
		}), createSlots({
			default: withCtx(() => [createBaseVNode("div", {
				ref_key: "choices",
				ref: a,
				class: normalizeClass(["histoire-button-group-options", e.classes?.options]),
				"data-block": e.block || void 0
			}, [(openBlock(!0), createElementBlock(Fragment, null, renderList(i.value, (t, n) => (openBlock(), createBlock(Y$1, {
				key: n,
				class: normalizeClass(e.classes?.option),
				color: "flat",
				disabled: e.disabled || t.disabled,
				"aria-label": t.label,
				title: t.label,
				"aria-pressed": Object.is(t.value, e.modelValue),
				onClick: (n) => !e.disabled && !t.disabled && h("update:modelValue", t.value)
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(t.label), 1)]),
				_: 2
			}, 1032, [
				"class",
				"disabled",
				"aria-label",
				"title",
				"aria-pressed",
				"onClick"
			]))), 128))], 10, ie)]),
			_: 2
		}, [t.$slots["label-actions"] ? {
			name: "label-actions",
			fn: withCtx(() => [renderSlot(t.$slots, "label-actions")]),
			key: "0"
		} : void 0, t.$slots.actions ? {
			name: "actions",
			fn: withCtx(() => [renderSlot(t.$slots, "actions")]),
			key: "1"
		} : void 0]), 1040, [
			"aria-label",
			"title",
			"layout",
			"block"
		]));
	}
});
var oe = ["data-checked"];
var se = /* @__PURE__ */ defineComponent({
	name: "HstSimpleCheckbox",
	__name: "HstSimpleCheckbox",
	props: { modelValue: { type: Boolean } },
	setup(e) {
		return (t, n) => (openBlock(), createElementBlock("span", {
			class: "histoire-simple-checkbox",
			"data-checked": !!e.modelValue,
			"aria-hidden": "true"
		}, [e.modelValue ? (openBlock(), createBlock(k, {
			key: 0,
			icon: "carbon:checkmark",
			width: 12,
			height: 12
		})) : createCommentVNode("", !0)], 8, oe));
	}
});
var ce = /* @__PURE__ */ defineComponent({
	name: "HstCheckbox",
	__name: "HstCheckbox",
	props: {
		modelValue: { type: [
			Boolean,
			String,
			null
		] },
		title: {},
		disabled: { type: Boolean },
		layout: {}
	},
	emits: ["update:modelValue"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = `histoire-checkbox-${useId()}`, s = ref();
		function u() {
			r.disabled || s.value?.$el.focus();
		}
		t({ focus: u });
		let d = computed(() => typeof r.modelValue == "string" ? r.modelValue !== "false" : !!r.modelValue);
		function m() {
			r.disabled || i("update:modelValue", typeof r.modelValue == "string" ? d.value ? "false" : "true" : !d.value);
		}
		return (t, n) => (openBlock(), createBlock(U$1, {
			ref_key: "row",
			ref: s,
			title: e.title,
			layout: e.layout ?? "horizontal",
			role: "checkbox",
			"aria-labelledby": t.$slots.default ? a : void 0,
			"aria-label": t.$attrs["aria-label"] ?? e.title,
			"aria-checked": d.value,
			"aria-disabled": e.disabled || void 0,
			tabindex: e.disabled ? -1 : 0,
			class: "histoire-checkbox",
			onClick: m,
			onKeydown: [withKeys(withModifiers(m, ["prevent"]), ["enter"]), withKeys(withModifiers(m, ["prevent"]), ["space"])]
		}, createSlots({
			default: withCtx(() => [createVNode(se, { "model-value": d.value }, null, 8, ["model-value"])]),
			_: 2
		}, [t.$slots.default ? {
			name: "title",
			fn: withCtx(() => [createBaseVNode("span", { id: a }, [renderSlot(t.$slots, "default")])]),
			key: "0"
		} : void 0, t.$slots.actions ? {
			name: "actions",
			fn: withCtx(() => [renderSlot(t.$slots, "actions")]),
			key: "1"
		} : void 0]), 1032, [
			"title",
			"layout",
			"aria-labelledby",
			"aria-label",
			"aria-checked",
			"aria-disabled",
			"tabindex",
			"onKeydown"
		]));
	}
});
var le = [
	"name",
	"value",
	"checked",
	"disabled",
	"onChange"
];
var ue = /* @__PURE__ */ defineComponent({
	name: "HstCheckboxList",
	inheritAttrs: !1,
	__name: "HstCheckboxList",
	props: {
		title: {},
		modelValue: {},
		options: {},
		disabled: { type: Boolean },
		layout: {}
	},
	emits: ["update:modelValue"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = ref();
		function a() {
			r.disabled || (i.value?.querySelector("input:checked:not(:disabled)") ?? i.value?.querySelector("input:not(:disabled)"))?.focus();
		}
		t({ focus: a });
		let u = n, g = computed(() => X$1(r.options)), _ = useId();
		function v(e) {
			r.disabled || u("update:modelValue", r.modelValue.includes(e) ? r.modelValue.filter((t) => t !== e) : [...r.modelValue, e]);
		}
		return (t, n) => (openBlock(), createBlock(U$1, mergeProps(t.$attrs, {
			role: "group",
			"aria-label": t.$attrs["aria-label"] ?? e.title,
			title: e.title,
			layout: e.layout,
			class: "histoire-checkbox-list"
		}), createSlots({
			default: withCtx(() => [createBaseVNode("div", {
				ref_key: "choices",
				ref: i,
				class: "histoire-choice-list"
			}, [(openBlock(!0), createElementBlock(Fragment, null, renderList(g.value, (t, n) => (openBlock(), createElementBlock("label", { key: n }, [
				createBaseVNode("input", {
					name: unref(_),
					type: "checkbox",
					value: t.value,
					checked: e.modelValue.includes(t.value),
					disabled: e.disabled || t.disabled,
					onChange: (e) => !t.disabled && v(t.value)
				}, null, 40, le),
				createVNode(se, { "model-value": e.modelValue.includes(t.value) }, null, 8, ["model-value"]),
				createTextVNode(toDisplayString(t.label), 1)
			]))), 128))], 512)]),
			_: 2
		}, [t.$slots.actions ? {
			name: "actions",
			fn: withCtx(() => [renderSlot(t.$slots, "actions")]),
			key: "0"
		} : void 0]), 1040, [
			"aria-label",
			"title",
			"layout"
		]));
	}
});
var de = 0;
function fe(e) {
	e.config.idPrefix = `histoire-controls-${globalThis.performance.timeOrigin}-${++de}`;
}
function Z$1(e, t) {
	let n = useAttrs(), r = `histoire-control-${useId()}`;
	function i() {
		return String(n.id ?? r);
	}
	function a() {
		let { class: e, style: r, "data-histoire-control-type": a, ...o } = n;
		return {
			...o,
			id: i(),
			"aria-label": typeof n["aria-label"] == "string" ? n["aria-label"] : t()
		};
	}
	function o() {
		e.value?.disabled || e.value?.focus();
	}
	function s() {
		e.value && !e.value.disabled && "select" in e.value && e.value.select();
	}
	return {
		attrs: n,
		id: i,
		fieldAttrs: a,
		focus: o,
		select: s
	};
}
var me = { class: "histoire-color-fields" };
var he = ["value"];
var ge = [
	"value",
	"disabled",
	"aria-label"
];
var _e = /* @__PURE__ */ defineComponent({
	name: "HstColorSelect",
	inheritAttrs: !1,
	__name: "HstColorSelect",
	props: {
		layout: {},
		title: {},
		modelValue: {}
	},
	emits: ["update:modelValue"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = ref(), { attrs: s, id: c, fieldAttrs: u, focus: d, select: m } = Z$1(a, () => r.title);
		t({
			focus: d,
			select: m,
			element: a
		});
		let h = useThrottleFn((e) => {
			!a.value?.disabled && !a.value?.readOnly && i("update:modelValue", e);
		}, 15, !0, !0);
		return (t, n) => (openBlock(), createBlock(U$1, {
			title: e.title,
			layout: e.layout,
			"control-id": unref(c)(),
			class: normalizeClass(["histoire-color-select", unref(s).class]),
			style: normalizeStyle(unref(s).style),
			"data-histoire-control-type": unref(s)["data-histoire-control-type"]
		}, createSlots({
			default: withCtx(() => [createBaseVNode("div", me, [createBaseVNode("input", mergeProps({
				ref_key: "input",
				ref: a
			}, unref(u)(), {
				type: "text",
				value: e.modelValue,
				class: "histoire-control-field",
				onInput: n[0] ||= (e) => i("update:modelValue", e.target.value)
			}), null, 16, he), createBaseVNode("input", {
				type: "color",
				value: e.modelValue ?? void 0,
				disabled: !!(unref(s).disabled || unref(s).readonly),
				"aria-label": `${e.title ?? "Color"} picker`,
				onInput: n[1] ||= (e) => unref(h)(e.target.value)
			}, null, 40, ge)])]),
			_: 2
		}, [t.$slots.actions ? {
			name: "actions",
			fn: withCtx(() => [renderSlot(t.$slots, "actions")]),
			key: "0"
		} : void 0]), 1032, [
			"title",
			"layout",
			"control-id",
			"class",
			"style",
			"data-histoire-control-type"
		]));
	}
});
var ve = /* @__PURE__ */ defineComponent({
	name: "HstCopyIcon",
	props: {
		content: { type: [String, Function] },
		label: {}
	},
	setup(e, { expose: t }) {
		let i = e, a = ref(!1), o = ref(), s = !0, c;
		onBeforeUnmount(() => {
			s = !1, clearTimeout(c), c = void 0;
		});
		function u() {
			o.value?.focus();
		}
		t({ focus: u });
		async function d(e) {
			if (typeof navigator < "u" && "clipboard" in navigator) {
				try {
					await navigator.clipboard.writeText(e);
				} catch {
					if (!s) return;
					let t = document.createElement("textarea");
					t.value = e, t.style.position = "absolute", t.style.opacity = "0", document.body.appendChild(t);
					try {
						t.select(), document.execCommand("copy");
					} finally {
						t.remove();
					}
				}
				s && (a.value = !0, clearTimeout(c), c = setTimeout(() => {
					c = void 0, s && (a.value = !1);
				}, 1500));
			}
		}
		async function f() {
			let e = typeof i.content == "function" ? await i.content() : i.content;
			s && await d(e);
		}
		return (t, i) => (openBlock(), createBlock(Y$1, {
			ref_key: "button",
			ref: o,
			"icon-only": "",
			color: "flat",
			"aria-label": a.value ? "Copied" : e.label ?? "Copy",
			onClick: f
		}, {
			default: withCtx(() => [a.value ? withDirectives((openBlock(), createBlock(k, {
				key: 0,
				icon: "carbon:copy-file",
				class: "htw:w-4 htw:h-4 htw:opacity-50 htw:hover:opacity-100 htw:cursor-pointer"
			}, null, 512)), [[unref(R$1), {
				content: "Copied!",
				triggers: [],
				shown: a.value,
				distance: 12,
				delay: 0
			}]]) : (openBlock(), createBlock(k, {
				key: 1,
				icon: "carbon:copy-file",
				class: "htw:w-4 htw:h-4 htw:opacity-50 htw:hover:opacity-100 htw:cursor-pointer"
			}))]),
			_: 1
		}, 8, ["aria-label"]));
	}
});
function ye(e) {
	return typeof e == "string" ? e : e === void 0 ? "" : JSON.stringify(e) ?? String(e);
}
function be(e, t, n = "") {
	let r = n.trim().toLocaleLowerCase();
	return !r || `${e}\n${ye(t)}`.toLocaleLowerCase().includes(r);
}
function xe(e, t = "", n = {}) {
	for (let [r, i] of Object.entries(e)) {
		let e = t ? r === "DEFAULT" ? t : `${t}-${r}` : r;
		i && typeof i == "object" && !Array.isArray(i) ? xe(i, e, n) : (typeof i == "string" || typeof i == "number") && (n[e] = String(i));
	}
	return n;
}
function Se(e, t, n) {
	return Object.entries(e).map(([e, n]) => ({
		key: e,
		name: t ? t(e, n) : e,
		value: typeof n == "number" ? String(n) : n
	})).filter((e) => be(e.name, e.value, n));
}
var Ce = { class: "htw:min-w-0" };
var we = { class: "htw:flex htw:items-center htw:gap-1" };
var Te = { class: "htw:my-0 htw:truncate htw:shrink" };
var Ee = { class: "htw:flex htw:items-center htw:gap-1" };
var De = { class: "htw:my-0 htw:opacity-50 htw:truncate htw:shrink" };
var Q$1 = /* @__PURE__ */ defineComponent({
	__name: "HstTokenDetails",
	props: {
		name: {},
		value: {},
		kind: { default: "token" },
		maxCharacters: { default: 23 }
	},
	setup(e) {
		let t = e, r = computed(() => ye(t.value));
		return (t, i) => (openBlock(), createElementBlock("div", Ce, [createBaseVNode("div", we, [withDirectives((openBlock(), createElementBlock("pre", Te, [createTextVNode(toDisplayString(e.name), 1)])), [[unref(R$1), e.name.length > e.maxCharacters ? e.name : ""]]), createVNode(ve, {
			content: e.name,
			label: `Copy ${e.kind} name`,
			class: "htw:flex-none"
		}, null, 8, ["content", "label"])]), createBaseVNode("div", Ee, [withDirectives((openBlock(), createElementBlock("pre", De, [createTextVNode(toDisplayString(r.value), 1)])), [[unref(R$1), r.value.length > e.maxCharacters ? r.value : ""]]), createVNode(ve, {
			content: r.value,
			label: `Copy ${e.kind} value`,
			class: "htw:flex-none"
		}, null, 8, ["content", "label"])])]));
	}
});
var Oe = ["data-histoire-control-appearance"];
var ke$1 = /* @__PURE__ */ defineComponent({
	name: "HstColorShades",
	props: {
		shades: {},
		getName: { type: Function },
		search: {}
	},
	setup(e) {
		let t = F(), n = e, r = computed(() => Object.entries(xe(n.shades)).map(([e, t]) => ({
			key: e,
			color: t,
			name: n.getName ? n.getName(e, t) : e
		})).filter((e) => be(e.name, e.color, n.search)));
		return (e, n) => (openBlock(), createElementBlock(Fragment, null, [r.value.length ? createCommentVNode("", !0) : renderSlot(e.$slots, "empty", { key: 0 }), r.value.length ? (openBlock(), createElementBlock("div", {
			key: 1,
			"data-histoire-control-appearance": unref(t) ? "dark" : "light",
			class: "histoire-color-shades htw:grid htw:gap-4 htw:grid-cols-[repeat(auto-fill,minmax(min(200px,100%),1fr))] htw:m-4"
		}, [(openBlock(!0), createElementBlock(Fragment, null, renderList(r.value, (t) => (openBlock(), createElementBlock("div", {
			key: t.key,
			class: "htw:flex htw:flex-col htw:gap-2 htw:min-w-0"
		}, [renderSlot(e.$slots, "default", { color: t.color }, () => [createBaseVNode("div", {
			class: "htw:rounded-full htw:w-16 htw:h-16",
			style: normalizeStyle({ backgroundColor: t.color })
		}, null, 4)]), createVNode(Q$1, {
			name: t.name,
			value: t.color,
			kind: "color"
		}, null, 8, ["name", "value"])]))), 128))], 8, Oe)) : createCommentVNode("", !0)], 64));
	}
});
function Ae$1(e, t) {
	let n = Math.max(1, Math.floor(t)), r = [];
	for (let t = 0; t < e.length; t += n) {
		let i = e.slice(t, t + n);
		r.push({
			key: JSON.stringify([n, i.map((e) => e.key)]),
			tokens: i
		});
	}
	return r;
}
function je$1(e, t, n = 16) {
	let r = Math.max(0, e);
	if (!r) return 1;
	let i = Math.min(r, Math.max(1, t));
	return Math.max(1, Math.floor((r + n) / (i + n)));
}
function Me$1(e, t = 160) {
	let n = Math.max(1, t), r = e.map((e) => Number.isFinite(e) && e > 0 ? e : n), i = Array.from({ length: r.length + 1 }, () => 0);
	i[0] = 0;
	for (let e = 0; e < r.length; e++) i[e + 1] = i[e] + r[e];
	return {
		sizes: r,
		offsets: i,
		totalSize: i[r.length]
	};
}
function Ne$1(e, t, n, r) {
	let { offsets: i, totalSize: a } = e, o = e.sizes.length;
	if (!o) return {
		start: 0,
		end: 0,
		offsetTop: 0,
		offsetBottom: 0,
		totalSize: 0
	};
	let s = Math.max(0, Math.min(t, a)), c = Math.max(s, Math.min(s + Math.max(0, n), a)), l = s >= a ? o - 1 : Pe$1(i, s), u = c <= s ? Math.min(o, l + 1) : Math.max(l + 1, Fe$1(i, c)), d = Math.max(0, Math.floor(r)), f = Math.max(0, l - d), p = Math.min(o, u + d);
	return {
		start: f,
		end: p,
		offsetTop: i[f],
		offsetBottom: a - i[p],
		totalSize: a
	};
}
function Pe$1(e, t) {
	let n = 0, r = e.length - 1;
	for (; n < r;) {
		let i = Math.floor((n + r) / 2);
		e[i + 1] <= t ? n = i + 1 : r = i;
	}
	return Math.min(n, e.length - 2);
}
function Fe$1(e, t) {
	let n = 1, r = e.length - 1;
	for (; n < r;) {
		let i = Math.floor((n + r) / 2);
		e[i] < t ? n = i + 1 : r = i;
	}
	return n;
}
var Ie$1 = "button:not(:disabled),a[href],input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex]:not([tabindex=\"-1\"])";
function Le$1(e) {
	let { container: t, tokens: n, layout: r, colSize: i, estimatedRowSize: a, overscan: o } = e, s = ref(0), l = ref(0), u = ref(640), d = reactive(/* @__PURE__ */ new Map()), f = ref(), p = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Map(), h, g, _ = 0, v = 0, y = !0, x, S = computed(() => r.value === "grid" ? je$1(s.value, i.value) : 1), C = computed(() => Ae$1(n.value, S.value)), E = computed(() => C.value.map((e) => d.get(e.key) ?? 0)), D = computed(() => a.value ?? (r.value === "grid" ? 240 : 144)), O = computed(() => Me$1(E.value, D.value)), k = computed(() => O.value.totalSize), M = computed(() => Ne$1(O.value, l.value, u.value, o.value)), N = computed(() => f.value ? C.value.findIndex((e) => e.tokens.some((e) => e.key === f.value)) : -1), P = computed(() => {
		let e = /* @__PURE__ */ new Set();
		for (let t = M.value.start; t < M.value.end; t++) e.add(t);
		N.value >= 0 && e.add(N.value);
		let t = O.value.offsets, n = [], r = 0;
		for (let i of [...e].sort((e, t) => e - t)) n.push({
			row: C.value[i],
			index: i,
			offsetBefore: n.length ? t[i] - t[r] : 0
		}), r = i + 1;
		return {
			entries: n,
			offsetTop: n.length ? t[n[0].index] : k.value,
			offsetBottom: n.length ? k.value - t[r] : 0
		};
	});
	function F() {
		let e = t.value, n = e?.ownerDocument.defaultView;
		if (!e || !n) return;
		let r = e.getBoundingClientRect(), i = e.clientWidth || r.width || n.innerWidth;
		i > 0 && (s.value = i);
		let a = r.top + n.scrollY, o = a + k.value, c = n.scrollY, d = c + (n.innerHeight || e.ownerDocument.documentElement.clientHeight || 640), f = Math.max(a, c), p = Math.min(o, d);
		l.value = Math.max(0, c - a), u.value = Math.max(0, p - f);
	}
	function I() {
		g && !_ && (_ = g.requestAnimationFrame(() => {
			_ = 0, F();
		}));
	}
	function L(e, t) {
		let n = t.getBoundingClientRect().height || t.offsetHeight;
		n > 0 && Math.abs((d.get(e) ?? 0) - n) > .5 && d.set(e, n);
	}
	function R(e) {
		try {
			h?.observe(e, { box: "border-box" });
		} catch {
			h?.observe(e);
		}
		let t = e.dataset.tokenVirtualRow;
		t && L(t, e);
	}
	function z(e, t) {
		let n = p.get(e);
		n !== t && (n && (h?.unobserve(n), p.delete(e)), t && (p.set(e, t), h ? R(t) : L(e, t)));
	}
	function B(e) {
		let t = m.get(e);
		return t || (t = (t) => {
			let n = t instanceof HTMLElement ? t : null;
			z(e, n), n || m.delete(e);
		}, m.set(e, t)), t;
	}
	function V(e) {
		v && g && g.cancelAnimationFrame(v), v = 0;
		let t = e.target instanceof Element ? e.target.closest("[data-token-virtual-key]") : null;
		f.value = t?.dataset.tokenVirtualKey;
	}
	function H(e) {
		let n = t.value, r = e.relatedTarget;
		if (n && r instanceof Node && n.contains(r)) return;
		let i = n?.ownerDocument.defaultView;
		i ? (v && i.cancelAnimationFrame(v), v = i.requestAnimationFrame(() => {
			v = 0, y && (t.value?.contains(t.value.ownerDocument.activeElement) || (f.value = void 0));
		})) : f.value = void 0;
	}
	return onMounted(() => {
		let e = t.value, n = e?.ownerDocument.defaultView;
		if (e && n) {
			if (g = n, typeof ResizeObserver < "u") {
				h = new ResizeObserver((e) => {
					if (y) {
						for (let n of e) if (n.target === t.value) {
							let e = n.contentRect.width || t.value?.clientWidth || 0;
							e > 0 && (s.value = e);
						} else {
							let e = n.target, t = e.dataset.tokenVirtualRow;
							t && L(t, e);
						}
						F();
					}
				}), h.observe(e);
				for (let e of p.values()) R(e);
			}
			n.addEventListener("scroll", I, { passive: !0 }), n.addEventListener("resize", I, { passive: !0 }), F();
		}
	}), watch(C, async (e) => {
		if (!y) return;
		let n = t.value, r = n?.ownerDocument.activeElement, i = r instanceof Element ? r.closest("[data-token-virtual-key]") : null, a = i?.dataset.tokenVirtualKey;
		if (r && n?.contains(r) && a && e.some((e) => e.tokens.some((e) => e.key === a))) {
			let e = Array.from(i.querySelectorAll(Ie$1));
			x = {
				key: a,
				actionIndex: Math.max(0, e.indexOf(r)),
				previous: r
			};
		}
		let o = new Set(e.map((e) => e.key));
		for (let e of d.keys()) o.has(e) || d.delete(e);
		if (f.value && !e.some((e) => e.tokens.some((e) => e.key === f.value)) && (f.value = void 0), await nextTick(), !y) return;
		for (let [e, t] of p) L(e, t);
		let s = x;
		x = void 0;
		let c = t.value?.ownerDocument, l = c?.activeElement;
		if (s && c && (l === s.previous || l === c.body || l === c.documentElement)) {
			let e = Array.from(t.value?.querySelectorAll("[data-token-virtual-key]") ?? []).find((e) => e.dataset.tokenVirtualKey === s.key), n = e ? Array.from(e.querySelectorAll(Ie$1)) : [], r = n[Math.min(s.actionIndex, n.length - 1)];
			r?.focus({ preventScroll: !0 });
			let i = c.defaultView;
			if (r && i) {
				let e = r.getBoundingClientRect(), t = i.innerHeight || c.documentElement.clientHeight;
				(e.top < 0 || e.bottom > t) && typeof r.scrollIntoView == "function" && r.scrollIntoView({ block: "nearest" });
			}
		}
		F();
	}, { flush: "pre" }), onBeforeUnmount(() => {
		y = !1, h?.disconnect(), h = void 0, g && (g.removeEventListener("scroll", I), g.removeEventListener("resize", I), _ && g.cancelAnimationFrame(_), v && g.cancelAnimationFrame(v)), _ = 0, v = 0, x = void 0, g = void 0, p.clear(), m.clear();
	}), {
		columns: S,
		rows: C,
		rendered: P,
		getRowElementRef: B,
		retainFocusedToken: V,
		releaseFocusedToken: H
	};
}
var Re$1 = ["data-histoire-control-appearance"];
var ze$1 = ["data-token-virtual-row"];
var Be$1 = ["data-token-virtual-key"];
var Ve$1 = /* @__PURE__ */ defineComponent({
	name: "HstTokenVirtualRows",
	props: {
		tokens: {},
		layout: {},
		colSize: { default: 180 },
		estimatedRowSize: { default: void 0 },
		overscan: { default: 3 },
		dark: { type: Boolean }
	},
	setup(e) {
		let t = e, n = ref(), { columns: r, rows: i, rendered: a, getRowElementRef: o, retainFocusedToken: l, releaseFocusedToken: p } = Le$1({
			container: n,
			tokens: computed(() => t.tokens),
			layout: computed(() => t.layout),
			colSize: computed(() => t.colSize),
			estimatedRowSize: computed(() => t.estimatedRowSize),
			overscan: computed(() => t.overscan)
		});
		return (t, c) => (openBlock(), createElementBlock("div", mergeProps({
			ref_key: "container",
			ref: n,
			"data-token-virtual-root": ""
		}, t.$attrs, {
			class: ["histoire-token-virtual", [`histoire-token-virtual-${e.layout}`]],
			"data-histoire-control-appearance": e.dark ? "dark" : "light",
			onFocusin: c[0] ||= (...e) => unref(l) && unref(l)(...e),
			onFocusout: c[1] ||= (...e) => unref(p) && unref(p)(...e)
		}), [
			unref(a).offsetTop > 0 ? (openBlock(), createElementBlock("div", {
				key: 0,
				"aria-hidden": "true",
				"data-token-virtual-spacer": "top",
				class: "histoire-token-virtual-spacer",
				style: normalizeStyle({ height: `${unref(a).offsetTop}px` })
			}, null, 4)) : createCommentVNode("", !0),
			(openBlock(!0), createElementBlock(Fragment, null, renderList(unref(a).entries, (n) => (openBlock(), createElementBlock(Fragment, { key: n.row.key }, [n.offsetBefore > 0 ? (openBlock(), createElementBlock("div", {
				key: 0,
				"aria-hidden": "true",
				"data-token-virtual-spacer": "gap",
				class: "histoire-token-virtual-spacer",
				style: normalizeStyle({ height: `${n.offsetBefore}px` })
			}, null, 4)) : createCommentVNode("", !0), createBaseVNode("div", {
				ref_for: !0,
				ref: unref(o)(n.row.key),
				"data-token-virtual-row": n.row.key,
				class: normalizeClass(["histoire-token-virtual-row", `histoire-token-virtual-row-${e.layout}`]),
				style: normalizeStyle({
					gridTemplateColumns: e.layout === "grid" ? `repeat(${unref(r)}, minmax(0, 1fr))` : void 0,
					paddingBottom: n.index < unref(i).length - 1 ? `${e.layout === "grid" ? 16 : 32}px` : void 0
				})
			}, [(openBlock(!0), createElementBlock(Fragment, null, renderList(n.row.tokens, (e) => (openBlock(), createElementBlock("div", {
				key: e.key,
				"data-token-virtual-key": e.key,
				class: "histoire-token-virtual-cell"
			}, [renderSlot(t.$slots, "default", { token: e })], 8, Be$1))), 128))], 14, ze$1)], 64))), 128)),
			unref(a).offsetBottom > 0 ? (openBlock(), createElementBlock("div", {
				key: 1,
				"aria-hidden": "true",
				"data-token-virtual-spacer": "bottom",
				class: "histoire-token-virtual-spacer",
				style: normalizeStyle({ height: `${unref(a).offsetBottom}px` })
			}, null, 4)) : createCommentVNode("", !0)
		], 16, Re$1));
	}
});
var He$1 = { class: "htw:flex htw:flex-col htw:gap-2 htw:min-w-0" };
var Ue$1 = ["data-histoire-control-appearance"];
var We$1 = /* @__PURE__ */ defineComponent({
	name: "HstTokenGrid",
	props: {
		tokens: {},
		colSize: { default: 180 },
		getName: {},
		search: {},
		virtualize: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		let t = F(), n = e, r = computed(() => Se(n.tokens, n.getName, n.search)), a = computed(() => `${n.colSize}px`);
		return (n, i) => r.value.length ? e.virtualize ? (openBlock(), createBlock(Ve$1, {
			key: 1,
			tokens: r.value,
			"col-size": e.colSize,
			dark: unref(t),
			layout: "grid",
			class: "histoire-token-grid htw:m-4"
		}, {
			default: withCtx(({ token: t }) => [createBaseVNode("div", He$1, [renderSlot(n.$slots, "default", { token: t }), createVNode(Q$1, {
				name: t.name,
				value: t.value,
				"max-characters": e.colSize / 8
			}, null, 8, [
				"name",
				"value",
				"max-characters"
			])])]),
			_: 3
		}, 8, [
			"tokens",
			"col-size",
			"dark"
		])) : (openBlock(), createElementBlock("div", {
			key: 2,
			"data-histoire-control-appearance": unref(t) ? "dark" : "light",
			class: "histoire-token-grid htw-bind-col-size htw:grid htw:gap-4 htw:m-4",
			style: normalizeStyle({ "--histoire-col-size": a.value })
		}, [(openBlock(!0), createElementBlock(Fragment, null, renderList(r.value, (t) => (openBlock(), createElementBlock("div", {
			key: t.key,
			class: "htw:flex htw:flex-col htw:gap-2 htw:min-w-0"
		}, [renderSlot(n.$slots, "default", { token: t }), createVNode(Q$1, {
			name: t.name,
			value: t.value,
			"max-characters": e.colSize / 8
		}, null, 8, [
			"name",
			"value",
			"max-characters"
		])]))), 128))], 12, Ue$1)) : renderSlot(n.$slots, "empty", { key: 0 });
	}
});
var Ge$1 = { class: "htw:flex htw:flex-col htw:gap-2" };
var Ke$1 = ["data-histoire-control-appearance"];
var qe$1 = /* @__PURE__ */ defineComponent({
	name: "HstTokenList",
	props: {
		tokens: {},
		getName: { type: Function },
		search: {},
		virtualize: { type: Boolean }
	},
	setup(e) {
		let t = F(), n = e, r = computed(() => Se(n.tokens, n.getName, n.search));
		return (n, i) => r.value.length ? e.virtualize ? (openBlock(), createBlock(Ve$1, {
			key: 1,
			tokens: r.value,
			dark: unref(t),
			layout: "list",
			class: "histoire-token-list htw:my-8"
		}, {
			default: withCtx(({ token: e }) => [createBaseVNode("div", Ge$1, [renderSlot(n.$slots, "default", { token: e }), createVNode(Q$1, {
				name: e.name,
				value: e.value,
				class: "htw:mx-4"
			}, null, 8, ["name", "value"])])]),
			_: 3
		}, 8, ["tokens", "dark"])) : (openBlock(!0), createElementBlock(Fragment, { key: 2 }, renderList(r.value, (e) => (openBlock(), createElementBlock("div", {
			key: e.key,
			"data-histoire-control-appearance": unref(t) ? "dark" : "light",
			class: "histoire-token-list htw:flex htw:flex-col htw:gap-2 htw:my-8"
		}, [renderSlot(n.$slots, "default", { token: e }), createVNode(Q$1, {
			name: e.name,
			value: e.value,
			class: "htw:mx-4"
		}, null, 8, ["name", "value"])], 8, Ke$1))), 128)) : renderSlot(n.$slots, "empty", { key: 0 });
	}
});
var Je$1 = Symbol.for("histoire.loading-delay-elapsed");
defineComponent({
	name: "HistoireLoadingDelayBoundary",
	setup(e, { slots: t }) {
		return provide(Je$1, !0), () => t.default?.();
	}
});
function Xe$1(e, t) {
	if (inject(Je$1, !1)) return computed(() => toValue(e));
	let n = ref(!1), r = createLoadingDelay((e) => n.value = e);
	return watch([() => toValue(e), () => toValue(t)], ([e, t], n) => {
		e && n?.[0] && t !== n[1] && r.setPending(!1), r.setPending(e);
	}, {
		immediate: !0,
		flush: "sync"
	}), onScopeDispose(r.dispose), n;
}
var $$1;
function $e$1() {
	return globalThis["__vitest_browser_runner__"].wrapDynamicImport(() => __vitePreload(() => import("./HstJsonEditor-BOlekyn--iPNM16dX.js"), __vite__mapDeps([0,1,2])));
}
function et$1() {
	if (!$$1) {
		let e = $e$1().catch((t) => {
			throw $$1 === e && ($$1 = void 0), t;
		});
		$$1 = e;
	}
	return $$1;
}
var tt$1 = ["aria-busy"];
var nt$1 = {
	key: 0,
	role: "status",
	"aria-busy": "true"
};
var rt$1 = {
	key: 1,
	role: "alert",
	class: "__histoire-json-load-error"
};
var it$1 = /*#__PURE__*/ O(/* @__PURE__ */ defineComponent({
	name: "HstJson",
	inheritAttrs: !1,
	__name: "HstJson",
	props: {
		layout: {},
		disabled: { type: Boolean },
		readonly: { type: Boolean },
		title: {},
		modelValue: {}
	},
	emits: ["update:modelValue"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = ref(null), s = shallowRef(null), c = ref(!0), g = Xe$1(c), v = ref(!1), E = !1, D = !1, k = 0;
		function A() {
			let e = ++k;
			c.value = !0, v.value = !1, et$1().then(({ default: t }) => {
				E && e === k && (s.value = t, c.value = !1);
			}).catch(() => {
				E && e === k && (c.value = !1, v.value = !0);
			});
		}
		function I(e) {
			if (a.value = e, a.value) {
				if (D && E && !r.disabled) {
					let e = a.value;
					nextTick().then(() => {
						E && a.value === e && !r.disabled && e.focus?.();
					});
				}
				D = !1;
			}
		}
		function L() {
			E && !r.disabled && (a.value?.focus ? a.value.focus() : D = !0);
		}
		return t({ focus: L }), onMounted(() => {
			E = !0, A();
		}), watch(() => r.disabled, (e) => {
			e && (D = !1);
		}), onBeforeUnmount(() => {
			E = !1, k++, D = !1, a.value = null;
		}), (t, n) => s.value ? (openBlock(), createBlock(resolveDynamicComponent(s.value), mergeProps({
			key: 0,
			ref: I
		}, {
			...t.$attrs,
			...r
		}, { "onUpdate:modelValue": n[0] ||= (e) => i("update:modelValue", e) }), createSlots({ _: 2 }, [renderList(t.$slots, (e, n) => ({
			name: n,
			fn: withCtx((e) => [renderSlot(t.$slots, n, normalizeProps(guardReactiveProps(e ?? {})), void 0, !0)])
		}))]), 1040)) : (openBlock(), createBlock(U$1, {
			key: 1,
			title: e.title,
			layout: e.layout,
			"aria-disabled": e.disabled || void 0,
			"data-histoire-control-type": t.$attrs["data-histoire-control-type"],
			class: normalizeClass(["histoire-json htw:cursor-text", t.$attrs.class]),
			style: normalizeStyle(t.$attrs.style)
		}, createSlots({
			default: withCtx(() => [createBaseVNode("div", mergeProps({ class: "__histoire-json-code __histoire-json-load-state" }, {
				...t.$attrs,
				class: null,
				style: null
			}, { "aria-busy": c.value || void 0 }), [unref(g) ? (openBlock(), createElementBlock("span", nt$1, "Loading JSON editor…")) : v.value ? (openBlock(), createElementBlock("div", rt$1, [n[2] ||= createBaseVNode("span", null, "JSON editor failed to load.", -1), createVNode(Y$1, {
				color: "flat",
				"aria-label": "Retry",
				onClick: A
			}, {
				default: withCtx(() => [...n[1] ||= [createTextVNode(" Retry ", -1)]]),
				_: 1
			})])) : createCommentVNode("", !0)], 16, tt$1)]),
			_: 2
		}, [t.$slots["label-actions"] ? {
			name: "label-actions",
			fn: withCtx(() => [renderSlot(t.$slots, "label-actions", {}, void 0, !0)]),
			key: "0"
		} : void 0, t.$slots.actions ? {
			name: "actions",
			fn: withCtx(() => [renderSlot(t.$slots, "actions", {}, void 0, !0)]),
			key: "1"
		} : void 0]), 1032, [
			"title",
			"layout",
			"aria-disabled",
			"data-histoire-control-type",
			"class",
			"style"
		]));
	}
}), [["__scopeId", "data-v-22222a2e"]]);
var at$1 = /* @__PURE__ */ defineComponent({
	name: "HstNumber",
	inheritAttrs: !1,
	props: {
		title: {},
		layout: {},
		modelValue: {}
	},
	emits: { "update:modelValue": (e) => !0 },
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = computed({
			get: () => r.modelValue,
			set: (e) => {
				i("update:modelValue", e);
			}
		}), s = ref(), { attrs: u, id: d, fieldAttrs: m, focus: h, select: g } = Z$1(s, () => r.title);
		t({
			focus: h,
			select: g,
			element: s
		});
		function _(e) {
			e.target !== s.value && (h(), g());
		}
		let v = ref(!1), b, S;
		function w(e) {
			s.value?.disabled || s.value?.readOnly || e.target === s.value || (v.value = !0, b = e.clientX, S = a.value ?? 0, window.addEventListener("mousemove", T), window.addEventListener("mouseup", E));
		}
		function T(e) {
			if (s.value?.disabled || s.value?.readOnly) return E();
			let t = Number.parseFloat(s.value.step);
			Number.isNaN(t) && (t = 1), a.value = S + Math.round((e.clientX - b) / 10 / t) * t;
		}
		function E() {
			v.value = !1, window.removeEventListener("mousemove", T), window.removeEventListener("mouseup", E);
		}
		return onUnmounted(() => {
			E();
		}), (t, n) => (openBlock(), createBlock(U$1, {
			class: normalizeClass(["histoire-number htw:cursor-ew-resize", [t.$attrs.class, { "htw:select-none": v.value }]]),
			title: e.title,
			layout: e.layout,
			"control-id": unref(d)(),
			"data-histoire-control-type": unref(u)["data-histoire-control-type"],
			style: normalizeStyle(t.$attrs.style),
			onClick: _,
			onMousedown: w
		}, createSlots({
			default: withCtx(() => [withDirectives(createBaseVNode("input", mergeProps({
				ref_key: "input",
				ref: s
			}, unref(m)(), {
				"onUpdate:modelValue": n[0] ||= (e) => a.value = e,
				type: "number",
				class: [{ "htw:select-none": v.value }, "histoire-control-field"]
			}), null, 16), [[
				vModelText,
				a.value,
				void 0,
				{ number: !0 }
			]])]),
			_: 2
		}, [t.$slots["label-actions"] ? {
			name: "label-actions",
			fn: withCtx(() => [renderSlot(t.$slots, "label-actions")]),
			key: "0"
		} : void 0, t.$slots.actions ? {
			name: "actions",
			fn: withCtx(() => [renderSlot(t.$slots, "actions")]),
			key: "1"
		} : void 0]), 1032, [
			"title",
			"layout",
			"control-id",
			"data-histoire-control-type",
			"class",
			"style"
		]));
	}
});
var ot$1 = [
	"name",
	"value",
	"checked",
	"disabled",
	"onChange"
];
var st$1 = /* @__PURE__ */ defineComponent({
	name: "HstRadio",
	inheritAttrs: !1,
	__name: "HstRadio",
	props: {
		title: {},
		modelValue: {},
		options: {},
		disabled: { type: Boolean },
		layout: {}
	},
	emits: ["update:modelValue"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = ref();
		function a() {
			r.disabled || (i.value?.querySelector("input:checked:not(:disabled)") ?? i.value?.querySelector("input:not(:disabled)"))?.focus();
		}
		t({ focus: a });
		let u = n, h = computed(() => X$1(r.options)), g = useId();
		function _(e) {
			r.disabled || u("update:modelValue", e);
		}
		return (t, n) => (openBlock(), createBlock(U$1, mergeProps(t.$attrs, {
			role: "radiogroup",
			"aria-label": t.$attrs["aria-label"] ?? e.title,
			title: e.title,
			layout: e.layout,
			class: "histoire-radio"
		}), createSlots({
			default: withCtx(() => [createBaseVNode("div", {
				ref_key: "choices",
				ref: i,
				class: "histoire-choice-list"
			}, [(openBlock(!0), createElementBlock(Fragment, null, renderList(h.value, (t, n) => (openBlock(), createElementBlock("label", { key: n }, [createBaseVNode("input", {
				name: unref(g),
				type: "radio",
				value: t.value,
				checked: e.modelValue === t.value,
				disabled: e.disabled || t.disabled,
				onChange: (e) => !t.disabled && _(t.value)
			}, null, 40, ot$1), createTextVNode(toDisplayString(t.label), 1)]))), 128))], 512)]),
			_: 2
		}, [t.$slots.actions ? {
			name: "actions",
			fn: withCtx(() => [renderSlot(t.$slots, "actions")]),
			key: "0"
		} : void 0]), 1040, [
			"aria-label",
			"title",
			"layout"
		]));
	}
});
function ct$1(e, t) {
	let n = Array.from(e?.querySelectorAll("[role=\"option\"]:not(:disabled):not([aria-disabled=\"true\"])") ?? []);
	if (!n.length) return;
	let r = n.indexOf(e.ownerDocument.activeElement), i;
	if (t.key === "ArrowDown") i = (r + 1) % n.length;
	else if (t.key === "ArrowUp") i = (r - 1 + n.length) % n.length;
	else if (t.key === "Home") i = 0;
	else if (t.key === "End") i = n.length - 1;
	else return;
	t.preventDefault();
	let a = n[i];
	a?.focus(), a?.scrollIntoView?.({
		block: "nearest",
		inline: "nearest"
	});
}
function lt$1(e) {
	let t = Array.from(e?.querySelectorAll("[role=\"option\"]:not(:disabled):not([aria-disabled=\"true\"])") ?? []), n = t.find((e) => e.getAttribute("aria-selected") === "true") ?? t[0];
	n?.focus(), n?.scrollIntoView?.({
		block: "nearest",
		inline: "nearest"
	});
}
function ut$1(e) {
	if (!e) return;
	let t = e.ownerDocument.activeElement;
	(!e.contains(t) || t?.matches(":disabled, [aria-disabled=\"true\"]")) && lt$1(e);
}
function dt$1(e, t) {
	if (!e || !t.restoreFocus) return;
	if (!t.focusDirection) {
		e.focus();
		return;
	}
	let n = e, r = e.ownerDocument, i = t.focusDirection === "previous" ? -1 : 1;
	for (;;) {
		let a = Array.from(r.querySelectorAll("button, input, textarea, select, a[href], iframe, [tabindex]")).filter((e) => e.tabIndex >= 0 && !e.matches(":disabled") && !e.closest("[inert]") && e.getClientRects().length), o = a[a.indexOf(n) + i];
		if (o) {
			o.focus();
			return;
		}
		let s, c;
		try {
			let e = r.defaultView;
			if (e?.parent && !Object.getPrototypeOf(e.parent) || (s = e?.frameElement, c = s?.ownerDocument, !s && r.defaultView?.parent !== r.defaultView)) {
				getControlsHost()?.requestFocus?.(t.focusDirection);
				return;
			}
		} catch {
			getControlsHost()?.requestFocus?.(t.focusDirection);
			return;
		}
		if (!s) {
			e.focus();
			return;
		}
		n = s, r = c;
	}
}
var ft$1 = [
	"aria-expanded",
	"aria-label",
	"disabled"
];
var pt$1 = { class: "histoire-select-value" };
var mt$1 = ["aria-label", "data-histoire-control-appearance"];
var ht$1 = /* @__PURE__ */ defineComponent({
	name: "CustomSelect",
	inheritAttrs: !1,
	__name: "CustomSelect",
	props: {
		modelValue: {},
		title: {},
		options: {},
		disabled: { type: Boolean },
		placeholder: {}
	},
	emits: ["update:modelValue"],
	setup(t, { expose: n, emit: a }) {
		let o = t, u = a, p = computed(() => X$1(o.options)), g = computed(() => p.value.find((e) => Object.is(toRaw(e.value), toRaw(o.modelValue)))?.label), _ = getControlsHost(), v = M(), x = F(), S = ref(), C = ref(), T = ref(!1), E, D = /* @__PURE__ */ new Map(), k$1 = /* @__PURE__ */ new Map();
		function A() {
			k$1.clear();
			let e = p.value.map((e) => {
				let t = toRaw(e.value);
				D.has(t) || D.set(t, String(D.size));
				let n = D.get(t);
				return k$1.set(n, e), {
					id: n,
					label: e.label,
					...e.disabled ? { disabled: !0 } : {}
				};
			}), t = D.get(toRaw(o.modelValue));
			return {
				kind: "select",
				items: e,
				...o.title === void 0 ? {} : { label: o.title },
				...t === void 0 ? {} : { selectedId: t }
			};
		}
		function F$1() {
			o.disabled || S.value?.focus();
		}
		n({ focus: F$1 });
		function R(e = !1) {
			T.value = !1;
			let t = E;
			E = void 0, t?.close(), e && F$1();
		}
		function B() {
			!o.disabled && p.value.length && S.value && (T.value ? R(!0) : (T.value = !0, _ ? E = _.open(S.value, A(), (e) => {
				E = void 0, T.value = !1;
				let t = e.itemId === void 0 ? void 0 : k$1.get(e.itemId);
				t && !t.disabled && !o.disabled && u("update:modelValue", t.value), dt$1(S.value, e);
			}) : V()));
		}
		async function V() {
			await nextTick(), T.value && lt$1(C.value ?? null);
		}
		function H(e) {
			T.value && e.key === "Escape" ? (e.preventDefault(), R(!0)) : T.value && e.key === "Tab" ? R() : (e.key === "ArrowDown" || e.key === "ArrowUp") && (e.preventDefault(), T.value || B());
		}
		function G(e) {
			e.key === "Escape" || e.key === "Tab" ? (e.preventDefault(), e.stopPropagation(), R(), dt$1(S.value, {
				restoreFocus: !0,
				...e.key === "Tab" ? { focusDirection: e.shiftKey ? "previous" : "next" } : {}
			})) : ct$1(C.value ?? null, e);
		}
		function K(e) {
			let t = p.value[e];
			!t || o.disabled || t.disabled || (u("update:modelValue", t.value), R(!0));
		}
		return watch(A, (e) => E?.update(e), { deep: !0 }), watch(() => o.disabled, (e) => {
			e && R();
		}), watch(p, () => {
			if (T.value) {
				if (!p.value.length) return R(!0);
				_ || nextTick().then(() => {
					T.value && ut$1(C.value ?? null);
				});
			}
		}, { deep: !0 }), onBeforeUnmount(() => R()), (e, n) => (openBlock(), createBlock(resolveDynamicComponent(unref(_) ? "span" : unref(kt$1)), mergeProps(unref(_) ? {} : {
			shown: T.value,
			triggers: [],
			autoSize: !0,
			autoBoundaryMaxSize: !0,
			noAutoFocus: !0,
			...unref(v) ? { container: unref(v).overlay.value ?? !1 } : {}
		}, {
			onApplyShow: V,
			onHide: n[0] ||= (e) => R()
		}), {
			popper: withCtx(() => [createBaseVNode("div", {
				ref_key: "list",
				ref: C,
				role: "listbox",
				"aria-label": e.$attrs["aria-label"] ?? t.title ?? "Options",
				class: "histoire-control-menu",
				"data-histoire-control-appearance": unref(x) ? "dark" : "light",
				onKeydown: G
			}, [(openBlock(!0), createElementBlock(Fragment, null, renderList(p.value, (n, r) => (openBlock(), createBlock(Y$1, {
				key: r,
				color: "flat",
				role: "option",
				disabled: n.disabled,
				"aria-selected": Object.is(toRaw(n.value), toRaw(t.modelValue)),
				onClick: (e) => K(r)
			}, {
				default: withCtx(() => [renderSlot(e.$slots, "option", {
					label: n.label,
					value: n.value
				}, () => [createTextVNode(toDisplayString(n.label), 1)])]),
				_: 2
			}, 1032, [
				"disabled",
				"aria-selected",
				"onClick"
			]))), 128))], 40, mt$1)]),
			default: withCtx(() => [createBaseVNode("button", mergeProps({
				ref_key: "anchor",
				ref: S
			}, e.$attrs, {
				type: "button",
				"aria-haspopup": "listbox",
				"aria-expanded": T.value,
				"aria-label": e.$attrs["aria-label"] ?? t.title,
				disabled: t.disabled,
				class: "histoire-select-trigger",
				onClick: B,
				onKeydown: H
			}), [createBaseVNode("span", pt$1, [renderSlot(e.$slots, "default", { label: g.value }, () => [createTextVNode(toDisplayString(g.value ?? t.placeholder), 1)])]), createVNode(k, {
				icon: "carbon:chevron-down",
				width: "16",
				height: "16"
			})], 16, ft$1)]),
			_: 3
		}, 16));
	}
});
var gt$1 = /* @__PURE__ */ defineComponent({
	name: "HstSelect",
	inheritAttrs: !1,
	__name: "HstSelect",
	props: {
		title: {},
		modelValue: {},
		options: {},
		disabled: { type: Boolean },
		placeholder: {},
		layout: {}
	},
	emits: ["update:modelValue"],
	setup(e, { expose: t, emit: n }) {
		let r = n, i = `histoire-select-${useId()}`, a = ref();
		function s() {
			a.value?.focus();
		}
		return t({ focus: s }), (t, n) => (openBlock(), createBlock(U$1, {
			title: e.title,
			layout: e.layout,
			"control-id": String(t.$attrs.id ?? i),
			class: normalizeClass(["histoire-select", t.$attrs.class]),
			style: normalizeStyle(t.$attrs.style),
			"data-histoire-control-type": t.$attrs["data-histoire-control-type"]
		}, createSlots({
			default: withCtx(() => [createVNode(ht$1, mergeProps(Object.fromEntries(Object.entries(t.$attrs).filter(([e]) => ![
				"class",
				"style",
				"data-histoire-control-type"
			].includes(e))), {
				id: String(t.$attrs.id ?? i),
				ref_key: "select",
				ref: a,
				title: e.title,
				disabled: e.disabled,
				placeholder: e.placeholder,
				options: e.options,
				"model-value": e.modelValue,
				"onUpdate:modelValue": n[0] ||= (e) => r("update:modelValue", e)
			}), {
				default: withCtx((n) => [renderSlot(t.$slots, "default", normalizeProps(guardReactiveProps(n)), () => [createTextVNode(toDisplayString(n.label ?? e.placeholder), 1)])]),
				option: withCtx((e) => [renderSlot(t.$slots, "option", normalizeProps(guardReactiveProps(e)), () => [createTextVNode(toDisplayString(e.label), 1)])]),
				_: 3
			}, 16, [
				"id",
				"title",
				"disabled",
				"placeholder",
				"options",
				"model-value"
			])]),
			_: 2
		}, [t.$slots.actions ? {
			name: "actions",
			fn: withCtx(() => [renderSlot(t.$slots, "actions")]),
			key: "0"
		} : void 0]), 1032, [
			"title",
			"layout",
			"control-id",
			"class",
			"style",
			"data-histoire-control-type"
		]));
	}
});
var _t$1 = { class: "htw:relative htw:w-full htw:flex htw:items-center" };
var vt$1 = /* @__PURE__ */ defineComponent({
	name: "HstSlider",
	inheritAttrs: !1,
	props: {
		layout: {},
		title: {},
		modelValue: {},
		min: {},
		max: {}
	},
	emits: { "update:modelValue": (e) => !0 },
	setup(e, { expose: t, emit: r }) {
		let i = e, a = r, s = ref(!1), p = ref(), { attrs: m, id: h, fieldAttrs: g, focus: _ } = Z$1(p, () => i.title);
		t({
			focus: _,
			element: p
		});
		let v = computed({
			get: () => i.modelValue,
			set: (e) => {
				a("update:modelValue", e);
			}
		}), b = computed(() => i.max === i.min ? 0 : ((i.modelValue ?? i.min) - i.min) / (i.max - i.min)), S = computed(() => p.value ? { left: `${8 + (p.value.clientWidth - 16) * b.value}px` } : {});
		return (t, r) => (openBlock(), createBlock(U$1, {
			class: normalizeClass(["histoire-slider", t.$attrs.class]),
			title: e.title,
			"control-id": unref(h)(),
			"data-histoire-control-type": unref(m)["data-histoire-control-type"],
			layout: e.layout,
			style: normalizeStyle(t.$attrs.style)
		}, {
			default: withCtx(() => [createBaseVNode("div", _t$1, [
				r[3] ||= createBaseVNode("div", { class: "htw:absolute htw:inset-0 htw:flex htw:items-center" }, [createBaseVNode("div", { class: "histoire-slider-track" })], -1),
				withDirectives(createBaseVNode("input", mergeProps({
					ref_key: "input",
					ref: p,
					"onUpdate:modelValue": r[0] ||= (e) => v.value = e,
					class: "htw-range-input htw:appearance-none htw:border-0 htw:bg-transparent htw:cursor-pointer htw:relative htw:w-full htw:m-0 htw:text-gray-700",
					type: "range"
				}, {
					...unref(g)(),
					min: e.min,
					max: e.max
				}, {
					onMouseover: r[1] ||= (e) => s.value = !0,
					onMouseleave: r[2] ||= (e) => s.value = !1
				}), null, 16), [[
					vModelText,
					v.value,
					void 0,
					{ number: !0 }
				]]),
				s.value ? withDirectives((openBlock(), createElementBlock("div", {
					key: 0,
					class: "htw:absolute",
					style: normalizeStyle(S.value)
				}, null, 4)), [[unref(R$1), {
					content: String(e.modelValue ?? ""),
					shown: !0,
					distance: 16,
					delay: 0
				}]]) : createCommentVNode("", !0)
			])]),
			_: 1
		}, 8, [
			"title",
			"control-id",
			"data-histoire-control-type",
			"layout",
			"class",
			"style"
		]));
	}
});
var yt$1 = ["checked", "disabled"];
var bt$1 = /* @__PURE__ */ defineComponent({
	name: "HstSwitch",
	inheritAttrs: !1,
	__name: "HstSwitch",
	props: {
		title: {},
		modelValue: { type: [Boolean, null] },
		disabled: { type: Boolean },
		layout: {}
	},
	emits: ["update:modelValue"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = ref(), { attrs: s, id: c, fieldAttrs: u, focus: d } = Z$1(a, () => r.title);
		return t({
			focus: d,
			element: a
		}), (t, n) => (openBlock(), createBlock(U$1, {
			title: e.title,
			layout: e.layout ?? "horizontal",
			"control-id": unref(c)(),
			class: normalizeClass(["histoire-switch", unref(s).class]),
			style: normalizeStyle(unref(s).style),
			"data-histoire-control-type": unref(s)["data-histoire-control-type"]
		}, createSlots({
			default: withCtx(() => [createBaseVNode("input", mergeProps({
				ref_key: "input",
				ref: a
			}, unref(u)(), {
				type: "checkbox",
				role: "switch",
				checked: !!e.modelValue,
				disabled: e.disabled,
				class: "histoire-switch-input",
				onChange: n[0] ||= (t) => !e.disabled && i("update:modelValue", t.target.checked),
				onKeydown: n[1] ||= withKeys(withModifiers((t) => !e.disabled && i("update:modelValue", !e.modelValue), ["prevent"]), ["enter"])
			}), null, 16, yt$1)]),
			_: 2
		}, [t.$slots["label-actions"] ? {
			name: "label-actions",
			fn: withCtx(() => [renderSlot(t.$slots, "label-actions")]),
			key: "0"
		} : void 0, t.$slots.actions ? {
			name: "actions",
			fn: withCtx(() => [renderSlot(t.$slots, "actions")]),
			key: "1"
		} : void 0]), 1032, [
			"title",
			"layout",
			"control-id",
			"class",
			"style",
			"data-histoire-control-type"
		]));
	}
});
var xt$1 = ["type", "value"];
var St$1 = /* @__PURE__ */ defineComponent({
	name: "HstText",
	inheritAttrs: !1,
	__name: "HstText",
	props: {
		title: {},
		modelValue: {},
		layout: {},
		type: {}
	},
	emits: ["update:modelValue"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, a = ref(), { attrs: s, id: c, fieldAttrs: u, focus: d, select: m } = Z$1(a, () => r.title);
		return t({
			focus: d,
			select: m,
			element: a
		}), (t, n) => (openBlock(), createBlock(U$1, {
			title: e.title,
			layout: e.layout,
			"control-id": unref(c)(),
			class: normalizeClass(["histoire-text", unref(s).class]),
			style: normalizeStyle(unref(s).style),
			"data-histoire-control-type": unref(s)["data-histoire-control-type"]
		}, createSlots({
			default: withCtx(() => [createBaseVNode("input", mergeProps({
				ref_key: "input",
				ref: a
			}, unref(u)(), {
				type: e.type ?? "text",
				value: e.modelValue,
				class: "histoire-control-field",
				onInput: n[0] ||= (e) => i("update:modelValue", e.target.value)
			}), null, 16, xt$1)]),
			_: 2
		}, [t.$slots["label-actions"] ? {
			name: "label-actions",
			fn: withCtx(() => [renderSlot(t.$slots, "label-actions")]),
			key: "0"
		} : void 0, t.$slots.actions ? {
			name: "actions",
			fn: withCtx(() => [renderSlot(t.$slots, "actions")]),
			key: "1"
		} : void 0]), 1032, [
			"title",
			"layout",
			"control-id",
			"class",
			"style",
			"data-histoire-control-type"
		]));
	}
});
var Ct$1 = ["value"];
var Jt = {
	HstButton: Y$1,
	HstButtonGroup: ae,
	HstCheckbox: ce,
	HstCheckboxList: ue,
	HstSwitch: bt$1,
	HstText: St$1,
	HstNumber: at$1,
	HstSlider: vt$1,
	HstTextarea: /* @__PURE__ */ defineComponent({
		name: "HstTextarea",
		inheritAttrs: !1,
		__name: "HstTextarea",
		props: {
			title: {},
			modelValue: {},
			inputClass: {},
			layout: {}
		},
		emits: ["update:modelValue"],
		setup(e, { expose: t, emit: n }) {
			let r = e, i = n, a = ref(), { attrs: s, id: c, fieldAttrs: u, focus: d, select: m } = Z$1(a, () => r.title);
			return t({
				focus: d,
				select: m,
				element: a
			}), (t, n) => (openBlock(), createBlock(U$1, {
				title: e.title,
				layout: e.layout,
				"control-id": unref(c)(),
				class: normalizeClass(["histoire-textarea", unref(s).class]),
				style: normalizeStyle(unref(s).style),
				"data-histoire-control-type": unref(s)["data-histoire-control-type"]
			}, createSlots({
				default: withCtx(() => [createBaseVNode("textarea", mergeProps({
					ref_key: "input",
					ref: a
				}, unref(u)(), {
					value: e.modelValue,
					class: ["histoire-control-field", e.inputClass],
					onInput: n[0] ||= (e) => i("update:modelValue", e.target.value)
				}), null, 16, Ct$1)]),
				_: 2
			}, [t.$slots.actions ? {
				name: "actions",
				fn: withCtx(() => [renderSlot(t.$slots, "actions")]),
				key: "0"
			} : void 0]), 1032, [
				"title",
				"layout",
				"control-id",
				"class",
				"style",
				"data-histoire-control-type"
			]));
		}
	}),
	HstSelect: gt$1,
	HstRadio: st$1,
	HstJson: it$1,
	HstColorShades: ke$1,
	HstTokenList: qe$1,
	HstTokenGrid: We$1,
	HstCopyIcon: ve,
	HstColorSelect: _e
};
//#endregion
//#region node_modules/@histoire/plugin-vue/dist/bundled/client/client.js
function ke(e, t) {
	let n = [], r = 0, i = !1;
	function a(e, o) {
		if (!e || i) return;
		if (++r > 1e4 || o > 100) {
			i = !0;
			return;
		}
		let s = e.type && Object.getOwnPropertyDescriptor(e.type, "__isTeleport");
		if (s && "value" in s && s.value === !0) {
			i = !0;
			return;
		}
		if (e.component) {
			if (e.component.isUnmounted || e.component.isDeactivated) {
				i = !0;
				return;
			}
			a(e.component.subTree, o + 1);
			return;
		}
		if (e.suspense) {
			a(e.suspense.activeBranch, o + 1);
			return;
		}
		if (e.type === Comment) return;
		if (e.type === Text) {
			typeof e.children == "string" && e.children.trim() && (i = !0);
			return;
		}
		if (e.type === Fragment$1) {
			if (!Array.isArray(e.children)) {
				i = !0;
				return;
			}
			for (let t of e.children) {
				if (i) break;
				t && typeof t == "object" ? a(t, o + 1) : typeof t == "string" && t.trim() && (i = !0);
			}
			return;
		}
		let c = e.el;
		!c || c.nodeType !== 1 || c.ownerDocument !== t.ownerDocument || !c.isConnected || !t.contains(c) ? i = !0 : (n.push(c), n.length > 1 && (i = !0));
	}
	if (a(e.subTree, 0), i || n.length !== 1) throw Object.assign(/* @__PURE__ */ Error("CAPABILITY_UNAVAILABLE"), { code: "CAPABILITY_UNAVAILABLE" });
	return n[0];
}
function L(e, t) {
	if (!e || typeof e != "object" && typeof e != "function") return !1;
	let n = Object.getOwnPropertyDescriptor(e, t);
	return !!(n && "value" in n && n.value === !0);
}
function R(e, t, n, r) {
	let i = [], a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(["framework-metadata"]), s = 0, c = 0;
	function l(e, t, o) {
		if (!e || e.isUnmounted || a.has(e)) return;
		if (i.length >= n || o > r || c >= 1e4) {
			s++;
			return;
		}
		a.add(e);
		let l = {
			instance: e,
			parent: t,
			ownsElement: !1
		};
		i.push(l), u(e.subTree, l, o, 0);
	}
	function u(e, n, r, i) {
		if (!e || ++c > 1e4 || i > 100) (c > 1e4 || i > 100) && s++;
		else if (e.component) L(e.type, "__isKeepAlive") && o.add("keep-alive"), l(e.component, n.instance, r + 1);
		else if (e.suspense) o.add("async"), u(e.suspense.activeBranch, n, r, i + 1);
		else if (L(e.type, "__isTeleport")) o.add("teleport");
		else if (t && e.el === t && (n.ownsElement = !0), Array.isArray(e.children)) for (let t of e.children) {
			if (c >= 1e4) {
				s++;
				break;
			}
			t && typeof t == "object" && u(t, n, r, i + 1);
		}
	}
	return l(e, null, 0), {
		visits: i,
		omittedCount: s,
		limitations: [...o]
	};
}
function Ae(e, t) {
	let n = e._instance, r = /* @__PURE__ */ new WeakMap(), i = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`, a = 0, o = !1;
	function s() {
		if (o || !t.isConnected || !n || e._instance !== n || e._container !== t || t.__vue_app__ !== e || n.isUnmounted) throw Object.assign(/* @__PURE__ */ Error("RUNTIME_CHANGED"), { code: "RUNTIME_CHANGED" });
	}
	function c(e) {
		let t = r.get(e);
		return t || (t = `${i}-${++a}`, r.set(e, t)), t;
	}
	function l(e, t) {
		let n = e.type, r = Object.getOwnPropertyDescriptor(n, "name"), i = Object.getOwnPropertyDescriptor(n, "__name"), a = r && "value" in r && typeof r.value == "string" ? r.value : i && "value" in i && typeof i.value == "string" ? i.value : "Anonymous";
		return {
			id: c(e),
			parentId: t ? c(t) : null,
			name: a.slice(0, 256),
			framework: "vue"
		};
	}
	function u(e = null, t = 500, r = 20) {
		s();
		let i = R(n, e, Number.isInteger(t) ? Math.max(1, Math.min(t, 500)) : 500, Number.isInteger(r) ? Math.max(0, Math.min(r, 20)) : 20);
		return s(), i;
	}
	function d(e = {}) {
		let t = u(null, e.maxNodes, e.maxDepth);
		if (e.rootId) {
			let n = u(), r = n.visits.find((t) => c(t.instance) === e.rootId);
			if (!r) throw Object.assign(/* @__PURE__ */ Error(n.omittedCount ? "CAPABILITY_UNAVAILABLE" : "RUNTIME_CHANGED"), { code: n.omittedCount ? "CAPABILITY_UNAVAILABLE" : "RUNTIME_CHANGED" });
			let i = Number.isInteger(e.maxNodes) ? Math.max(1, Math.min(e.maxNodes, 500)) : 500, a = Number.isInteger(e.maxDepth) ? Math.max(0, Math.min(e.maxDepth, 20)) : 20;
			t = R(r.instance, null, i, a), s();
		}
		let n = {
			nodes: t.visits.map((e) => l(e.instance, e.parent)),
			omittedCount: t.omittedCount,
			truncated: t.omittedCount > 0,
			coverage: "partial",
			limitations: t.limitations
		};
		for (; new TextEncoder().encode(JSON.stringify(n)).byteLength > 36864 && n.nodes.length;) n.nodes.pop(), n.omittedCount++, n.truncated = !0;
		return n;
	}
	function f(e) {
		if (typeof e != "string" || !e || e.length > 512) throw Object.assign(/* @__PURE__ */ Error("INVALID_SELECTOR"), { code: "INVALID_SELECTOR" });
		let n;
		try {
			n = t.matches(e) ? t : t.querySelector(e);
		} catch {
			throw Object.assign(/* @__PURE__ */ Error("INVALID_SELECTOR"), { code: "INVALID_SELECTOR" });
		}
		let r = u(n), i = r.omittedCount ? void 0 : r.visits.findLast((e) => e.ownsElement);
		return {
			matched: !!n,
			node: i ? l(i.instance, i.parent) : null,
			...n && !i ? { unavailableReason: "owner-unavailable" } : {},
			coverage: "partial",
			limitations: r.limitations,
			truncated: r.omittedCount > 0
		};
	}
	function p(e) {
		let t = u(), n = t.visits.find((t) => c(t.instance) === e);
		if (!n) throw Object.assign(/* @__PURE__ */ Error(t.omittedCount ? "CAPABILITY_UNAVAILABLE" : "RUNTIME_CHANGED"), { code: t.omittedCount ? "CAPABILITY_UNAVAILABLE" : "RUNTIME_CHANGED" });
		let r = projectVariantState(n.instance.props), i = projectVariantState(n.instance.setupState), a = projectVariantState(n.instance.data);
		s();
		let o = {
			node: l(n.instance, n.parent),
			props: r.state,
			state: {
				...a.state,
				...i.state
			},
			selectors: [],
			omittedValues: r.omittedValues + i.omittedValues + a.omittedValues,
			truncated: t.omittedCount > 0 || r.truncated || i.truncated || a.truncated,
			coverage: "partial",
			limitations: t.limitations
		};
		for (; new TextEncoder().encode(JSON.stringify(o)).byteLength > 36864;) {
			let e = Object.keys(o.state).at(-1), t = Object.keys(o.props).at(-1);
			if (e) delete o.state[e];
			else if (t) delete o.props[t];
			else break;
			o.omittedValues++, o.truncated = !0;
		}
		return o;
	}
	function m(e) {
		let n = u();
		if (n.omittedCount) throw Object.assign(/* @__PURE__ */ Error("CAPABILITY_UNAVAILABLE"), { code: "CAPABILITY_UNAVAILABLE" });
		let r = n.visits.find((t) => c(t.instance) === e);
		if (!r) throw Object.assign(/* @__PURE__ */ Error("RUNTIME_CHANGED"), { code: "RUNTIME_CHANGED" });
		let i = ke(r.instance, t);
		if (s(), !i.isConnected || !t.contains(i)) throw Object.assign(/* @__PURE__ */ Error("RUNTIME_CHANGED"), { code: "RUNTIME_CHANGED" });
		return i;
	}
	return {
		components: d,
		componentForElement: f,
		component: p,
		resolveComponentElement: m,
		dispose: () => {
			o = !0;
		}
	};
}
function je(e) {
	return defineComponent$1({
		name: e.name,
		inheritAttrs: !1,
		setup(t, { attrs: n, slots: i, expose: o }) {
			let s = ref$1(), c = ref$1(), l = reactive({ ...n }), u = ref$1([]), f = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map(), m = 0, h$2 = !1, g = !0, _, v;
			function y() {
				for (let e of Object.keys(l)) e in n || delete l[e];
				Object.assign(l, n);
			}
			function b() {
				u.value.forEach((e) => {
					let t = c.value?.querySelector(`[renderslotid="${e.id}"]`), n = f.get(e.id);
					t && n && n.replaceChildren(t);
				});
			}
			function ee(e, t) {
				t ? (f.set(e.id, t), p.set(e.id, e)) : (f.delete(e.id), p.delete(e.id)), !h$2 && (h$2 = !0, nextTick$1(() => {
					h$2 = !1, g && (u.value = [...p.values()]);
				}));
			}
			return o({
				focus: () => v?.focus?.(),
				select: () => v?.select?.()
			}), onBeforeUpdate(y), onUpdated(b), onMounted$1(() => {
				_ = createApp({ render() {
					let t = Object.fromEntries(Object.keys(i).map((e) => [e, (t) => {
						let n = {
							id: m++,
							name: e,
							props: t
						};
						return h("div", { ref: (e) => ee(n, e) });
					}]));
					return h(e, {
						...l,
						ref: (e) => v = e
					}, t);
				} }), fe(_), _.mount(s.value);
			}), onBeforeUnmount$1(() => {
				g = !1, _?.unmount();
			}), {
				element: s,
				slotElement: c,
				calls: u
			};
		},
		render() {
			return [h$1("div", { ref: "element" }), h$1("div", { ref: "slotElement" }, this.calls.map((e) => h$1("div", {
				key: e.id,
				renderSlotId: e.id
			}, this.$slots[e.name]?.(e.props))))];
		}
	});
}
var z = Symbol("histoire-preview-render-context");
function Me(e) {
	provide$1(z, e);
}
function B() {
	return inject$1(z, null);
}
var V = /* @__PURE__ */ new WeakMap();
function Ne(e) {
	let t = toRaw$1(e), n = V.get(t);
	return n || (n = {
		implicit: /* @__PURE__ */ new Set(),
		views: /* @__PURE__ */ new WeakMap()
	}, V.set(t, n)), n;
}
function Pe(e, t, n) {
	Ne(e).implicit = new Set(Object.keys(n).filter((e) => !Object.hasOwn(t, e)));
}
function H(e, t) {
	if (!e || !t) return t;
	let n = Ne(e), r = n.views.get(t);
	return r || (r = new Proxy(t, { ownKeys(e) {
		let t = Reflect.ownKeys(e);
		return Object.isExtensible(e) ? t.filter((t) => typeof t != "string" || !(t === "$data" || t === "_hPropDefs" || t === "_hPropState" || n.implicit.has(t)) || !Reflect.getOwnPropertyDescriptor(e, t)?.configurable) : t;
	} }), n.views.set(t, r)), r;
}
var U = (e) => typeof e == "object" && !!e;
function W(e, t = /* @__PURE__ */ new WeakMap()) {
	let n = isRef(e) ? unref$1(e) : e;
	if (typeof n == "symbol") return n.toString();
	if (!U(n)) return n;
	if (t.has(n)) return t.get(n);
	if (Array.isArray(n)) {
		let e = [];
		return t.set(n, e), e.push(...n.map((e) => W(e, t))), e;
	}
	{
		let e = {};
		return t.set(n, e), Fe(n, e, t), e;
	}
}
function Fe(e, t, n = /* @__PURE__ */ new WeakMap()) {
	Object.keys(e).forEach((r) => {
		t[r] = W(e[r], n);
	});
}
function G(e, t = /* @__PURE__ */ new WeakMap()) {
	let n = isRef$2(e) ? unref(e) : e;
	if (typeof n == "symbol") return n.toString();
	if (!U(n)) return n;
	if (t.has(n)) return t.get(n);
	if (Array.isArray(n)) {
		let e = [];
		return t.set(n, e), e.push(...n.map((e) => G(e, t))), e;
	}
	{
		let e = {};
		return t.set(n, e), Ie(n, e, t), e;
	}
}
function Ie(e, t, n = /* @__PURE__ */ new WeakMap()) {
	Object.keys(e).forEach((r) => {
		t[r] = G(e[r], n);
	});
}
function Le(e) {
	if (!U(e) || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
function K(e, t, n, r = {
	targets: /* @__PURE__ */ new WeakMap(),
	claimed: /* @__PURE__ */ new WeakSet()
}, i = !1) {
	if (r.targets.set(t, e), r.claimed.add(e), !i && n) for (let r of Object.keys(n)) Object.hasOwn(t, r) || Reflect.deleteProperty(e, r);
	for (let a of Object.keys(t)) {
		if (a === "__proto__" || i && !Object.hasOwn(e, a)) continue;
		let o = e[a], s = t[a];
		if (Object.is(o, s) || n && Object.hasOwn(n, a) && Object.is(n[a], s) || U(o) && !Array.isArray(o) && !Le(o)) continue;
		let c = s;
		if (U(s)) {
			if (r.targets.has(s)) c = r.targets.get(s);
			else {
				let e = Array.isArray(s), t = !r.claimed.has(o) && (e ? Array.isArray(o) : Le(o));
				c = t ? o : e ? [] : {}, K(c, s, t ? n?.[a] : void 0, r);
			}
		}
		Object.is(o, c) || Reflect.set(e, a, c);
	}
	Array.isArray(e) && Array.isArray(t) && e.length !== t.length && (e.length = t.length);
}
function Re(e, t, n) {
	K(e, t, n, void 0, !0);
}
function q(e, t, n = K) {
	let r = watch(() => G(e), (e, r) => {
		n(t, e, r ?? W(t));
	}, { immediate: !0 }), i = watch$2(() => W(t), (t, n) => {
		K(e, t, n);
	});
	return { stop() {
		r(), i();
	} };
}
var ze = /([\p{Ll}\d])(\p{Lu})/gu;
var Be = /(\p{Lu})([\p{Lu}][\p{Ll}])/gu;
var Ve = /(\d)\p{Ll}|(\p{L})\d/u;
var He = /[^\p{L}\d]+/giu;
var Ue = "$1\0$2";
var We = "";
function Ge(e) {
	let t = e.trim();
	t = t.replace(ze, Ue).replace(Be, Ue), t = t.replace(He, "\0");
	let n = 0, r = t.length;
	for (; t.charAt(n) === "\0";) n++;
	if (n === r) return [];
	for (; t.charAt(r - 1) === "\0";) r--;
	return t.slice(n, r).split(/\0/g);
}
function Ke(e) {
	let t = Ge(e);
	for (let e = 0; e < t.length; e++) {
		let n = t[e], r = Ve.exec(n);
		if (r) {
			let i = r.index + (r[1] ?? r[2]).length;
			t.splice(e, 1, n.slice(0, i), n.slice(i));
		}
	}
	return t;
}
function qe(e, t) {
	let [n, r, i] = $e(e, t), a = Ye(t?.locale), o = Xe(t?.locale), s = t?.mergeAmbiguousCharacters ? Ze(a, o) : Qe(a, o);
	return n + r.map((e, t) => t === 0 ? a(e) : s(e, t)).join(t?.delimiter ?? "") + i;
}
function Je(e, t) {
	let [n, r, i] = $e(e, t), a = Ye(t?.locale), o = Xe(t?.locale), s = t?.mergeAmbiguousCharacters ? Ze(a, o) : Qe(a, o);
	return n + r.map(s).join(t?.delimiter ?? "") + i;
}
function Ye(e) {
	return e === !1 ? (e) => e.toLowerCase() : (t) => t.toLocaleLowerCase(e);
}
function Xe(e) {
	return e === !1 ? (e) => e.toUpperCase() : (t) => t.toLocaleUpperCase(e);
}
function Ze(e, t) {
	return (n) => `${t(n[0])}${e(n.slice(1))}`;
}
function Qe(e, t) {
	return (n, r) => {
		let i = n[0];
		return (r > 0 && i >= "0" && i <= "9" ? "_" + i : t(i)) + e(n.slice(1));
	};
}
function $e(e, t = {}) {
	let n = t.split ?? (t.separateNumbers ? Ke : Ge), r = t.prefixCharacters ?? We, i = t.suffixCharacters ?? We, a = 0, o = e.length;
	for (; a < e.length;) {
		let t = e.charAt(a);
		if (!r.includes(t)) break;
		a++;
	}
	for (; o > a;) {
		let t = o - 1, n = e.charAt(t);
		if (!i.includes(n)) break;
		o = t;
	}
	return [
		e.slice(0, a),
		n(e.slice(a, o)),
		e.slice(o)
	];
}
function J(e) {
	return e.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replace(/([#!])(?=\{|\[)/g, (e) => e === "#" ? "&#35;" : "&#33;");
}
function et(e) {
	let t = e.join("\n"), n = t.indexOf("=\"");
	return n < 0 ? t : t.slice(0, n + 1) + JSON.stringify(t.slice(n + 2, -1));
}
function tt(e, t, n, r) {
	let i = t.length ? `${e}(${t.map(et).join(", ")})` : e;
	return r && n.length === 1 && /^\w/.test(n[0]) ? [`${i} ${J(n[0])}`] : [i, ...indent(r ? n.map((e) => `| ${J(e)}`) : n)];
}
function nt(e, t, n, r, i) {
	let a = [], o = [`<${e}`];
	if (i) {
		for (let e of t) o.push(...indent(e));
		n.length > 0 && o.push(">");
	} else t.length === 1 && (o[0] += ` ${t[0]}`), n.length > 0 && (o[0] += ">");
	let s = voidElements.includes(e.toLowerCase());
	return n.length > 0 ? n.length === 1 && o.length === 1 && !t.length && r ? a.push(`${o[0]}${n[0]}</${e}>`) : (a.push(...o), a.push(...indent(n)), a.push(`</${e}>`)) : o.length > 1 ? (a.push(...o), a.push(s ? ">" : "/>")) : a.push(`${o[0]}${s ? "" : " /"}>`), a;
}
async function rt(e, t) {
	let n = e.slots().default?.({ state: H(e, e.state ?? {}) }) ?? [], r = Array.isArray(n) ? n : [n], i = [];
	for (let n in r) {
		let a = r[n];
		i.push(...(await Y(a, t === "pug", e.state?._hPropState?.[n])).lines);
	}
	return i.join("\n");
}
async function Y(e, t, n = null) {
	if (e.type === Text) return t ? { lines: String(e.children).split("\n").map((e) => `| ${J(e)}`) } : {
		lines: [e.children],
		isText: !0
	};
	let r = [];
	if (typeof e.type == "object" || typeof e.type == "string") {
		e.type?.__asyncLoader && !e.type.__asyncResolved && await e.type.__asyncLoader();
		let i = [], a = !1, o = ["key"];
		function s(e, t, n = null) {
			let r = "";
			for (let e in t.modifiers) t.modifiers[e] && (r += `.${e}`);
			let o = "";
			t.arg && (o = `:${t.arg}`), n &&= n.replace(/^\$(setup|props|data)\./g, "");
			let s = n ? [n] : at(t.value), c = [], l = `v-${e}${o}${r}="`;
			s.length > 1 ? (c.push(`${l}${s[0]}`), c.push(...s.slice(1, s.length - 1)), c.push(`${s[s.length - 1]}"`), a = !0) : c.push(`${l}${s[0] ?? ""}"`), i.push(c);
		}
		if (e.dirs) {
			for (let t of e.dirs) if (t.dir === vModelText$1 || t.dir === vModelSelect || t.dir === vModelRadio || t.dir === vModelCheckbox || t.dir === vModelDynamic) {
				let n = [`onUpdate:${t.arg ?? "modelValue"}`, `onUpdate:${qe(t.arg ?? "modelValue")}`].find((t) => e.props[t]), r = e.props[n], i = null;
				if (r) {
					o.push(n);
					let e = r.toString(), t = /\(\$event\) => (.*?) = \$event/.exec(e);
					t && (i = t[1]);
				}
				s("model", t, i);
			} else if (t.instance._ || t.instance.$) {
				let e = t.instance.$ ?? t.instance._, n;
				for (let r of [e.directives, e.appContext.directives]) {
					for (let e in r) if (r[e] === t.dir) {
						n = e;
						break;
					}
					if (n) break;
				}
				if (!n) {
					for (let r in e.setupState) if (e.setupState[r] === t.dir) {
						n = r.replace(/^v(\w)/, (e, t) => t.toLowerCase());
						break;
					}
				}
				n && s(n, t);
			}
		}
		function c(t, n) {
			if (typeof n != "string" || e.dynamicProps?.includes(t)) {
				let r = ":";
				t.startsWith("on") && (r = "@");
				let c = r === "@" ? `${t[2].toLowerCase()}${t.slice(3)}` : t, l = [`onUpdate:${t}`, `onUpdate:${qe(t)}`].find((t) => e.dynamicProps?.includes(t) || e.props && t in e.props);
				if (r === ":" && l) {
					o.push(l);
					let r = e.props[l].toString(), i, a = /\(\$event\) => (.*?) = \$event/.exec(r);
					a && (i = a[1]);
					let c = `${t === "modelValue" ? "model" : t}Modifiers`, u = e.props[c] ?? {};
					o.push(c), s("model", {
						arg: t === "modelValue" ? null : t,
						modifiers: u,
						value: n
					}, i);
					return;
				}
				if (n === void 0) return;
				let u;
				if (typeof n == "string" && n.startsWith("{{") && n.endsWith("}}")) u = Z(n.substring(2, n.length - 2).trim()).split("\n");
				else if (typeof n == "function") {
					let e = Z(n.toString().replace(/'/g, "\\'").replace(/"/g, "'")), t = /function (\S+)\(/.exec(e);
					t ? u = [t[1]] : (e.startsWith("($event) => ") && (e = e.substring(12)), u = e.split("\n"));
				} else u = at(n);
				if (u.length > 1) {
					a = !0;
					let e = [`${r}${c}="${u[0]}`];
					e.push(...u.slice(1, u.length - 1)), e.push(`${u[u.length - 1]}"`), i.push(e);
				} else i.push([`${r}${c}="${u[0]}"`]);
			} else e.type?.props?.[t]?.type === Boolean ? i.push([t]) : i.push([`${t}="${n}"`]);
		}
		for (let t in e.props) {
			if (o.includes(t) || n && t in n) continue;
			let r = e.props[t];
			c(t, r);
		}
		if (n) for (let e in n) c(e, n[e]);
		i.length > 1 && (a = !0);
		let l = X(e), u = !1, d = [];
		if (typeof e.children == "string") !t && l === "pre" ? d.push(e.children) : d.push(...e.children.split("\n")), u = !0;
		else if (Array.isArray(e.children)) {
			let n;
			for (let r of e.children) {
				let e = await Y(r, t);
				if (e.isText) {
					n === void 0 && (n = !0);
					let t = e.lines[0];
					!d.length || /^\s/.test(t) ? d.push(t.trim()) : d[d.length - 1] += t;
				} else n === void 0 && (n = !1), d.push(...e.lines);
			}
			n !== void 0 && (u = n);
		}
		if (e.children && typeof e.children == "object" && !Array.isArray(e.children)) {
			for (let n in e.children) if (typeof e.children[n] == "function") {
				let r = createAutoBuildingObject((e) => `{{ ${e} }}`, (e, t) => {
					if (t === "__v_isRef") return () => !1;
				}), i = e.children[n](r.proxy), a = [];
				for (let e of i) a.push(...(await Y(e, t)).lines);
				let o = Object.keys(r.cache);
				if (t && (o.length || n !== "default")) {
					let e = o.length ? `{ ${o.join(", ")} }` : "";
					d.push(`template(#${n}="${e}")`, ...indent(a));
				} else o.length ? (d.push(`<template #${n}="{ ${o.join(", ")} }">`), d.push(...indent(a)), d.push("</template>")) : n === "default" ? d.push(...a) : (d.push(`<template #${n}>`), d.push(...indent(a)), d.push("</template>"));
			}
		}
		r.push(...t ? tt(l, i, d, u) : nt(l, i, d, u, a));
	} else if (e?.shapeFlag & 16) for (let n of e.children) r.push(...(await Y(n, t)).lines);
	return { lines: r };
}
function X(e) {
	if (typeof e.type == "string") return e.type;
	if (e.type?.__asyncResolved) {
		let t = e.type?.__asyncResolved;
		return t.name ?? it(t.__file);
	}
	return e.type?.name ? e.type.name : e.type?.__file ? it(e.type.__file) : "Anonymous";
}
function it(e) {
	let t = /([^/]+)\.vue$/.exec(e);
	return t ? Je(t[1]) : "Anonymous";
}
function at(e) {
	let t = !!e?.__autoBuildingObject, n = serializeJs(e);
	return t ? [Z(n.__autoBuildingObjectGetKey)] : Z(n).split("\n");
}
function Z(e) {
	return e.replace(/\$setup\./g, "");
}
function ot(e, t, n, r) {
	let i = st(t, n), a = JSON.stringify(i);
	return r && r === a || (applyState(e.state, { _hPropDefs: i }), e.state._hPropState || applyState(e.state, { _hPropState: {} })), a;
}
function st(e, t) {
	let n = [];
	return ct(e, t, { index: 0 }, n), n.filter((e) => e.props.length);
}
function ct(e, t, n, r) {
	for (let i of lt(e)) if (i) {
		if (typeof i.type == "object") {
			let e = n.index++, a = [];
			for (let n in i.type.props) {
				let r = i.type.props[n], o, s;
				r && (o = (Array.isArray(r.type) ? r.type : typeof r == "function" ? [r] : [r.type]).map((e) => {
					switch (e) {
						case String: return "string";
						case Number: return "number";
						case Boolean: return "boolean";
						case Object: return "object";
						case Array: return "array";
						default: return "unknown";
					}
				}), s = typeof r.default == "function" ? r.default.toString() : r.default);
				let c = getHistoireMatrixValues([i.props?.[n]]);
				a.push({
					name: n,
					types: o,
					required: r?.required,
					default: s,
					...c?.length ? { value: c[0] } : {},
					values: getHistoireFiniteMatrixValues(r?.values ?? r?.enum)
				});
				let l = t?._hPropState?.[e];
				l && Object.prototype.hasOwnProperty.call(l, n) && (i.props ||= {}, i.props[n] = l[n], i.dynamicProps ||= [], i.dynamicProps.includes(n) || i.dynamicProps.push(n));
			}
			r.push({
				name: X(i),
				index: e,
				props: a
			});
		}
		Array.isArray(i.children) && ct(i.children, t, n, r);
	}
}
function lt(e) {
	if (!Array.isArray(e)) return e == null ? [] : [e];
	let t = [];
	for (let n of e) Array.isArray(n) ? t.push(...lt(n)) : n != null && t.push(n);
	return t;
}
var ut = defineComponent$1({
	name: "Variant",
	__histoireType: "variant",
	inheritAttrs: !1,
	props: {
		initState: {
			type: Function,
			default: void 0
		},
		source: {
			type: String,
			default: void 0
		},
		responsiveDisabled: {
			type: Boolean,
			default: !1
		},
		autoPropsDisabled: {
			type: Boolean,
			default: void 0
		},
		setupApp: {
			type: Function,
			default: void 0
		},
		meta: {
			type: Object,
			default: void 0
		},
		implicit: {
			type: Boolean,
			default: !1
		}
	},
	async setup(e) {
		let t = useAttrs$1(), n = getCurrentInstance(), r = inject$1("story"), i = inject$1("implicitState"), a = inject$1("storyAutoPropsDisabled", () => void 0), o = B(), s, c = !1, l = computed$2(() => t.variant);
		onBeforeUnmount$1(() => {
			c = !0;
		});
		let u;
		if (o?.mode !== "render" && typeof e.initState == "function" && l.value && (u = await e.initState(), c)) return;
		o?.mode !== "render" && l.value && i && applyState(l.value.state, W(i())), u && (Pe(l.value, u, i?.() ?? {}), applyState(l.value.state, W(u), !0));
		function d(t) {
			Object.assign(t, {
				slots: () => n.proxy.$slots,
				source: e.source,
				responsiveDisabled: e.responsiveDisabled,
				autoPropsDisabled: e.autoPropsDisabled ?? a() ?? !1,
				setupApp: e.setupApp,
				meta: e.meta,
				configReady: !0
			}), !e.implicit && !r.value?.meta?.hasVariantChildComponents && (r.value.meta || (r.value.meta = {}), Object.assign(r.value.meta, { hasVariantChildComponents: !0 }));
		}
		function f(e) {
			if (o.slotName === "controls") return n.proxy.$slots.controls?.({ state: H(e, o.externalState) }) ?? null;
			if (o.slotName !== "default") return null;
			let t = n.proxy.$slots.default?.({ state: H(e, o.externalState) }) ?? null;
			return t && !e.autoPropsDisabled && (s = ot(e, t, o.externalState, s)), t;
		}
		function p(t) {
			if (e.implicit || t.autoPropsDisabled) return;
			let r = n.proxy.$slots.default?.({ state: H(t, t.state) }) ?? null;
			r && (s = ot(t, r, t.state, s));
		}
		return l.value && d(l.value), {
			renderContext: o,
			renderVariantSlot: f,
			mountVariant: l,
			syncMountVariantAutoProps: p,
			updateVariant: d
		};
	},
	render() {
		let e = this.mountVariant;
		return e ? (this.updateVariant(e), this.renderContext?.mode === "render" ? this.renderContext.currentVariant?.id === e.id ? this.renderVariantSlot(e) : null : (this.syncMountVariantAutoProps(e), null)) : null;
	}
});
var dt = /* @__PURE__ */ new WeakMap();
function ft(e, t) {
	let n = toRaw$1(e), r = t === "render" && dt.get(n), i = r || {}, a = !r;
	function o(e, t, n) {
		if (!a) return (n == null ? e.positions?.[t] : e.keyed?.get(n)) ?? {};
		let r = {};
		return n == null ? (e.positions ??= [], e.positions[t] = r) : (e.keyed ??= /* @__PURE__ */ new Map(), e.keyed.set(n, r)), r;
	}
	return (e, r, s) => {
		let c = 0, l = new Map(r.variants.map((e) => [e.id, e]));
		function u(e, t) {
			let n;
			return e.forEach((i, d) => {
				let f;
				if (Array.isArray(i)) f = u(i, o(t, d));
				else if (isVNode(i)) {
					if (typeof i.type == "object" && "__histoireType" in i.type && i.type.__histoireType === "variant") {
						let e = o(t, d, i.key);
						a && (e.id = r.variants[c++]?.id);
						let n = l.get(i.props?.id ?? e.id);
						f = n ? s(i, n) : createCommentVNode$1();
					} else if (Array.isArray(i.children)) {
						let e = u(i.children, o(t, d, i.key));
						e !== i.children && (f = cloneVNode(i), f.children = e);
					}
				}
				f && f !== i && (n ??= e.slice(), n[d] = f);
			}), n ?? e;
		}
		let d = u(e, i);
		return a && t === "mount" && dt.set(n, i), a = !1, d;
	};
}
function pt(e) {
	return typeof e == "object" && !!e && e.__v_skip === !0;
}
var mt = defineComponent$1({
	name: "Story",
	__histoireType: "story",
	inheritAttrs: !1,
	props: {
		initState: {
			type: Function,
			default: void 0
		},
		meta: {
			type: Object,
			default: void 0
		},
		autoPropsDisabled: {
			type: Boolean,
			default: void 0
		}
	},
	setup(e) {
		let t = getCurrentInstance(), n = useAttrs$1(), r = B(), i = computed$2(() => n.story);
		provide$1("story", i), provide$1("storyAutoPropsDisabled", () => e.autoPropsDisabled);
		let a = t.parent, o = reactive$1({});
		Object.defineProperty(o, "$data", {
			enumerable: !0,
			configurable: !0,
			get: () => a.data,
			set: (e) => {
				Object.assign(a.data, e);
			}
		});
		function s(e, t) {
			let n = e[t];
			typeof n == "function" || n?.__file || typeof n?.render == "function" || typeof n?.setup == "function" || Object.defineProperty(o, t, {
				enumerable: !0,
				configurable: !0,
				get: () => {
					let n = e[t], r = isRef(n) ? n.value : n;
					return pt(r) ? void 0 : r;
				},
				set: (n) => {
					let r = e[t];
					pt(isRef(r) ? r.value : r) || isReadonly(r) || (isRef(r) ? r.value = n : r && typeof r == "object" && n && typeof n == "object" ? Object.assign(r, n) : e[t] = n);
				}
			});
		}
		for (let e in a.exposed) s(a.exposed, e);
		for (let e in a.devtoolsRawSetupState) s(a.devtoolsRawSetupState, e);
		for (let e in a.data) s(a.data, e);
		provide$1("implicitState", () => o), r?.mode === "render" && watch$2(() => r.currentVariant, (e, t, n) => {
			e && n(q(e.state, o, Re).stop);
		}, { immediate: !0 });
		function c() {
			e.meta && (n.story.meta || (n.story.meta = {}), Object.assign(n.story.meta, e.meta)), Object.assign(n.story, { slots: () => t.proxy.$slots });
		}
		let l = ft(n.story, r?.mode);
		return {
			renderContext: r,
			story: i,
			renderVariants: u,
			renderPreviewStory: d,
			updateStory: c
		};
		function u(i) {
			let a = t.proxy.$slots.default?.(i) ?? [];
			return l(a, n.story, (i, a) => {
				if (r?.mode === "render") return cloneVNode(i, { variant: a });
				let o = { variant: a };
				!i.props?.initState && !i.props?.["init-state"] && (o.initState = e.initState);
				for (let e in t.proxy.$attrs) i.props?.[e] === void 0 && (o[e] = t.proxy.$attrs[e]);
				for (let e in n.story) !omitInheritStoryProps.includes(e) && i.props?.[e] === void 0 && (o[e] = n.story[e]);
				return cloneVNode(i, o);
			});
		}
		function d() {
			let e = { state: H(r.currentVariant, r.externalState) }, i = [];
			return r.slotName === "controls" && i.push(renderSlot$1(t.proxy.$slots, "controls", e)), (r.slotName === "default" || n.story.meta?.hasVariantChildComponents) && i.push(renderSlot$1({ default: () => u(e) }, "default")), i;
		}
	},
	render() {
		this.updateStory();
		let [e] = this.story.variants;
		return e?.id === "_default" ? h$1(ut, {
			variant: e,
			initState: this.initState,
			implicit: !0,
			...this.$attrs
		}, this.$slots) : this.renderContext?.mode === "render" ? this.renderPreviewStory() : this.renderVariants();
	}
});
function ht(e) {
	e.component("Story", mt), e.component("Variant", ut);
	for (let t in Jt) e.component(t, je(Jt[t]));
}
var gt = defineComponent$1({
	name: "PreviewHostRoot",
	props: {
		story: {
			type: Object,
			required: !0
		},
		renderContext: {
			type: Object,
			required: !0
		}
	},
	setup(e) {
		return Me(e.renderContext), () => h$1(e.story.file.component, { story: e.story });
	}
});
function _t(e, t, n) {
	let r = document.createElement("div");
	r.style.display = "none", n.appendChild(r);
	let i = reactive$1({
		mode: "mount",
		slotName: "default",
		currentVariant: null,
		externalState: null
	}), a, o = new Promise((e) => {
		a = e;
	}), s = h$1(gt, {
		story: t,
		renderContext: i
	});
	return s.appContext = e._context, withStoryExecution(() => render(h$1(Suspense, { onResolve: () => a() }, s), r), r), {
		ready: o,
		unmount() {
			render(null, r), r.remove();
		}
	};
}
var vt = {
	path: "/",
	name: void 0,
	redirectedFrom: void 0,
	params: {},
	query: {},
	hash: "",
	fullPath: "/",
	matched: [],
	meta: {},
	href: "/"
};
var Q = defineComponent$1({
	name: "RouterLinkStub",
	compatConfig: { MODE: 3 },
	props: {
		to: {
			type: [String, Object],
			required: !0
		},
		custom: {
			type: Boolean,
			default: !1
		}
	},
	render() {
		let e = computed$2(() => vt), t = this.$slots?.default?.({
			route: e,
			href: computed$2(() => e.value.href),
			isActive: computed$2(() => !1),
			isExactActive: computed$2(() => !1),
			navigate: async () => {}
		});
		return this.custom ? t : h$1("a", void 0, t);
	}
});
function yt(e) {
	let t = "RouterLink", n = e.component;
	n(t, Q);
	function r(i, a) {
		return a ? (i === t && a !== Q && (n(t) === Q && delete e._context.components[t], e.component === r && (e.component = n)), n(i, a)) : n(i);
	}
	e.component = r;
}
registerStoryExecutionTargetResolver("vue", () => getCurrentInstance()?.appContext.app?.__HST_STORY_MOUNT_TARGET__);
var $ = reactive$1({});
registerHistoireGlobalsAdapter(() => $, (e) => {
	for (let t of Object.keys($)) Object.hasOwn(e, t) || delete $[t];
	Object.assign($, e);
});
function bt(r) {
	let i$1 = null, a$1 = null, o$1, s, c = !1, l, u;
	async function d() {
		await nextTick$1(), await nextTick$1(), await new Promise((e) => requestAnimationFrame(() => e()));
	}
	async function f() {
		let t = [], l, u, f = new Promise((e, t) => {
			l = e, u = t;
		});
		f.catch(() => {});
		let h = () => u(/* @__PURE__ */ Error("Preview host retired during mounting"));
		o$1 = h, a$1 = document.createElement("div"), r.el.appendChild(a$1), i$1 = createApp$1({
			name: r.name,
			render: () => {
				let e = h$1(gt, {
					story: r.getStory(),
					renderContext: r.renderContext
				}), n = r.renderContext.slotName === "controls", i = r.renderContext.mode === "mount";
				for (let a of i ? [] : t) {
					if (n && !a.controls) continue;
					let t = e;
					e = h$1(a.component, {
						story: r.getStory(),
						variant: r.getVariant()
					}, () => t);
				}
				return r.wrapInDiv && (e = h$1("div", e)), h$1(Suspense, { onResolve: l }, e);
			}
		});
		let g = i$1, v = a$1;
		g.__HST_STORY_MOUNT_TARGET__ = v;
		function b() {
			if (i$1 !== g || a$1 !== v) throw Error("Preview host retired during mounting");
		}
		let x = a(g);
		ht(i$1), yt(i$1);
		let S = {
			app: i$1,
			globals: useHistoireGlobals(),
			story: r.getStory(),
			variant: r.getVariant(),
			addWrapper: (e, n) => {
				t.unshift({
					component: e,
					controls: n?.controls ?? !0
				});
			},
			hooks: x.api,
			onDarkChange: (e) => x.api.onCleanup(onHistoireDarkChange(e))
		};
		try {
			await o(S, x, r.configureStory && !r.getVariant()?.configReady ? async () => {
				s = _t(g, r.getStory(), r.el), await s.ready, b();
			} : void 0), b(), await x.run("beforeMount"), b(), withStoryExecution(() => g.mount(v), v), await f, b(), await x.run("mounted"), b(), await x.run("ready"), b(), await d(), b(), c = !0, y(), o$1 === h && (o$1 = void 0);
		} catch (e) {
			throw i$1 === g && m(), p(g, !0), e;
		}
	}
	function p(e, n) {
		if (!e) return;
		let r = i(e);
		try {
			n ? r?.close() : r?.cleanup();
		} catch (e) {
			console.error(e);
		} finally {
			e._container?.__vue_app__ === e && e.unmount();
		}
	}
	function m() {
		c = !1, v();
		let e = o$1 !== void 0;
		o$1?.(), o$1 = void 0, s?.unmount(), s = void 0, p(i$1, !e), i$1 = null, a$1 &&= (a$1.parentNode?.removeChild(a$1), null);
	}
	function h() {
		i$1?._instance?.proxy?.$forceUpdate();
	}
	function g() {
		return !c || !r.enableInspection || r.renderContext.mode !== "render" || r.renderContext.slotName !== "default" || !i$1 || !a$1 ? null : l ??= Ae(i$1, a$1);
	}
	function v() {
		u?.(), u = void 0, l?.dispose(), l = void 0;
	}
	function y() {
		if (v(), !c || !r.enableInspection || r.renderContext.mode !== "render" || r.renderContext.slotName !== "default" || !a$1) return;
		let e = a$1, t = e.closest("[data-histoire-runtime-content][data-histoire-variant-id]");
		t?.contains(e) && (u = registerFrameworkInspection(t, () => t.contains(e) ? g() ?? void 0 : void 0, () => {
			l?.dispose(), l = void 0;
		}));
	}
	return {
		mount: f,
		unmount: m,
		forceUpdate: h,
		getInspectionProvider: g,
		refreshInspection: y,
		invalidateInspection: v
	};
}
var xt = defineComponent({
	name: "MountStory",
	props: { story: {
		type: Object,
		required: !0
	} },
	emits: { ready: () => !0 },
	setup(e, { emit: t }) {
		let n = ref(), r = reactive$1({
			mode: "mount",
			slotName: "default",
			currentVariant: null,
			externalState: null
		}), i;
		async function a() {
			i = bt({
				name: "MountStorySubApp",
				el: n.value,
				getStory: () => e.story,
				getVariant: () => null,
				renderContext: r
			}), await i.mount(), t("ready");
		}
		function o() {
			i?.unmount(), i = null;
		}
		return watch(() => e.story.id, async () => {
			o(), await a();
		}), onMounted(async () => {
			await a();
		}), watch(() => e.story.variants, () => {
			i?.forceUpdate();
		}), onUnmounted(() => {
			o();
		}), { el: n };
	},
	render() {
		return h("div", { ref: "el" });
	}
});
var St = defineComponent({
	name: "RenderStory",
	props: {
		variant: {
			type: Object,
			required: !0
		},
		story: {
			type: Object,
			required: !0
		},
		slotName: {
			type: String,
			default: "default"
		},
		configureStory: {
			type: Boolean,
			default: !1
		},
		enableInspection: {
			type: Boolean,
			default: !1
		}
	},
	emits: { ready: () => !0 },
	setup(e, { emit: t }) {
		let n = ref(), r, i = !1, a = 0, o = reactive$1({}), u = q(e.variant.state, o), d = reactive$1({
			mode: "render",
			slotName: e.slotName,
			currentVariant: e.variant,
			externalState: o
		});
		function p() {
			a++, r?.unmount(), r = null;
		}
		function h() {
			u?.stop(), u = q(e.variant.state, o);
		}
		async function g() {
			await nextTick(), await nextTick(), await new Promise((e) => requestAnimationFrame(() => e()));
		}
		async function _() {
			i || (i = !0, p(), d.currentVariant = e.variant, d.slotName = e.slotName, r = bt({
				name: "RenderStorySubApp",
				el: n.value,
				getStory: () => e.story,
				getVariant: () => e.variant,
				renderContext: d,
				wrapInDiv: !0,
				configureStory: e.configureStory,
				enableInspection: e.enableInspection
			}), await r.mount(), await g(), i = !1, t("ready"));
		}
		function v() {
			return e.variant.configReady || e.configureStory;
		}
		return onMounted(async () => {
			v() && await _();
		}), watch(() => e.variant, () => {
			d.currentVariant = e.variant, h();
		}), watch(() => [
			e.story.id,
			e.slotName,
			e.variant.id,
			e.variant.configReady
		], async ([t, n, o], [c, l, u]) => {
			d.currentVariant = e.variant, d.slotName = n;
			let f = t !== c || n !== l || o !== u, p = r, m = f ? ++a : a;
			f && p?.invalidateInspection(), v() && !i && (r ? r.forceUpdate() : await _()), f && p && (await nextTick(), r === p && m === a && v() && !i && p.refreshInspection());
		}), onBeforeUnmount(() => {
			u?.stop(), p();
		}), { sandbox: n };
	},
	render() {
		return h("div", { ref: "sandbox" });
	}
});
var Ct = !0;
var wt = !0;
function Tt(e) {
	return (e?.__asyncResolved ?? e)?.__histoireTemplateLang;
}
//#endregion
export { xt as MountStory, St as RenderStory, rt as generateSourceCode, Tt as getSourceLanguage, X as getTagName, Ct as renderConfiguresStory, wt as renderSupportsComponentInspection };
