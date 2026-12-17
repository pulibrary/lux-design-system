import { T as useLoadingDelay, l as HstSelect, n as HstButton, t as BuiltinIcon } from "./controls-DpdwHd4q-B-vQPCyU.js";
import { withCtx, createTextVNode, defineComponent, watch, withModifiers, Fragment, openBlock, ref, renderList, normalizeStyle, onBeforeUnmount, computed, createElementBlock, createCommentVNode, unref, createBlock, toDisplayString, createElementVNode as createBaseVNode, onMounted, createVNode } from "./b-vue--8DWN1iH.js";
import { r as WorkbenchEmptyState_default } from "./sandbox-shared-BFBQn1_a-CDP6oLZW.js";
import { N as useHistoireSnapshot, j as useHistoireContext } from "./extensions-D4ZHok30-CqHsjBqm.js";
import { D as useCanvasFrameAdmission, L as useCanvasFrameBackground, O as useCanvasFrameLedger, S as openFrameMenu, V as useCanvasStore, _ as isFrameMenuShortcut, a as canvasContentKey, d as clientToCanvas, l as canvasTrackOffsets, n as CanvasReplicaPreview_default, o as canvasContentRect, r as FramePaddingAligners_default, s as canvasFrameBounds, t as CanvasLoadingIndicator_default, u as clampZoom, z as useCanvasFrames } from "./frame-ledger-Cdf1hwQB-QUWYHWhK.js";
import { i as useContextMenu } from "./context-menu-Cw2xQKsM-DgQw5A2B.js";
import { t as WorkbenchLoadingState_default } from "./WorkbenchLoadingState-CWP4B4oj-C_v5DSPq.js";
import { a as getBackgroundStyle } from "./background-CUUIkZVL-DbtEB8gi.js";
import { a as formatMatrixValue, f as useMatrixStore, n as equalMatrixValue, r as filterMatrixValues } from "./matrix-BPPIGW-q-9ZrIs1Rh.js";
import { t as WorkbenchGuideLink_default } from "./WorkbenchGuideLink-COO1XNvp-CG8Eopjt.js";
import { t as useSelection } from "./selection-DkuCiCBn-z-r_Hb66.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/MatrixView-D3ros9Ob.js
/** Adjacent previews retain the same screen-space separation. */
var MATRIX_GAP = 16;
/** Fill row and column tracks in world coordinates while retaining fixed-pixel chrome. */
function layoutMatrixFrames(cells, options) {
	const scale = clampZoom(options.zoom);
	const padding = options.padding ?? 0;
	const sizes = cells.map((cell) => typeof options.size === "function" ? options.size(cell) : options.size);
	const rows = cells.map((cell) => options.rows.findIndex((value) => equalMatrixValue(value, cell.row)));
	const cols = cells.map((cell) => options.cols.findIndex((value) => equalMatrixValue(value, cell.col)));
	const widths = options.cols.map(() => 0);
	const heights = options.rows.map(() => 0);
	sizes.forEach((size, index) => {
		widths[cols[index]] = Math.max(widths[cols[index]], size.width + padding * 2);
		heights[rows[index]] = Math.max(heights[rows[index]], size.height + padding * 2);
	});
	const xs = canvasTrackOffsets(widths, MATRIX_GAP / scale, 128 / scale);
	const ys = canvasTrackOffsets(heights, MATRIX_GAP / scale, 28 / scale);
	return cells.map((cell, index) => {
		const column = cols[index];
		const row = rows[index];
		const x = xs[column];
		const y = ys[row];
		const { width, height } = sizes[index];
		const contentRect = {
			x: x + padding,
			y: y + padding,
			width,
			height
		};
		return {
			id: cell.key,
			storyId: options.storyId,
			variantId: options.variantId,
			x,
			y,
			width: widths[column],
			height: heights[row],
			contentRect,
			runtimeBounds: contentRect
		};
	});
}
/** Include row and column labels once, without artificial scaled outer margins. */
function matrixLayoutBounds(frames) {
	const bounds = canvasFrameBounds(frames);
	return {
		x: 0,
		y: 0,
		width: bounds.x + bounds.width,
		height: bounds.y + bounds.height
	};
}
/** Bind local cell selection to tools without changing canonical SDK selection. */
function watchMatrixFrameSelection(matrix, canvas) {
	let ownedKey = null;
	const stop = watch(() => matrix.selectedCell.value?.key, (key) => {
		ownedKey = key ?? null;
		canvas.selectedFrame = ownedKey;
	}, {
		immediate: true,
		flush: "sync"
	});
	return () => {
		stop();
		if (canvas.selectedFrame === ownedKey) canvas.selectedFrame = null;
	};
}
var MatrixAvailabilityState_default = /* @__PURE__ */ defineComponent({
	__name: "MatrixAvailabilityState",
	props: { failed: { type: Boolean } },
	emits: ["addAxis"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const matrix = useMatrixStore();
		/** Open the custom axis form shared with the inspector. */
		function addAxis() {
			matrix.axisEditor.add();
			emit("addAxis");
		}
		return (_ctx, _cache) => {
			return !unref(matrix).available.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [__props.failed ? (openBlock(), createBlock(WorkbenchEmptyState_default, {
				key: 0,
				flush: "",
				class: "htw:max-w-[52ch] htw:my-6 htw:mx-0",
				icon: "warning-alt",
				title: "Could not read prop axes"
			}, {
				default: withCtx(() => [..._cache[1] || (_cache[1] = [createTextVNode(" Story runtime failed before prop values could be read. ", -1)])]),
				_: 1
			})) : !unref(matrix).metadataReady.value ? (openBlock(), createBlock(WorkbenchLoadingState_default, {
				key: 1,
				flush: "",
				class: "htw:max-w-[52ch] htw:my-6 htw:mx-0",
				title: "Reading prop axes"
			})) : (openBlock(), createBlock(WorkbenchEmptyState_default, {
				key: 2,
				flush: "",
				class: "htw:max-w-[52ch] htw:my-6 htw:mx-0",
				icon: "data-table",
				title: "Matrix needs two prop axes"
			}, {
				actions: withCtx(() => [createVNode(unref(HstButton), {
					class: "htw:pointer-events-auto",
					color: "flat",
					tone: "accent",
					type: "button",
					onPointerdown: _cache[0] || (_cache[0] = withModifiers(() => {}, ["stop"])),
					onClick: addAxis
				}, {
					default: withCtx(() => [createVNode(unref(BuiltinIcon), {
						icon: "add",
						size: 16
					}), _cache[4] || (_cache[4] = createTextVNode(" Add custom axis ", -1))]),
					_: 1
				}), createVNode(WorkbenchGuideLink_default, {
					class: "htw:pointer-events-auto",
					href: "https://histoire.dev/guide/ui-matrix.html",
					label: "Matrix guide"
				})]),
				default: withCtx(() => [
					unref(matrix).usableAxes.value.length ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
						_cache[2] || (_cache[2] = createTextVNode(" Only ", -1)),
						createBaseVNode("code", null, toDisplayString(unref(matrix).usableAxes.value[0].name), 1),
						_cache[3] || (_cache[3] = createTextVNode(" has at least two known values. ", -1))
					], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createTextVNode(" No prop has at least two known values. Boolean and numeric props are detected automatically. ")], 64)),
					_cache[5] || (_cache[5] = createTextVNode(" Add a custom axis with your own values, or declare them in ", -1)),
					_cache[6] || (_cache[6] = createBaseVNode("code", null, "Story matrix.axes", -1)),
					_cache[7] || (_cache[7] = createTextVNode(". ", -1))
				]),
				_: 1
			}))], 64)) : !unref(matrix).cells.value.length ? (openBlock(), createBlock(WorkbenchEmptyState_default, {
				key: 1,
				flush: "",
				class: "htw:max-w-[52ch] htw:my-6 htw:mx-0",
				icon: "data-table",
				title: "No values selected"
			}, {
				default: withCtx(() => [..._cache[8] || (_cache[8] = [createTextVNode(" Enable row and column values in Props. ", -1)])]),
				_: 1
			})) : createCommentVNode("", true);
		};
	}
});
var MatrixAxisBar_default = /* @__PURE__ */ defineComponent({
	__name: "MatrixAxisBar",
	emits: ["axes"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const matrix = useMatrixStore();
		/** Axis controls publish optional URL intent through standalone parent. */
		function select(dimension, value) {
			matrix.selectAxes(dimension === "rows" ? value : matrix.rows.value, dimension === "cols" ? value : matrix.cols.value);
			emit("axes", {
				rows: matrix.rows.value,
				cols: matrix.cols.value
			});
		}
		/** Swapping preserves value filters attached to exact axis names. */
		function swap() {
			matrix.swapAxes();
			emit("axes", {
				rows: matrix.rows.value,
				cols: matrix.cols.value
			});
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: "htw:flex htw:items-center htw:gap-3 htw:min-w-0 htw:h-9 htw:text-muted htw:text-[11px]",
				onPointerdown: _cache[2] || (_cache[2] = withModifiers(() => {}, ["stop"])),
				onWheel: _cache[3] || (_cache[3] = withModifiers(() => {}, ["stop"]))
			}, [
				createVNode(unref(HstSelect), {
					class: "htw:flex-[0_1_200px] htw:min-w-[160px] htw:[--histoire-control-wrapper-padding:0px] htw:[--histoire-control-margin:0px]",
					title: "Rows",
					layout: "horizontal",
					"model-value": unref(matrix).rows.value,
					options: unref(matrix).usableAxes.value.map((axis) => ({
						value: axis.name,
						label: axis.name,
						disabled: axis.name === unref(matrix).cols.value
					})),
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => select("rows", $event))
				}, null, 8, ["model-value", "options"]),
				createVNode(unref(HstButton), {
					class: "htw:[--histoire-icon-button-size:28px]",
					"icon-only": "",
					color: "flat",
					type: "button",
					"aria-label": "Swap matrix axes",
					onClick: swap
				}, {
					default: withCtx(() => [createVNode(unref(BuiltinIcon), {
						icon: "arrows-horizontal",
						size: 16
					})]),
					_: 1
				}),
				createVNode(unref(HstSelect), {
					class: "htw:flex-[0_1_200px] htw:min-w-[160px] htw:[--histoire-control-wrapper-padding:0px] htw:[--histoire-control-margin:0px]",
					title: "Columns",
					layout: "horizontal",
					"model-value": unref(matrix).cols.value,
					options: unref(matrix).usableAxes.value.map((axis) => ({
						value: axis.name,
						label: axis.name,
						disabled: axis.name === unref(matrix).rows.value
					})),
					"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => select("cols", $event))
				}, null, 8, ["model-value", "options"])
			], 32);
		};
	}
});
/** Bind exact base preset ownership while geometry-only updates retain its document. */
function watchMatrixFrameRegistration(options) {
	let unregister = () => {};
	const stopTarget = watch(() => JSON.stringify([
		options.getFrame().id,
		options.getFrame().storyId,
		options.getVariantId()
	]), () => {
		options.onTargetChange();
		unregister();
		const frame = options.getFrame();
		unregister = options.registry.registerFrame({
			id: frame.id,
			storyId: frame.storyId,
			variantId: options.getVariantId(),
			rect: frame.contentRect,
			fitBounds: options.getFitBounds,
			propsOverride: options.getPropsOverride?.()
		});
	}, {
		immediate: true,
		flush: "sync"
	});
	const stopGeometry = watch(options.getFrame, (frame) => {
		const entry = options.registry.getFrame(frame.id);
		if (entry) entry.rect = frame.contentRect;
	}, { flush: "sync" });
	const stopProps = watch(() => options.getPropsOverride?.(), (value) => {
		const entry = options.registry.getFrame(options.getFrame().id);
		if (entry) entry.propsOverride = value;
	}, {
		deep: true,
		flush: "sync"
	});
	return () => {
		stopTarget();
		stopGeometry();
		stopProps();
		unregister();
	};
}
var _hoisted_1$1 = ["data-frame-id", "data-selected"];
var _hoisted_2$1 = ["aria-label", "aria-pressed"];
var _hoisted_3$1 = {
	key: 1,
	class: "htw:absolute htw:inset-0 htw:grid htw:[place-content:center] htw:gap-2 htw:p-3 htw:text-muted htw:bg-input htw:text-[11px] htw:text-center htw:pointer-events-none"
};
var _hoisted_4 = {
	key: 2,
	class: "histoire-matrix-cell-loading htw:absolute htw:inset-0 htw:grid htw:[place-content:center] htw:gap-2 htw:p-3 htw:text-muted htw:bg-input htw:text-[11px] htw:text-center htw:pointer-events-none",
	role: "status",
	"aria-label": "Loading variant"
};
var _hoisted_5 = {
	key: 3,
	class: "htw:absolute htw:inset-0 htw:grid htw:[place-content:center] htw:gap-2 htw:p-3 htw:text-muted htw:bg-input htw:text-[11px] htw:text-center htw:pointer-events-none htw:text-danger htw:bg-danger-soft",
	role: "alert"
};
var MatrixCell_default = /* @__PURE__ */ defineComponent({
	__name: "MatrixCell",
	props: {
		cell: {},
		frame: {},
		fitBounds: { type: Function },
		live: { type: Boolean },
		variantId: {},
		previewBase: {},
		padding: {},
		fixedSize: { type: Boolean }
	},
	setup(__props) {
		const props = __props;
		const canvas = useCanvasStore();
		const background = useCanvasFrameBackground(() => props.frame.id);
		const registry = useCanvasFrames();
		const matrix = useMatrixStore();
		const menu = useContextMenu();
		const preview = ref();
		const status = ref("loading");
		const loadingVisible = useLoadingDelay(() => status.value === "loading", () => props.frame.id);
		const error = ref();
		const position = computed(() => ({
			left: `${props.frame.x * canvas.effectiveZoom + canvas.panOffset.x}px`,
			top: `${props.frame.y * canvas.effectiveZoom + canvas.panOffset.y}px`,
			width: `${props.frame.width * canvas.effectiveZoom}px`,
			height: `${props.frame.height * canvas.effectiveZoom}px`
		}));
		const gutter = computed(() => props.padding ?? 0);
		/** Variant bounds inside the gutter; measuring and comments target these. */
		const inner = computed(() => props.frame.contentRect);
		const contentStyle = computed(() => ({
			width: `${inner.value.width}px`,
			height: `${inner.value.height}px`,
			transform: `translate(${gutter.value * canvas.effectiveZoom}px, ${gutter.value * canvas.effectiveZoom}px) scale(${canvas.effectiveZoom})`
		}));
		let releaseSource = () => {};
		const unregister = watchMatrixFrameRegistration({
			registry,
			getFrame: () => props.frame,
			getFitBounds: (zoom) => props.fitBounds?.(zoom) ?? props.frame,
			getVariantId: () => props.variantId,
			getPropsOverride: () => props.cell.props,
			onTargetChange: () => {
				releaseSource();
				releaseSource = () => {};
				status.value = "loading";
				error.value = void 0;
			}
		});
		/** Only ready admitted documents offer framework-generated source for copying. */
		watch([() => props.live, status], ([live, value]) => {
			releaseSource();
			releaseSource = live && value === "ready" ? matrix.registerSource(props.cell.key, async () => {
				if (!preview.value) throw new Error("Selected matrix cell is not ready");
				return preview.value.getSource();
			}) : () => {};
		});
		/** Passive errors stay within this cell instead of changing canonical inspector. */
		function updateStatus(value, detail) {
			status.value = value;
			error.value = detail;
		}
		/** Native menu keys use same target capture as ordinary canvas frame chrome. */
		function onKeyDown(event) {
			if (!isFrameMenuShortcut(event)) return;
			openMenu(event);
		}
		/** Matrix menus preserve local and canonical selection while retaining cell props. */
		function openMenu(event) {
			openFrameMenu(menu, event, {
				storyId: props.frame.storyId,
				variantId: props.variantId,
				frameKey: props.frame.id
			});
		}
		onBeforeUnmount(() => {
			releaseSource();
			unregister();
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("section", {
				class: "histoire-matrix-cell htw:absolute htw:overflow-hidden htw:border htw:border-solid htw:border-border htw:rounded-[7px] htw:bg-white htw:pointer-events-auto htw:data-[selected=true]:outline-2 htw:data-[selected=true]:outline-solid htw:data-[selected=true]:outline-accent htw:data-[selected=true]:-outline-offset-1",
				style: normalizeStyle({
					...position.value,
					...unref(getBackgroundStyle)(unref(background))
				}),
				"data-frame-id": __props.frame.id,
				"data-selected": unref(matrix).selectedCell.value?.key === __props.cell.key,
				onContextmenu: openMenu
			}, [
				createBaseVNode("div", {
					class: "histoire-matrix-cell-content htw:origin-top-left",
					style: normalizeStyle(contentStyle.value)
				}, [__props.live ? (openBlock(), createBlock(CanvasReplicaPreview_default, {
					key: __props.variantId,
					ref_key: "preview",
					ref: preview,
					"frame-id": __props.frame.id,
					"story-id": __props.frame.storyId,
					"variant-id": __props.variantId,
					"preview-base": __props.previewBase,
					"props-override": __props.cell.props,
					"declared-size": __props.fixedSize ? {
						width: inner.value.width,
						height: inner.value.height
					} : void 0,
					onStatus: updateStatus
				}, null, 8, [
					"frame-id",
					"story-id",
					"variant-id",
					"preview-base",
					"props-override",
					"declared-size"
				])) : createCommentVNode("", true)], 4),
				gutter.value > 0 ? (openBlock(), createBlock(FramePaddingAligners_default, {
					key: 0,
					width: inner.value.width * unref(canvas).effectiveZoom,
					height: inner.value.height * unref(canvas).effectiveZoom,
					padding: gutter.value * unref(canvas).effectiveZoom,
					background: unref(background)
				}, null, 8, [
					"width",
					"height",
					"padding",
					"background"
				])) : createCommentVNode("", true),
				createBaseVNode("button", {
					class: "histoire-matrix-cell-select htw:absolute htw:inset-0 htw:w-full htw:m-0 htw:p-0 htw:border-0 htw:rounded-[inherit] htw:bg-transparent htw:cursor-pointer htw:[appearance:none] htw:focus-visible:outline-2 htw:focus-visible:outline-solid htw:focus-visible:outline-accent htw:focus-visible:-outline-offset-[3px]",
					type: "button",
					"aria-label": `Select matrix cell ${unref(formatMatrixValue)(__props.cell.row)} · ${unref(formatMatrixValue)(__props.cell.col)}`,
					"aria-pressed": unref(matrix).selectedCell.value?.key === __props.cell.key,
					onClick: _cache[0] || (_cache[0] = ($event) => unref(matrix).selectCell(__props.cell.key)),
					onKeydown: onKeyDown
				}, null, 40, _hoisted_2$1),
				!__props.live ? (openBlock(), createElementBlock("span", _hoisted_3$1, "Not rendered")) : unref(loadingVisible) ? (openBlock(), createElementBlock("div", _hoisted_4, [createVNode(CanvasLoadingIndicator_default)])) : status.value === "error" ? (openBlock(), createElementBlock("div", _hoisted_5, [createBaseVNode("span", null, toDisplayString(error.value instanceof Error ? error.value.message : "Variant unavailable"), 1), createVNode(unref(HstButton), {
					class: "htw:py-[3px] htw:px-2 htw:text-inherit htw:pointer-events-auto",
					color: "default",
					type: "button",
					onClick: _cache[1] || (_cache[1] = ($event) => preview.value?.retry())
				}, {
					default: withCtx(() => [..._cache[2] || (_cache[2] = [createTextVNode(" Retry ", -1)])]),
					_: 1
				})])) : createCommentVNode("", true)
			], 44, _hoisted_1$1);
		};
	}
});
var _hoisted_1 = { class: "htw:absolute htw:inset-0 htw:pointer-events-none" };
var _hoisted_2 = {
	key: 0,
	class: "histoire-matrix-axis-position htw:absolute htw:inset-x-[var(--histoire-canvas-info-inset)_calc(var(--histoire-canvas-inspector-reserve)_+_var(--histoire-canvas-info-inset))] htw:top-[128px] htw:z-[15] htw:pointer-events-auto htw:@container/matrix-axis"
};
var _hoisted_3 = {
	key: 1,
	class: "htw:absolute htw:inset-[184px_calc(var(--histoire-canvas-inspector-reserve)_+_var(--histoire-canvas-info-inset))_24px_var(--histoire-canvas-info-inset)] htw:grid htw:place-items-center htw:overflow-auto"
};
var MatrixView_default = /* @__PURE__ */ defineComponent({
	__name: "MatrixView",
	props: {
		rows: {},
		cols: {},
		size: {},
		padding: {},
		previewBase: {},
		contentInsets: {},
		uiHidden: { type: Boolean },
		discoveryFailed: { type: Boolean }
	},
	emits: [
		"axes",
		"error",
		"addAxis"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const canvas = useCanvasStore();
		const matrix = useMatrixStore();
		watch(matrix.axisRevision, () => emit("axes", {
			rows: matrix.rows.value,
			cols: matrix.cols.value
		}), { flush: "post" });
		onBeforeUnmount(watchMatrixFrameSelection(matrix, canvas));
		const context = useHistoireContext();
		const snapshot = useHistoireSnapshot();
		const { story, variant } = useSelection();
		const baseVariant = computed(() => variant.value?.id ?? story.value?.variants[0]?.id);
		const rowValues = computed(() => matrix.rowAxis.value ? filterMatrixValues(matrix.rowAxis.value, matrix.rowValues.value) : []);
		const colValues = computed(() => matrix.colAxis.value ? filterMatrixValues(matrix.colAxis.value, matrix.colValues.value) : []);
		/** Matrix projections share a variant and measure their own content in Auto fit. */
		function cellSize(cell) {
			const target = {
				storyId: story.value?.id ?? "",
				variantId: baseVariant.value ?? ""
			};
			return (canvas.autoFitContent ? canvas.contentSizes.get(cell.key, canvasContentKey(snapshot.value, target, cell.props)) : void 0) ?? props.size;
		}
		const gutter = computed(() => props.padding ?? 0);
		/** Rendering and selection share fixed-pixel matrix gutter/gap calculations. */
		function layoutFrames(zoom = canvas.effectiveZoom) {
			return layoutMatrixFrames(matrix.cells.value, {
				storyId: story.value?.id ?? "",
				variantId: baseVariant.value ?? "",
				rows: rowValues.value,
				cols: colValues.value,
				size: cellSize,
				padding: gutter.value,
				zoom
			});
		}
		const frames = computed(() => layoutFrames());
		const topInset = computed(() => Math.max(props.uiHidden ? 28 : 184, props.contentInsets?.topInset ?? 0));
		const insets = computed(() => ({
			topInset: topInset.value,
			bottomInset: props.contentInsets?.bottomInset ?? 0
		}));
		const ledger = useCanvasFrameLedger();
		const live = useCanvasFrameAdmission({
			frames: () => frames.value,
			viewport: () => {
				const content = canvasContentRect(canvas.viewport, {
					inspectorWidth: canvas.inspectorWidth,
					...insets.value
				});
				return {
					...clientToCanvas(content, canvas.effectiveZoom, canvas.panOffset),
					width: content.width / canvas.effectiveZoom,
					height: content.height / canvas.effectiveZoom
				};
			},
			budget: () => ledger.available.value,
			selected: () => matrix.selectedCell.value?.key ?? null,
			moving: () => canvas.panning,
			context: () => JSON.stringify([
				story.value?.id,
				baseVariant.value,
				matrix.cells.value.map((cell) => cell.key),
				props.size.width,
				props.size.height,
				canvas.viewport.width,
				canvas.viewport.height,
				canvas.inspectorWidth
			])
		});
		const rowPosition = computed(() => {
			if (!frames.value.length) return [];
			return rowValues.value.map((value, index) => {
				const frame = frames.value[index * colValues.value.length];
				return {
					value,
					style: {
						top: `${(frame.y + frame.height / 2) * canvas.effectiveZoom + canvas.panOffset.y}px`,
						left: `${canvas.panOffset.x}px`,
						width: `128px`
					}
				};
			});
		});
		const colPosition = computed(() => {
			if (!frames.value.length) return [];
			return colValues.value.map((value, index) => {
				const frame = frames.value[index];
				return {
					value,
					style: {
						top: `${frame.y * canvas.effectiveZoom + canvas.panOffset.y - 28}px`,
						left: `${frame.x * canvas.effectiveZoom + canvas.panOffset.x}px`,
						width: `${frame.width * canvas.effectiveZoom}px`
					}
				};
			});
		});
		/** Fit calculation uses same logical coordinate system and inspector reserve. */
		function geometry() {
			canvas.setGeometry(canvas.viewport, matrixLayoutBounds(frames.value), canvas.inspectorWidth, insets.value);
		}
		watch([
			frames,
			() => canvas.viewport.width,
			() => canvas.viewport.height,
			() => canvas.inspectorWidth,
			insets
		], geometry, { immediate: true });
		onMounted(() => {
			try {
				const window = context.root.value?.ownerDocument.defaultView;
				if (window) matrix.restore(window.localStorage);
			} catch {}
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [!__props.uiHidden && unref(matrix).available.value ? (openBlock(), createElementBlock("div", _hoisted_2, [createVNode(MatrixAxisBar_default, { onAxes: _cache[0] || (_cache[0] = ($event) => emit("axes", $event)) })])) : createCommentVNode("", true), !__props.uiHidden && (!unref(matrix).available.value || !unref(matrix).cells.value.length) ? (openBlock(), createElementBlock("div", _hoisted_3, [createVNode(MatrixAvailabilityState_default, {
				failed: __props.discoveryFailed,
				onAddAxis: _cache[1] || (_cache[1] = ($event) => emit("addAxis"))
			}, null, 8, ["failed"])])) : (openBlock(), createElementBlock("div", {
				key: 2,
				class: "histoire-matrix-board htw:absolute htw:inset-0 htw:overflow-hidden",
				style: normalizeStyle({ top: `${topInset.value}px` })
			}, [createBaseVNode("div", {
				class: "htw:absolute htw:inset-0",
				style: normalizeStyle({ top: `${-topInset.value}px` })
			}, [
				(openBlock(true), createElementBlock(Fragment, null, renderList(rowPosition.value, (position, index) => {
					return openBlock(), createElementBlock("span", {
						key: index,
						class: "htw:absolute htw:overflow-hidden htw:text-muted htw:font-mono htw:text-[11px] htw:whitespace-nowrap htw:text-ellipsis htw:[transform:translateY(-50%)] htw:pe-3",
						style: normalizeStyle(position.style)
					}, toDisplayString(unref(matrix).rows.value) + "=" + toDisplayString(JSON.stringify(position.value)), 5);
				}), 128)),
				(openBlock(true), createElementBlock(Fragment, null, renderList(colPosition.value, (position, index) => {
					return openBlock(), createElementBlock("span", {
						key: index,
						class: "htw:absolute htw:overflow-hidden htw:text-muted htw:font-mono htw:text-[11px] htw:whitespace-nowrap htw:text-ellipsis htw:text-center",
						style: normalizeStyle(position.style)
					}, toDisplayString(unref(matrix).cols.value) + "=" + toDisplayString(JSON.stringify(position.value)), 5);
				}), 128)),
				(openBlock(true), createElementBlock(Fragment, null, renderList(unref(matrix).cells.value, (cell, index) => {
					return openBlock(), createBlock(MatrixCell_default, {
						key: cell.key,
						cell,
						frame: frames.value[index],
						"fit-bounds": (zoom) => layoutFrames(zoom)[index],
						live: unref(live).has(cell.key),
						"variant-id": baseVariant.value ?? "",
						"preview-base": __props.previewBase,
						padding: gutter.value,
						"fixed-size": !!unref(canvas).frameSizeFromCode
					}, null, 8, [
						"cell",
						"frame",
						"fit-bounds",
						"live",
						"variant-id",
						"preview-base",
						"padding",
						"fixed-size"
					]);
				}), 128))
			], 4)], 4))]);
		};
	}
});
//#endregion
export { MatrixView_default as default };
