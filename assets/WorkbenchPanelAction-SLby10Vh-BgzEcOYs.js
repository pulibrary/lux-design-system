import { n as HstButton, t as BuiltinIcon, w as useHistoireControls } from "./controls-DpdwHd4q-B-vQPCyU.js";
import { withCtx, createTextVNode, defineComponent, provide, watch, renderSlot, withModifiers, Fragment, withDirectives, openBlock, vShow, ref, Teleport, onBeforeUnmount, computed, inject, mergeProps, createElementBlock, normalizeClass, createCommentVNode, unref, createBlock, shallowRef, toDisplayString, nextTick, onMounted, createVNode } from "./b-vue--8DWN1iH.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/BasePopover-B3Y5H1gd.js
/** Native enabled rows belonging to this menu, excluding nested or hidden menus. */
function menuItems(menu) {
	return [...menu.querySelectorAll("[role=\"menuitem\"], [role=\"menuitemcheckbox\"], [role=\"menuitemradio\"]")].filter((item) => item.closest("[role=\"menu\"]") === menu && !item.matches(":disabled, [aria-disabled=\"true\"]") && !item.closest("[hidden], [inert], [aria-hidden=\"true\"]"));
}
/** Shared menu movement; Escape remains owned by the enclosing popover or controller. */
function useMenuKeyboard(options) {
	const focusLast = ref(false);
	/** Arrow opening selects the corresponding enabled edge. */
	function openMenu(event) {
		if (event.defaultPrevented || !["ArrowDown", "ArrowUp"].includes(event.key)) return;
		event.preventDefault();
		event.stopPropagation();
		focusLast.value = event.key === "ArrowUp";
		if (options.open) options.open.value = true;
	}
	/** Move only within this menu; nested menus retain their own keyboard ownership. */
	function navigate(event) {
		if (event.defaultPrevented) return;
		const currentTarget = event.currentTarget;
		const menu = currentTarget.closest("[role=\"menu\"]") ?? currentTarget;
		if (event.key === "Tab") {
			if (options.tab === "bubble") return;
			options.close?.();
			if (options.open) options.open.value = false;
			if (options.tab !== "native") {
				event.preventDefault();
				options.anchor?.()?.focus();
			}
			event.stopPropagation();
			return;
		}
		if (event.target.closest("[role=\"menu\"]") !== menu) return;
		if (![
			"ArrowDown",
			"ArrowUp",
			"Home",
			"End"
		].includes(event.key)) return;
		const rows = menuItems(menu);
		if (!rows.length) return;
		const current = rows.indexOf(menu.ownerDocument.activeElement);
		let next = current < 0 ? event.key === "ArrowDown" ? 0 : rows.length - 1 : (current + (event.key === "ArrowDown" ? 1 : -1) + rows.length) % rows.length;
		if (event.key === "Home") next = 0;
		else if (event.key === "End") next = rows.length - 1;
		event.preventDefault();
		event.stopPropagation();
		rows[next].focus();
	}
	return {
		focusLast,
		openMenu,
		navigate
	};
}
/** Local overlay ownership, independent of marketplace navigation state. */
var popoverOverlayKey = Symbol("popover-overlay");
/** Keep descendant popovers inside a native dialog's top layer. */
function providePopoverOverlay(target) {
	provide(popoverOverlayKey, target);
}
/** Resolve local surface, then HistoireProvider's shared controls overlay. */
function usePopoverOverlay() {
	const target = inject(popoverOverlayKey, void 0);
	const controls = useHistoireControls();
	return computed(() => target?.value ?? controls?.overlay.value ?? "body");
}
/** Reserve surface chrome on its logical end without mutating caller geometry. */
function reservePopoverInlineEnd(bounds, width, direction) {
	return direction === "rtl" ? {
		...bounds,
		left: Math.min(bounds.right, bounds.left + width)
	} : {
		...bounds,
		right: Math.max(bounds.left, bounds.right - width)
	};
}
/** Clamp a floating panel to both surface and browser bounds, opening above when it fits better. */
function positionPopover(anchor, bounds, viewport, desiredWidth, placement = {}) {
	const leftEdge = Math.max(8, bounds.left + 8);
	const rightEdge = Math.max(leftEdge + 1, Math.min(viewport.width - 8, bounds.right - 8));
	const topEdge = Math.max(8, bounds.top + 8);
	const bottomEdge = Math.max(topEdge + 1, Math.min(viewport.height - 8, bounds.bottom - 8));
	const width = Math.min(desiredWidth, rightEdge - leftEdge);
	const preferred = placement.align === "start" ? anchor.left : anchor.left + anchor.width / 2 - width / 2;
	const left = Math.max(leftEdge, Math.min(preferred, rightEdge - width));
	const below = bottomEdge - anchor.bottom - 6;
	const above = anchor.top - 6 - topEdge;
	const height = placement.height;
	const fitsAbove = height !== void 0 && height <= above;
	const fitsBelow = height === void 0 || height <= below;
	const openAbove = placement.side === "top" ? fitsAbove || !fitsBelow && above > below : !fitsBelow && above > below;
	if (height !== void 0 && openAbove) return {
		left,
		top: Math.max(topEdge, anchor.top - 6 - height),
		width,
		maxHeight: Math.max(1, above)
	};
	const top = Math.max(topEdge, Math.min(anchor.bottom + 6, bottomEdge - 40));
	return {
		left,
		top,
		width,
		maxHeight: Math.max(1, bottomEdge - top)
	};
}
/** Provider-local overlay chain; no document-global active panel. */
var popoverScopeKey = Symbol("PopoverScope");
/** Create a scope before its panel mounts, allowing persistent slot children. */
function createPopoverScope(parent) {
	return {
		parent,
		depth: (parent?.depth ?? -1) + 1,
		children: /* @__PURE__ */ new Set(),
		opened: () => false,
		anchor: () => null,
		contains: () => false,
		close: () => {}
	};
}
/** Dismiss descendants before their parent hides, preserving mounted control state. */
function closePopoverChildren(scope) {
	for (const child of scope.children) {
		closePopoverChildren(child);
		if (child.opened()) child.close();
	}
}
/** Parent handlers defer keyboard dismissal to deepest active descendant. */
function deepestOpenPopover(scope) {
	let deepest = scope;
	for (const child of scope.children) {
		const candidate = deepestOpenPopover(child);
		if (candidate.opened() && candidate.depth > deepest.depth) deepest = candidate;
	}
	return deepest;
}
var _hoisted_1$1 = ["role", "aria-label"];
var BasePopover_default = /* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "BasePopover",
	props: {
		open: { type: Boolean },
		anchor: {},
		label: {},
		role: { default: "dialog" },
		width: { default: 280 },
		overlayTarget: {},
		bounds: {},
		persistent: { type: Boolean },
		scope: {},
		focusLast: { type: Boolean },
		align: {},
		side: {}
	},
	emits: ["update:open"],
	setup(__props, { expose: __expose, emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const overlay = usePopoverOverlay();
		const injected = inject(popoverScopeKey, void 0);
		const parent = props.scope ? props.scope.parent : injected;
		const scope = props.scope ?? createPopoverScope(parent);
		provide(popoverScopeKey, scope);
		const panel = ref(null);
		const position = ref({
			left: 0,
			top: 0,
			width: props.width,
			maxHeight: 400
		});
		let observer;
		let active = true;
		let shown = props.open;
		let version = 0;
		let documentOwner;
		scope.opened = () => active && shown;
		scope.anchor = () => props.anchor;
		scope.contains = (target) => Boolean(props.anchor?.contains(target) || panel.value?.contains(target) || [...scope.children].some((child) => child.opened() && child.contains(target)));
		scope.close = close;
		/** Explicit dismissal alone restores trigger; pointer dismissal leaves native focus. */
		function close(restore = false) {
			if (!shown) return;
			shown = false;
			version++;
			closePopoverChildren(scope);
			emit("update:open", false);
			if (restore && props.anchor?.isConnected) props.anchor.focus({ preventScroll: true });
		}
		/** Reposition after resizing, scrolling, or moving a trigger between hosts. */
		function place() {
			if (!active || !shown || !props.anchor) return;
			const view = props.anchor.ownerDocument.defaultView;
			if (!view) return;
			const bounds = typeof props.bounds === "function" ? props.bounds() : props.bounds;
			position.value = positionPopover(props.anchor.getBoundingClientRect(), bounds ?? {
				left: 0,
				top: 0,
				right: view.innerWidth,
				bottom: view.innerHeight
			}, {
				width: view.innerWidth,
				height: view.innerHeight
			}, props.width, {
				height: panel.value?.scrollHeight,
				align: props.align,
				side: props.side
			});
		}
		/** Descendant portal clicks remain inside this logical overlay chain. */
		function outside(event) {
			if (shown && !scope.contains(event.target)) close();
		}
		/** Only deepest focused panel handles Escape, without touching another toolbar. */
		function keyboard(event) {
			if (!shown || event.defaultPrevented || event.key !== "Escape" || !scope.contains(event.target)) return;
			event.preventDefault();
			event.stopPropagation();
			deepestOpenPopover(scope).close(true);
		}
		watch(() => props.open, async (value) => {
			shown = value;
			const current = ++version;
			if (!value) {
				closePopoverChildren(scope);
				return;
			}
			await nextTick();
			if (!active || !shown || current !== version) return;
			place();
			const controls = props.role === "menu" && panel.value ? menuItems(panel.value) : [...panel.value?.querySelectorAll("button:not(:disabled), input:not(:disabled), select:not(:disabled), [tabindex=\"0\"]") ?? []];
			(controls[props.focusLast ? controls.length - 1 : 0] ?? panel.value)?.focus({ preventScroll: true });
		}, { immediate: true });
		watch([() => typeof props.bounds === "function" ? props.bounds() : props.bounds, () => props.anchor], place, {
			deep: true,
			flush: "post"
		});
		const content = typeof MutationObserver === "undefined" ? void 0 : new MutationObserver(place);
		watch(panel, (element) => {
			content?.disconnect();
			if (element) content?.observe(element, {
				childList: true,
				subtree: true
			});
		}, { flush: "post" });
		watch(() => props.anchor, (anchor, previous) => {
			if (previous) observer?.unobserve(previous);
			if (anchor) observer?.observe(anchor);
		});
		onMounted(() => {
			parent?.children.add(scope);
			documentOwner = props.anchor?.ownerDocument ?? panel.value?.ownerDocument ?? document;
			documentOwner.addEventListener("pointerdown", outside, true);
			documentOwner.addEventListener("keydown", keyboard, true);
			documentOwner.addEventListener("scroll", place, true);
			documentOwner.defaultView?.addEventListener("resize", place);
			observer = new ResizeObserver(place);
			if (props.anchor) observer.observe(props.anchor);
		});
		onBeforeUnmount(() => {
			active = false;
			shown = false;
			version++;
			closePopoverChildren(scope);
			parent?.children.delete(scope);
			documentOwner?.removeEventListener("pointerdown", outside, true);
			documentOwner?.removeEventListener("keydown", keyboard, true);
			documentOwner?.removeEventListener("scroll", place, true);
			documentOwner?.defaultView?.removeEventListener("resize", place);
			observer?.disconnect();
			content?.disconnect();
		});
		__expose({
			panel,
			close,
			place
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(Teleport, { to: __props.overlayTarget ?? unref(overlay) }, [__props.persistent || __props.open ? withDirectives((openBlock(), createElementBlock("div", mergeProps({
				key: 0,
				ref_key: "panel",
				ref: panel
			}, _ctx.$attrs, {
				class: ["histoire-base-popover histoire-control-popover htw:fixed htw:box-border htw:max-w-[calc(100vw-16px)]", { "htw:menu-rows": __props.role === "menu" }],
				role: __props.role,
				"aria-label": __props.label,
				tabindex: "-1",
				style: {
					left: `${position.value.left}px`,
					top: `${position.value.top}px`,
					width: `${position.value.width}px`,
					maxHeight: `${position.value.maxHeight}px`,
					zIndex: 50 + unref(scope).depth
				},
				onWheel: _cache[0] || (_cache[0] = withModifiers(() => {}, ["stop"])),
				onPointerdown: _cache[1] || (_cache[1] = withModifiers(() => {}, ["stop"]))
			}), [renderSlot(_ctx.$slots, "default", { close })], 16, _hoisted_1$1)), [[vShow, __props.open]]) : createCommentVNode("", true)], 8, ["to"]);
		};
	}
});
//#endregion
//#region node_modules/@histoire/app/dist/bundled/chunks/extensions-DY0LLiE_.js
/** Extension host of the nearest workbench; nested selected-frame providers reuse it. */
var extensionHostKey = Symbol("histoire-extension-host");
/** Configured plugin entries handed from the standalone bootstrap to the workbench. */
var workbenchPluginsKey = Symbol("histoire-workbench-plugins");
/**
* Provides the workbench extension host to descendants.
* @param host Host owned by the calling workbench.
*/
function provideExtensionHost(host) {
	provide(extensionHostKey, host);
}
/**
* Extension host of the nearest workbench: registry, scoped contexts and action runner.
* @throws {Error} Outside a workbench.
*/
function useExtensionHost() {
	const host = inject(extensionHostKey, null);
	if (!host) throw new Error("Histoire workbench extension host is required");
	return host;
}
/**
* Extension host of the nearest workbench, or `undefined` for parts mounted without one
* (native hosts that do not provide a host, isolated tests).
*/
function useOptionalExtensionHost() {
	return inject(extensionHostKey, void 0);
}
/**
* Hands configured plugin entries to every workbench of `app`.
* @param app Standalone application.
* @param entries Manifest entries in config order.
*/
function provideWorkbenchPlugins(app, entries) {
	app.provide(workbenchPluginsKey, entries);
}
/** Configured plugin entries; empty when the bootstrap provided none. */
function injectWorkbenchPlugins() {
	return inject(workbenchPluginsKey, []);
}
//#endregion
//#region node_modules/@histoire/app/dist/bundled/chunks/WorkbenchPanelAction-SLby10Vh.js
var _hoisted_1 = { class: "htw:inline-flex htw:flex-none htw:gap-px htw:[--histoire-icon-button-size:var(--histoire-control-height,34px)]" };
var WorkbenchPanelAction_default = /* @__PURE__ */ defineComponent({
	__name: "WorkbenchPanelAction",
	props: {
		icon: {},
		label: {},
		disabled: { type: Boolean },
		menuDisabled: {
			type: Boolean,
			default: void 0
		},
		menuLabel: {},
		menuWidth: {}
	},
	emits: ["click"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const open = ref(false);
		const chevron = shallowRef(null);
		const anchor = computed(() => chevron.value?.element ?? null);
		const resolvedMenuLabel = computed(() => props.menuLabel ?? `${props.label} options`);
		/** Dismiss options menu after an item runs. */
		function close() {
			open.value = false;
		}
		const { focusLast, openMenu, navigate } = useMenuKeyboard({
			open,
			anchor: () => anchor.value
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [createVNode(unref(HstButton), {
				color: "primary",
				type: "button",
				class: normalizeClass(["htw:box-border htw:h-control htw:py-0 htw:px-2.5 htw:font-[750] htw:whitespace-nowrap", { "htw:rounded-e-none": _ctx.$slots.menu }]),
				disabled: __props.disabled,
				onClick: _cache[0] || (_cache[0] = ($event) => emit("click", $event))
			}, {
				default: withCtx(() => [createVNode(unref(BuiltinIcon), {
					icon: __props.icon,
					size: 16
				}, null, 8, ["icon"]), createTextVNode(toDisplayString(__props.label), 1)]),
				_: 1
			}, 8, ["class", "disabled"]), _ctx.$slots.menu ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createVNode(unref(HstButton), {
				ref_key: "chevron",
				ref: chevron,
				color: "primary",
				type: "button",
				class: "htw:rounded-s-none",
				"icon-only": "",
				"aria-label": resolvedMenuLabel.value,
				"aria-haspopup": "menu",
				"aria-expanded": open.value,
				disabled: __props.menuDisabled ?? __props.disabled,
				onClick: _cache[1] || (_cache[1] = ($event) => {
					focusLast.value = false;
					open.value = !open.value;
				}),
				onKeydown: unref(openMenu)
			}, {
				default: withCtx(() => [createVNode(unref(BuiltinIcon), {
					icon: "chevron-down",
					size: 16
				})]),
				_: 1
			}, 8, [
				"aria-label",
				"aria-expanded",
				"disabled",
				"onKeydown"
			]), open.value ? (openBlock(), createBlock(BasePopover_default, {
				key: 0,
				open: open.value,
				"onUpdate:open": _cache[2] || (_cache[2] = ($event) => open.value = $event),
				anchor: anchor.value,
				label: resolvedMenuLabel.value,
				role: "menu",
				width: __props.menuWidth ?? 160,
				"focus-last": unref(focusLast),
				onKeydown: unref(navigate)
			}, {
				default: withCtx(() => [renderSlot(_ctx.$slots, "menu", { close })]),
				_: 3
			}, 8, [
				"open",
				"anchor",
				"label",
				"width",
				"focus-last",
				"onKeydown"
			])) : createCommentVNode("", true)], 64)) : createCommentVNode("", true)]);
		};
	}
});
//#endregion
export { useExtensionHost as a, closePopoverChildren as c, positionPopover as d, providePopoverOverlay as f, usePopoverOverlay as h, provideWorkbenchPlugins as i, createPopoverScope as l, useMenuKeyboard as m, injectWorkbenchPlugins as n, useOptionalExtensionHost as o, reservePopoverInlineEnd as p, provideExtensionHost as r, BasePopover_default as s, WorkbenchPanelAction_default as t, popoverScopeKey as u };
