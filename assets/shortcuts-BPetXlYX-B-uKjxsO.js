import { provide, inject, shallowReactive } from "./b-vue--8DWN1iH.js";
import { F as BUILTIN_SHORTCUTS, L as isEditableTarget, R as matchesShortcut, z as shortcutBindingsOverlap } from "./extensions-D4ZHok30-y7eVFxLk.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/shortcuts-BPetXlYX.js
/** Built-in bindings live in plugin-kit so native hosts apply the same precedence. */
var builtins = BUILTIN_SHORTCUTS;
/** Detect editable native controls without requiring a global DOM realm. */
var isEditing = isEditableTarget;
/** Per-workbench registration; disposer removes only its original definition and its non-built-in reference. */
function createShortcutRegistry() {
	const entries = shallowReactive(/* @__PURE__ */ new Map());
	const builtinById = new Map(builtins.map((item) => [item.id, item]));
	const reference = shallowReactive(new Map(builtinById));
	const registry = {
		entries,
		reference,
		/** Reject ambiguous bindings before attaching listeners. */
		register(definition) {
			if (entries.has(definition.id)) throw new Error(`Duplicate shortcut id: ${definition.id}`);
			for (const existing of entries.values()) if (shortcutBindingsOverlap(existing, definition)) throw new Error(`Duplicate shortcut binding: ${definition.id}`);
			entries.set(definition.id, definition);
			const { id, label, keys, scope, devOnly } = definition;
			reference.set(id, {
				id,
				label,
				keys,
				scope,
				devOnly
			});
			return () => {
				if (entries.get(id) !== definition) return;
				entries.delete(id);
				const builtin = builtinById.get(id);
				if (builtin) reference.set(id, builtin);
				else reference.delete(id);
			};
		},
		/** Bind canonical metadata while preserving removable per-surface runtime authority. */
		bind(id, handler, options = {}) {
			const descriptor = reference.get(id);
			if (!descriptor) throw new Error(`Unknown shortcut: ${id}`);
			return registry.register({
				...descriptor,
				...options,
				handler
			});
		},
		/** Ordered scopes give focused frame/canvas actions precedence over global ones. */
		handle(event, scopes, dev) {
			if (event.defaultPrevented || event.repeat) return false;
			for (const scope of scopes) {
				const action = [...entries.values()].find((item) => item.scope === scope && (!item.devOnly || dev) && (!isEditing(event.target) || item.allowInput) && item.enabled?.() !== false && item.keys.some((binding) => matchesShortcut(binding, event)));
				if (!action) continue;
				event.preventDefault();
				action.handler(event);
				return true;
			}
			return false;
		},
		/** Human-readable first alternative shared by every shortcut hint. */
		hint(id) {
			const command = typeof navigator !== "undefined" && /mac/i.test(navigator.platform) ? "⌘" : "Ctrl";
			const label = (key) => ({
				mod: command,
				shift: "⇧",
				alt: "Alt",
				space: "Space",
				escape: "Esc"
			})[key] ?? (key.length === 1 ? key.toUpperCase() : key[0].toUpperCase() + key.slice(1));
			return (entries.get(id) ?? reference.get(id))?.keys[0]?.split("+").map(label).join(" ") ?? "";
		}
	};
	return registry;
}
/** Injectable registry prevents unrelated workbenches sharing keyboard authority. */
var shortcutsKey = Symbol("histoire-shortcuts");
/** Bind registry created by standalone shell. */
function provideShortcutRegistry(registry) {
	provide(shortcutsKey, registry);
}
/** Independent surfaces may omit keyboard bindings. */
function useShortcutRegistry() {
	return inject(shortcutsKey, void 0);
}
//#endregion
export { useShortcutRegistry as i, isEditing as n, provideShortcutRegistry as r, createShortcutRegistry as t };
