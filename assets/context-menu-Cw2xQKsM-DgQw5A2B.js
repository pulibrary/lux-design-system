import { provide, inject, shallowReactive } from "./b-vue--8DWN1iH.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/context-menu-Cw2xQKsM.js
/** Native context-menu keyboard equivalents used on workbench-owned targets. */
function isContextMenuShortcut(event) {
	return event.key === "ContextMenu" || event.key === "F10" && event.shiftKey;
}
/** Create one owner-scoped menu state and action registry. */
function createContextMenu(options = {}) {
	const entries = shallowReactive(/* @__PURE__ */ new Map());
	const state = shallowReactive({
		/** Legacy exact frame target feeds frame shortcuts and frame action registry. */
		target: null,
		/** General workbench target captured independently from active selection. */
		context: null,
		/** Menu actions contributed by the target-owning component. */
		actionIds: [],
		x: 0,
		y: 0,
		restore: null
	});
	return {
		state,
		entries,
		/** Register once per workbench; disposal cannot unregister a replacement. */
		register(action) {
			if (entries.has(action.id)) throw new Error(`Duplicate workbench context action: ${action.id}`);
			entries.set(action.id, action);
			return () => {
				if (entries.get(action.id) === action) entries.delete(action.id);
			};
		},
		/** Filter registered actions through exact target capabilities. */
		list(target) {
			const local = state.actionIds.filter((id) => !entries.get(id)?.global);
			const global = [...entries.values()].filter((action) => action.global).map((action) => action.id);
			return [.../* @__PURE__ */ new Set([...local, ...global])].map((id) => entries.get(id)).filter((action) => Boolean(action && action.available?.(target) !== false));
		},
		/** Handle action failures at the owning workbench boundary. */
		async run(action, target) {
			if (action.available?.(target) === false || action.disabled?.(target)) return;
			try {
				await action.run(cloneTarget(target));
			} catch (error) {
				options.error?.(error);
			}
		},
		/** Capture exact target, pointer position, and keyboard focus owner. */
		open(event, input, actionIds = []) {
			if ("key" in event && !isContextMenuShortcut(event)) return false;
			if (hasNativeContextOwner(event.target)) return false;
			const context = isFrameActionTarget(input) ? {
				kind: "frame",
				label: `${input.storyId} › ${input.variantId}`,
				frame: { ...input },
				selection: {
					storyId: input.storyId,
					variantId: input.variantId
				}
			} : cloneTarget(input);
			event.preventDefault();
			event.stopPropagation();
			const anchor = event.currentTarget;
			const rect = anchor?.getBoundingClientRect();
			state.x = "clientX" in event ? event.clientX : (rect?.left ?? 0) + 16;
			state.y = "clientY" in event ? event.clientY : (rect?.top ?? 0) + 24;
			state.restore = anchor?.matches?.("button, [tabindex]") ? anchor : anchor?.querySelector?.("button, [tabindex]") ?? anchor;
			state.context = context;
			state.target = "frame" in context && context.frame ? { ...context.frame } : null;
			state.actionIds = [...actionIds];
			return true;
		},
		/** Dismissal restores focus only after keyboard dismissal. */
		close(restore = false) {
			state.target = null;
			state.context = null;
			state.actionIds = [];
			if (restore) state.restore?.focus();
			state.restore = null;
		}
	};
}
/** Clone mutable target identity before a virtual row can be recycled. */
function cloneTarget(target) {
	switch (target.kind) {
		case "folder":
		case "test-group": return {
			...target,
			path: target.path ? [...target.path] : void 0
		};
		case "comment": return {
			...target,
			...target.selection ? { selection: { ...target.selection } } : {},
			frame: target.frame ? { ...target.frame } : void 0
		};
		case "control": return { ...target };
		default: return {
			...target,
			frame: target.frame ? { ...target.frame } : void 0,
			...target.selection ? { selection: { ...target.selection } } : {}
		};
	}
}
/** Existing frame callers retain their compact target shape. */
function isFrameActionTarget(value) {
	return "frameKey" in value;
}
/** Preserve native browser menus for editors, links, and existing popovers. */
function hasNativeContextOwner(value) {
	return typeof Element !== "undefined" && value instanceof Element && Boolean(value.closest("iframe, input, textarea, select, [contenteditable=\"true\"], a[href], .histoire-control-popover, .histoire-source-content"));
}
/** Nearest workbench owns its menu; nested embeds cannot share frame targets. */
var menuKey = Symbol("histoire-context-menu");
/** Bind menu state before mounting canvas frame chrome. */
function provideContextMenu(menu) {
	provide(menuKey, menu);
}
/** Optional outside standalone workbenches. */
function useContextMenu() {
	return inject(menuKey, void 0);
}
//#endregion
export { useContextMenu as i, isContextMenuShortcut as n, provideContextMenu as r, createContextMenu as t };
