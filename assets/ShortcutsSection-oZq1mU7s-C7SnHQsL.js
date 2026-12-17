import { withCtx, createTextVNode, defineComponent, Fragment, openBlock, renderList, computed, createElementBlock, createCommentVNode, unref, createBlock, toDisplayString, createElementVNode as createBaseVNode, createVNode } from "./b-vue--8DWN1iH.js";
import { i as useShortcutRegistry } from "./shortcuts-BPetXlYX-B-uKjxsO.js";
import { t as SettingsRow_default } from "./SettingsRow-C4lda-j7-Cmo1S8Qw.js";
import { n as SettingsCard_default } from "./SettingsPage-yzu97HO_-DRUscXlI.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/ShortcutsSection-oZq1mU7s.js
var _hoisted_1 = { class: "htw:w-[min(100%,_740px)] htw:mx-auto" };
var _hoisted_2 = { class: "htw:first:flex-1" };
var _hoisted_3 = {
	key: 0,
	role: "status"
};
var ShortcutsSection_default = /* @__PURE__ */ defineComponent({
	__name: "ShortcutsSection",
	setup(__props) {
		const registry = useShortcutRegistry();
		const entries = computed(() => [...registry?.reference.values() ?? []].filter((item) => !item.devOnly));
		/** Conflict display uses actual registry bindings; no second shortcut definition source. */
		function conflicts(id) {
			const entry = registry?.reference.get(id);
			return Boolean(entry && entries.value.some((other) => other.id !== id && other.scope === entry.scope && other.keys.some((key) => entry.keys.includes(key))));
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("section", _hoisted_1, [_cache[1] || (_cache[1] = createBaseVNode("h1", { class: "htw:text-[25px] htw:font-bold htw:m-[0_0_22px]" }, " Keyboard shortcuts ", -1)), createVNode(SettingsCard_default, null, {
				default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(entries.value, (entry) => {
					return openBlock(), createBlock(SettingsRow_default, { key: entry.id }, {
						default: withCtx(() => [
							createBaseVNode("strong", _hoisted_2, toDisplayString(entry.label), 1),
							createBaseVNode("kbd", null, toDisplayString(unref(registry)?.hint(entry.id)), 1),
							conflicts(entry.id) ? (openBlock(), createElementBlock("span", _hoisted_3, "Conflict")) : createCommentVNode("", true)
						]),
						_: 2
					}, 1024);
				}), 128)), !entries.value.length ? (openBlock(), createBlock(SettingsRow_default, { key: 0 }, {
					default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode(" No shortcuts registered. ", -1)])]),
					_: 1
				})) : createCommentVNode("", true)]),
				_: 1
			})]);
		};
	}
});
//#endregion
export { ShortcutsSection_default as default };
