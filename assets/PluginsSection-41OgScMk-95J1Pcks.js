import { c as HstPulsatingDisc, n as HstButton, t as BuiltinIcon, u as HstSwitch } from "./controls-DpdwHd4q-B-vQPCyU.js";
import { withCtx, createTextVNode, onScopeDispose, defineComponent, watch, renderSlot, Fragment, openBlock, ref, renderList, computed, createElementBlock, normalizeClass, createCommentVNode, unref, onUnmounted, createBlock, shallowRef, toDisplayString, nextTick, createElementVNode as createBaseVNode, onMounted, createVNode } from "./b-vue--8DWN1iH.js";
import { installedPlugins } from "./_virtual__histoire-config-1Lktk6ll.js";
import { r as WorkbenchEmptyState_default, s as createClientUuid } from "./sandbox-shared-BFBQn1_a-CDP6oLZW.js";
import { m as useMenuKeyboard, s as BasePopover_default } from "./WorkbenchPanelAction-SLby10Vh-BgzEcOYs.js";
import { t as useContributionLookup } from "./shell-extensions-BRqMTtWV-ChmLl6v3.js";
import { a as useMarketplaceStore } from "./marketplace-BG93qZqL-BX4SngDv.js";
import { t as PopoverDivider_default } from "./PopoverDivider-vLxqs_KP-qu8YSWfh.js";
import { t as MenuItem_default } from "./MenuItem-BYRJG5YA-B889zjzh.js";
import { officialPlugins } from "./_virtual__histoire-marketplace-official-DPY-hOKl.js";
import { t as SettingsRow_default } from "./SettingsRow-C4lda-j7-Cmo1S8Qw.js";
import { n as SettingsCard_default } from "./SettingsPage-yzu97HO_-BU71xKTO.js";
import { t as SettingsChoices_default } from "./SettingsChoices-BoESgi62-CxwDNx30.js";
import { n as PluginTile_default, t as BaseChip_default } from "./PluginTile-CfplGy7m-C9652tvQ.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/http-json-B3BE0tJj.js
/**
* Same-origin URL of a dev-server UI route beneath `__histoire/`, honoring the configured base.
* @param path Route path after `__histoire/`, without leading slash.
*/
function uiHttpUrl(path) {
	return `${"/lux-design-system/".replace(/\/$/, "")}/__histoire/${path}`;
}
//#endregion
//#region node_modules/@histoire/app/dist/bundled/chunks/PluginsSection-41OgScMk.js
/**
* Monochrome Simple Icons marks (CC0) as SVG data URIs, drawn as tinted masks by `PluginTile`.
* Keyed by the builtin plugin name.
*/
var builtinLogos = {
	/** Tailwind CSS tokens. */
	"builtin:tailwind-tokens": {
		tint: "sky",
		logoUrl: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTIuMDAxIDQuOHEtNC44IDAtNiA0LjhxMS44LTIuNCA0LjItMS44Yy45MTMuMjI4IDEuNTY1Ljg5IDIuMjg4IDEuNjI0QzEzLjY2NiAxMC42MTggMTUuMDI3IDEyIDE4LjAwMSAxMnE0LjggMCA2LTQuOHEtMS44IDIuNC00LjIgMS44Yy0uOTEzLS4yMjgtMS41NjUtLjg5LTIuMjg4LTEuNjI0QzE2LjMzNyA2LjE4MiAxNC45NzYgNC44IDEyLjAwMSA0LjhtLTYgNy4ycS00LjggMC02IDQuOHExLjgtMi40IDQuMi0xLjhjLjkxMy4yMjggMS41NjUuODkgMi4yODggMS42MjRjMS4xNzcgMS4xOTQgMi41MzggMi41NzYgNS41MTIgMi41NzZxNC44IDAgNi00LjhxLTEuOCAyLjQtNC4yIDEuOGMtLjkxMy0uMjI4LTEuNTY1LS44OS0yLjI4OC0xLjYyNEMxMC4zMzcgMTMuMzgyIDguOTc2IDEyIDYuMDAxIDEyIi8+PC9zdmc+"
	},
	/** Plain JavaScript story support. */
	"builtin:vanilla-support": {
		tint: "amber",
		logoUrl: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMCAwaDI0djI0SDB6bTIyLjAzNCAxOC4yNzZjLS4xNzUtMS4wOTUtLjg4OC0yLjAxNS0zLjAwMy0yLjg3M2MtLjczNi0uMzQ1LTEuNTU0LS41ODUtMS43OTctMS4xNGMtLjA5MS0uMzMtLjEwNS0uNTEtLjA0Ni0uNzA1Yy4xNS0uNjQ2LjkxNS0uODQgMS41MTUtLjY2Yy4zOS4xMi43NS40Mi45NzYuOWMxLjAzNC0uNjc2IDEuMDM0LS42NzYgMS43NTUtMS4xMjVjLS4yNy0uNDItLjQwNC0uNjAxLS41ODYtLjc4Yy0uNjMtLjcwNS0xLjQ2OS0xLjA2NS0yLjgzNC0xLjAzNGwtLjcwNS4wODljLS42NzYuMTY1LTEuMzIuNTI1LTEuNzEgMS4wMDVjLTEuMTQgMS4yOTEtLjgxMSAzLjU0MS41NjkgNC40NzFjMS4zNjUgMS4wMiAzLjM2MSAxLjI0NCAzLjYxNiAyLjIwNWMuMjQgMS4xNy0uODcgMS41NDUtMS45NjYgMS40MWMtLjgxMS0uMTgtMS4yNi0uNTg2LTEuNzU1LTEuMzM2bC0xLjgzIDEuMDUxYy4yMS40OC40NS42ODkuODEgMS4xMDljMS43NCAxLjc1NiA2LjA5IDEuNjY2IDYuODcxLTEuMDA0Yy4wMjktLjA5LjI0LS43MDUuMDc0LTEuNjV6bS04Ljk4My03LjI0NWgtMi4yNDhjMCAxLjkzOC0uMDA5IDMuODY0LS4wMDkgNS44MDVjMCAxLjIzMi4wNjMgMi4zNjMtLjEzOCAyLjcxMWMtLjMzLjY4OS0xLjE4LjYwMS0xLjU2Ni40OGMtLjM5Ni0uMTk2LS41OTctLjQ2Ni0uODMtLjg1NWMtLjA2My0uMTA1LS4xMS0uMTk2LS4xMjctLjE5NmwtMS44MjUgMS4xMjVjLjMwNS42My43NSAxLjE3MiAxLjMyNCAxLjUxN2MuODU1LjUxIDIuMDA0LjY3NSAzLjIwNy40MDVjLjc4My0uMjI2IDEuNDU4LS42OTEgMS44MTEtMS40MTFjLjUxLS45My40MDItMi4wNy4zOTctMy4zNDZjLjAxMi0yLjA1NCAwLTQuMTA5IDAtNi4xNzl6Ii8+PC9zdmc+"
	}
};
var _hoisted_1$4 = { class: "htw:m-0 htw:px-3 htw:py-2 htw:text-[13px] htw:text-body htw:font-semibold" };
var PluginActionsMenu_default = /* @__PURE__ */ defineComponent({
	__name: "PluginActionsMenu",
	props: {
		plugin: {},
		dev: { type: Boolean },
		busy: { type: Boolean }
	},
	emits: [
		"options",
		"changelog",
		"pin",
		"remove"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const trigger = ref();
		const popover = ref();
		const anchor = computed(() => trigger.value?.element);
		const open = ref(false);
		const confirm = ref(false);
		const { focusLast, openMenu, navigate } = useMenuKeyboard({
			open,
			anchor: () => anchor.value,
			tab: "native"
		});
		const name = computed(() => props.plugin.displayName || props.plugin.name);
		const writable = computed(() => props.dev && props.plugin.packageName && !props.plugin.local);
		watch(open, () => {
			confirm.value = false;
		});
		watch(confirm, async (value) => {
			await nextTick();
			if (!open.value) return;
			const rows = popover.value?.panel?.querySelectorAll("[role=\"menuitem\"]:not(:disabled)");
			rows?.[value ? rows.length - 1 : 0]?.focus();
		});
		/** Restore focus before opening another surface or starting a project action. */
		function action(value) {
			if (value !== "changelog" && (!writable.value || props.busy)) return;
			if (value === "remove" && (props.plugin.required || props.plugin.builtin)) return;
			open.value = false;
			anchor.value?.focus();
			emit(value);
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock(Fragment, null, [createVNode(unref(HstButton), {
				ref_key: "trigger",
				ref: trigger,
				"icon-only": "",
				color: "flat",
				"aria-label": `More actions for ${name.value}`,
				"aria-haspopup": "menu",
				"aria-expanded": open.value,
				onClick: _cache[0] || (_cache[0] = ($event) => open.value = !open.value),
				onKeydown: unref(openMenu)
			}, {
				default: withCtx(() => [..._cache[8] || (_cache[8] = [createBaseVNode("svg", {
					width: "16",
					height: "16",
					viewBox: "0 0 16 16",
					fill: "currentColor",
					"aria-hidden": "true",
					focusable: "false"
				}, [
					createBaseVNode("circle", {
						cx: "3.5",
						cy: "8",
						r: "1.2"
					}),
					createBaseVNode("circle", {
						cx: "8",
						cy: "8",
						r: "1.2"
					}),
					createBaseVNode("circle", {
						cx: "12.5",
						cy: "8",
						r: "1.2"
					})
				], -1)])]),
				_: 1
			}, 8, [
				"aria-label",
				"aria-expanded",
				"onKeydown"
			]), createVNode(BasePopover_default, {
				ref_key: "popover",
				ref: popover,
				open: open.value,
				"onUpdate:open": _cache[7] || (_cache[7] = ($event) => open.value = $event),
				anchor: anchor.value ?? null,
				label: `Actions for ${name.value}`,
				role: "menu",
				width: 200,
				class: "htw:rounded-xl htw:border htw:border-solid htw:border-border htw:bg-surface htw:p-1.5 htw:shadow-panel",
				"focus-last": unref(focusLast),
				onKeydown: unref(navigate)
			}, {
				default: withCtx(() => [confirm.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
					createBaseVNode("p", _hoisted_1$4, " Remove " + toDisplayString(name.value) + "? ", 1),
					createVNode(MenuItem_default, {
						label: "Remove",
						class: "htw:text-danger-text",
						disabled: __props.busy ? "Another plugin change is running" : void 0,
						onClick: _cache[1] || (_cache[1] = ($event) => action("remove"))
					}, null, 8, ["disabled"]),
					createVNode(MenuItem_default, {
						label: "Cancel",
						onClick: _cache[2] || (_cache[2] = ($event) => confirm.value = false)
					})
				], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
					writable.value ? (openBlock(), createBlock(MenuItem_default, {
						key: 0,
						label: "Options",
						disabled: __props.busy ? "Another plugin change is running" : void 0,
						onClick: _cache[3] || (_cache[3] = ($event) => action("options"))
					}, null, 8, ["disabled"])) : createCommentVNode("", true),
					__props.plugin.packageName ? (openBlock(), createBlock(MenuItem_default, {
						key: 1,
						label: "Changelog",
						onClick: _cache[4] || (_cache[4] = ($event) => action("changelog"))
					})) : createCommentVNode("", true),
					writable.value ? (openBlock(), createBlock(MenuItem_default, {
						key: 2,
						label: "Pin version",
						disabled: __props.busy ? "Another plugin change is running" : void 0,
						onClick: _cache[5] || (_cache[5] = ($event) => action("pin"))
					}, null, 8, ["disabled"])) : createCommentVNode("", true),
					__props.plugin.docsUrl ? (openBlock(), createBlock(unref(HstButton), {
						key: 3,
						as: "a",
						role: "menuitem",
						tabindex: "-1",
						color: "flat",
						class: "htw:flex htw:w-full htw:justify-start",
						href: __props.plugin.docsUrl,
						target: "_blank",
						rel: "noopener noreferrer",
						"aria-label": `Documentation for ${name.value}`
					}, {
						default: withCtx(() => [..._cache[9] || (_cache[9] = [createTextVNode(" Documentation ", -1)])]),
						_: 1
					}, 8, ["href", "aria-label"])) : createCommentVNode("", true),
					__props.plugin.repoUrl ? (openBlock(), createBlock(unref(HstButton), {
						key: 4,
						as: "a",
						role: "menuitem",
						tabindex: "-1",
						color: "flat",
						class: "htw:flex htw:w-full htw:justify-start",
						href: __props.plugin.repoUrl,
						target: "_blank",
						rel: "noopener noreferrer",
						"aria-label": `Repository for ${name.value}`
					}, {
						default: withCtx(() => [..._cache[10] || (_cache[10] = [createTextVNode(" Repository ", -1)])]),
						_: 1
					}, 8, ["href", "aria-label"])) : createCommentVNode("", true),
					writable.value && !__props.plugin.required && !__props.plugin.builtin ? (openBlock(), createBlock(PopoverDivider_default, {
						key: 5,
						role: "separator"
					})) : createCommentVNode("", true),
					writable.value && !__props.plugin.required && !__props.plugin.builtin ? (openBlock(), createBlock(MenuItem_default, {
						key: 6,
						label: "Remove",
						class: "htw:text-danger-text",
						disabled: __props.busy ? "Another plugin change is running" : void 0,
						onClick: _cache[6] || (_cache[6] = ($event) => confirm.value = true)
					}, null, 8, ["disabled"])) : createCommentVNode("", true)
				], 64))]),
				_: 1
			}, 8, [
				"open",
				"anchor",
				"label",
				"focus-last",
				"onKeydown"
			])], 64);
		};
	}
});
var _hoisted_1$3 = { class: "htw:flex-1 htw:min-w-0" };
var _hoisted_2$3 = { class: "htw:flex htw:flex-wrap htw:items-center htw:gap-2" };
var _hoisted_3$1 = { class: "htw:break-words htw:text-[14px] htw:font-bold" };
var _hoisted_4$1 = {
	key: 0,
	class: "htw:block htw:text-muted htw:font-mono htw:text-[11px] htw:break-all"
};
var _hoisted_5$1 = {
	key: 1,
	class: "htw:block htw:text-muted htw:text-[12px]"
};
var _hoisted_6$1 = {
	key: 2,
	role: "status",
	"aria-live": "polite",
	class: "htw:inline-flex htw:items-center htw:gap-2 htw:text-[12px] htw:text-muted"
};
var _hoisted_7$1 = { class: "htw:w-[56px] htw:shrink-0 htw:font-mono htw:text-[12px] htw:text-muted" };
var _hoisted_8 = { class: "htw:flex htw:w-[28px] htw:shrink-0 htw:justify-end" };
var InstalledPluginRow_default = /* @__PURE__ */ defineComponent({
	__name: "InstalledPluginRow",
	props: {
		plugin: {},
		update: {},
		busy: { type: Boolean },
		writesBlocked: { type: Boolean },
		progress: {},
		awaiting: {},
		isNew: { type: Boolean },
		dev: { type: Boolean },
		enabled: { type: Boolean },
		sections: {}
	},
	emits: [
		"toggle",
		"update",
		"options",
		"changelog",
		"pin",
		"remove",
		"acknowledge",
		"restart",
		"section"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const name = computed(() => props.plugin.displayName || props.plugin.name);
		const store = useMarketplaceStore();
		/** Prefer catalog artwork; local names get stable initials and a deterministic tint offline. */
		const tile = computed(() => {
			const catalog = store.page.value?.entries.find((item) => item.id === props.plugin.packageName) ?? officialPlugins.find((item) => item.id === props.plugin.packageName);
			if (catalog) return {
				...catalog,
				logoUrl: props.plugin.logoUrl ?? catalog.logoUrl
			};
			const builtin = props.plugin.builtin ? builtinLogos[props.plugin.name] : void 0;
			const words = name.value.match(/[A-Z]?[a-z]+|[A-Z]+(?![a-z])|\d+/g) ?? [name.value];
			const monogram = words.length > 1 ? words.slice(0, 2).map((word) => word[0]).join("") : name.value.slice(0, 2);
			const tints = [
				"green",
				"violet",
				"blue",
				"amber",
				"rose",
				"sky",
				"slate"
			];
			const hash = [...name.value].reduce((value, character) => value * 31 + character.codePointAt(0) >>> 0, 0);
			return {
				displayName: name.value,
				logoUrl: props.plugin.logoUrl ?? builtin?.logoUrl,
				monogram,
				tint: builtin?.tint ?? tints[hash % tints.length]
			};
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(["htw:flex htw:flex-wrap htw:items-center htw:gap-3.5 htw:border-0 htw:border-b htw:border-solid htw:border-border htw:px-5 htw:py-3 htw:last:border-b-0", __props.isNew ? "htw:bg-accent-soft" : ""]) }, [
				createVNode(PluginTile_default, {
					plugin: tile.value,
					size: 36,
					class: "htw:text-[12px]"
				}, null, 8, ["plugin"]),
				createBaseVNode("div", _hoisted_1$3, [
					createBaseVNode("div", _hoisted_2$3, [createBaseVNode("strong", _hoisted_3$1, toDisplayString(name.value), 1), __props.isNew ? (openBlock(), createBlock(BaseChip_default, {
						key: 0,
						as: "button",
						tone: "accent",
						"aria-label": `Acknowledge ${name.value}`,
						onClick: _cache[0] || (_cache[0] = ($event) => emit("acknowledge"))
					}, {
						default: withCtx(() => [..._cache[9] || (_cache[9] = [createTextVNode(" New ", -1)])]),
						_: 1
					}, 8, ["aria-label"])) : createCommentVNode("", true)]),
					__props.plugin.packageName ? (openBlock(), createElementBlock("span", _hoisted_4$1, toDisplayString(__props.plugin.packageName), 1)) : createCommentVNode("", true),
					__props.plugin.description ? (openBlock(), createElementBlock("span", _hoisted_5$1, toDisplayString(__props.plugin.description), 1)) : createCommentVNode("", true),
					__props.progress ? (openBlock(), createElementBlock("span", _hoisted_6$1, [
						!__props.awaiting ? (openBlock(), createBlock(unref(HstPulsatingDisc), {
							key: 0,
							size: 12
						})) : createCommentVNode("", true),
						createTextVNode(toDisplayString(__props.progress) + " ", 1),
						__props.awaiting === "continue" ? (openBlock(), createBlock(unref(HstButton), {
							key: 1,
							color: "flat",
							onClick: _cache[1] || (_cache[1] = ($event) => emit("restart"))
						}, {
							default: withCtx(() => [..._cache[10] || (_cache[10] = [createTextVNode("Restart now", -1)])]),
							_: 1
						})) : createCommentVNode("", true)
					])) : createCommentVNode("", true)
				]),
				createBaseVNode("span", _hoisted_7$1, toDisplayString(__props.plugin.local ? "local" : __props.plugin.version || "local"), 1),
				__props.dev && __props.update ? (openBlock(), createBlock(unref(HstButton), {
					key: 0,
					class: "htw:h-[28px] htw:text-accent-link htw:text-[12px]",
					"aria-label": `Update to ${__props.update}`,
					disabled: __props.busy || __props.writesBlocked,
					onClick: _cache[2] || (_cache[2] = ($event) => emit("update"))
				}, {
					default: withCtx(() => [createVNode(unref(BuiltinIcon), {
						icon: "arrow-up",
						size: 12
					}), createTextVNode(toDisplayString(__props.update), 1)]),
					_: 1
				}, 8, ["aria-label", "disabled"])) : createCommentVNode("", true),
				__props.dev && __props.plugin.packageName && !__props.plugin.local && !__props.sections.length ? (openBlock(), createBlock(unref(HstButton), {
					key: 1,
					"icon-only": "",
					color: "flat",
					"aria-label": `Options for ${name.value}`,
					disabled: __props.busy || __props.writesBlocked,
					onClick: _cache[3] || (_cache[3] = ($event) => emit("options"))
				}, {
					default: withCtx(() => [createVNode(unref(BuiltinIcon), {
						icon: "settings",
						size: 16
					})]),
					_: 1
				}, 8, ["aria-label", "disabled"])) : createCommentVNode("", true),
				(openBlock(true), createElementBlock(Fragment, null, renderList(__props.sections, (item) => {
					return openBlock(), createBlock(unref(HstButton), {
						key: item.id,
						"icon-only": "",
						color: "default",
						"aria-label": `Settings: ${item.label}`,
						onClick: ($event) => emit("section", item.id)
					}, {
						default: withCtx(() => [createVNode(unref(BuiltinIcon), {
							icon: "settings",
							size: 16
						})]),
						_: 1
					}, 8, ["aria-label", "onClick"]);
				}), 128)),
				__props.plugin.builtin ? (openBlock(), createBlock(BaseChip_default, { key: 2 }, {
					default: withCtx(() => [..._cache[11] || (_cache[11] = [createTextVNode(" Built in ", -1)])]),
					_: 1
				})) : createCommentVNode("", true),
				__props.plugin.required || __props.plugin.builtin ? (openBlock(), createBlock(BaseChip_default, { key: 3 }, {
					default: withCtx(() => [..._cache[12] || (_cache[12] = [createTextVNode(" Required ", -1)])]),
					_: 1
				})) : createCommentVNode("", true),
				__props.dev && __props.plugin.toggleId && !__props.plugin.required && !__props.plugin.builtin ? (openBlock(), createBlock(unref(HstSwitch), {
					key: 4,
					layout: "inline",
					"aria-label": `Enable ${name.value}`,
					"model-value": __props.enabled,
					disabled: __props.busy,
					"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => emit("toggle", $event))
				}, null, 8, [
					"aria-label",
					"model-value",
					"disabled"
				])) : createCommentVNode("", true),
				createBaseVNode("span", _hoisted_8, [__props.plugin.packageName || __props.plugin.docsUrl || __props.plugin.repoUrl ? (openBlock(), createBlock(PluginActionsMenu_default, {
					key: 0,
					plugin: __props.plugin,
					dev: __props.dev,
					busy: __props.busy || __props.writesBlocked,
					onOptions: _cache[5] || (_cache[5] = ($event) => emit("options")),
					onChangelog: _cache[6] || (_cache[6] = ($event) => emit("changelog")),
					onPin: _cache[7] || (_cache[7] = ($event) => emit("pin")),
					onRemove: _cache[8] || (_cache[8] = ($event) => emit("remove"))
				}, null, 8, [
					"plugin",
					"dev",
					"busy"
				])) : createCommentVNode("", true)])
			], 2);
		};
	}
});
var _hoisted_1$2 = { class: "htw:flex htw:min-h-[56px] htw:box-border htw:items-center htw:justify-between htw:gap-3 htw:border-0 htw:border-b htw:border-solid htw:border-border htw:px-5 htw:py-3.5" };
var _hoisted_2$2 = { class: "htw:m-0 htw:text-[14px] htw:font-extrabold" };
var PluginSettingsCard_default = /* @__PURE__ */ defineComponent({
	__name: "PluginSettingsCard",
	props: { title: {} },
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createBlock(SettingsCard_default, {
				role: "region",
				"aria-label": __props.title
			}, {
				default: withCtx(() => [createBaseVNode("header", _hoisted_1$2, [createBaseVNode("h2", _hoisted_2$2, toDisplayString(__props.title), 1), renderSlot(_ctx.$slots, "actions")]), renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 8, ["aria-label"]);
		};
	}
});
var _hoisted_1$1 = { class: "htw:flex-1" };
var _hoisted_2$1 = {
	key: 0,
	class: "htw:block htw:text-[12px] htw:text-muted"
};
var MarketplacePrefs_default = /* @__PURE__ */ defineComponent({
	__name: "MarketplacePrefs",
	props: {
		dev: { type: Boolean },
		manager: {}
	},
	setup(__props) {
		const store = useMarketplaceStore();
		return (_ctx, _cache) => {
			return __props.dev ? (openBlock(), createBlock(PluginSettingsCard_default, {
				key: 0,
				title: "Marketplace"
			}, {
				default: withCtx(() => [
					createVNode(SettingsRow_default, { wrap: "" }, {
						default: withCtx(() => [_cache[3] || (_cache[3] = createBaseVNode("div", { class: "htw:flex-1" }, [createBaseVNode("strong", { class: "htw:font-bold" }, "Community plugins"), createBaseVNode("span", { class: "htw:block htw:text-[12px] htw:text-muted" }, "Show plugins not published by histoire-dev")], -1)), createVNode(unref(HstSwitch), {
							modelValue: unref(store).prefs.value.community,
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(store).prefs.value.community = $event),
							layout: "inline",
							"aria-label": "Community plugins"
						}, null, 8, ["modelValue"])]),
						_: 1
					}),
					createVNode(SettingsRow_default, { wrap: "" }, {
						default: withCtx(() => [createBaseVNode("div", _hoisted_1$1, [_cache[4] || (_cache[4] = createBaseVNode("strong", { class: "htw:font-bold" }, "Package manager", -1)), __props.manager ? (openBlock(), createElementBlock("span", _hoisted_2$1, "Detected from " + toDisplayString(__props.manager.source), 1)) : createCommentVNode("", true)]), createVNode(SettingsChoices_default, {
							modelValue: unref(store).prefs.value.packageManager,
							"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(store).prefs.value.packageManager = $event),
							"aria-label": "Package manager",
							options: [
								{
									value: "auto",
									label: "Auto"
								},
								{
									value: "pnpm",
									label: "pnpm"
								},
								{
									value: "npm",
									label: "npm"
								},
								{
									value: "yarn",
									label: "yarn"
								},
								{
									value: "bun",
									label: "bun"
								}
							]
						}, null, 8, ["modelValue"])]),
						_: 1
					}),
					createVNode(SettingsRow_default, { wrap: "" }, {
						default: withCtx(() => [_cache[5] || (_cache[5] = createBaseVNode("div", { class: "htw:flex-1" }, [createBaseVNode("strong", { class: "htw:font-bold" }, "After install"), createBaseVNode("span", { class: "htw:block htw:text-[12px] htw:text-muted" }, "Dev server restarts to load new plugins")], -1)), createVNode(SettingsChoices_default, {
							modelValue: unref(store).prefs.value.afterInstall,
							"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(store).prefs.value.afterInstall = $event),
							"aria-label": "After install",
							options: [{
								value: "restart",
								label: "Restart"
							}, {
								value: "ask",
								label: "Ask"
							}]
						}, null, 8, ["modelValue"])]),
						_: 1
					})
				]),
				_: 1
			})) : createCommentVNode("", true);
		};
	}
});
/** Probe the pure planner for detection; never admit the returned plan as a job. */
function usePackageManager(store, dev) {
	const manager = shallowRef();
	const plugin = installedPlugins.find((item) => item.packageName && item.version && !item.local);
	let controller;
	/** Preference changes retire old detection so an override never shows stale source. */
	async function load() {
		controller?.abort();
		manager.value = void 0;
		if (!dev || !plugin) return;
		const current = controller = new AbortController();
		try {
			const plan = await store.client.plan({
				kind: "pin",
				id: plugin.packageName,
				version: plugin.version,
				prefs: store.prefs.value
			}, { signal: current.signal });
			if (!current.signal.aborted) manager.value = plan.packageManager;
		} catch {}
	}
	watch(() => store.prefs.value.packageManager, load, { immediate: true });
	onScopeDispose(() => controller?.abort());
	return manager;
}
/** A controlled rejection received before the runtime restarts. */
var PluginRequestError = class extends Error {};
/** Stages plugin changes locally until the user explicitly restarts Histoire. */
function usePluginToggles() {
	const staged = ref({});
	const pending = ref(false);
	const error = ref("");
	const key = `_histoire-plugin-change:/lux-design-system/`;
	const endpoint = uiHttpUrl("plugins/toggle");
	let stopped = false;
	let timer;
	const changes = computed(() => installedPlugins.flatMap((plugin) => {
		if (!plugin.toggleId || staged.value[plugin.toggleId] === void 0 || staged.value[plugin.toggleId] === plugin.enabled) return [];
		return [{
			id: plugin.toggleId,
			enabled: staged.value[plugin.toggleId]
		}];
	}));
	/** Reads the staged state without changing the running plugin. */
	function value(id, enabled) {
		return staged.value[id] ?? enabled;
	}
	/** Stages or removes one change. */
	function set(id, enabled) {
		staged.value = {
			...staged.value,
			[id]: enabled
		};
		error.value = "";
	}
	/** Drops unsubmitted changes. */
	function discard() {
		staged.value = {};
		error.value = "";
	}
	/** Calls the dev endpoint with the browser's same-origin credentials. */
	async function request(body) {
		const response = await fetch(endpoint, {
			method: "POST",
			credentials: "same-origin",
			headers: { "content-type": "application/json" },
			body: JSON.stringify(body)
		});
		const result = await response.json();
		if (!response.ok) throw new PluginRequestError(result.error || "Plugin request failed.");
		return result;
	}
	/** Waits across the server restart for its successor's explicit receipt. */
	async function poll(id, started) {
		if (stopped) return;
		if (Date.now() - started > 6e4) {
			pending.value = false;
			error.value = "Restart could not be confirmed. Check the server output and reload settings.";
			sessionStorage.removeItem(key);
			return;
		}
		try {
			const result = await request({
				action: "status",
				requestId: id
			});
			if (stopped) return;
			if (result.completion === "saved") {
				sessionStorage.removeItem(key);
				window.location.reload();
				return;
			}
			if (result.completion === "failed") {
				sessionStorage.removeItem(key);
				pending.value = false;
				error.value = result.error || "Plugin changes could not be confirmed.";
				return;
			}
		} catch {}
		if (!stopped) timer = setTimeout(() => void poll(id, started), 1e3);
	}
	/** Saves all staged switches together and leaves a receipt for the next page. */
	async function apply() {
		if (pending.value || !changes.value.length) return;
		const requestId = createClientUuid();
		const started = Date.now();
		pending.value = true;
		error.value = "";
		sessionStorage.setItem(key, JSON.stringify({
			requestId,
			started
		}));
		try {
			await request({
				action: "apply",
				requestId,
				changes: changes.value
			});
			if (!stopped) poll(requestId, started);
		} catch (cause) {
			if (cause instanceof PluginRequestError && !stopped) {
				sessionStorage.removeItem(key);
				pending.value = false;
				error.value = cause.message;
			} else if (!stopped) poll(requestId, started);
		}
	}
	onMounted(() => {});
	onUnmounted(() => {
		stopped = true;
		if (timer) clearTimeout(timer);
	});
	return {
		changes,
		pending,
		error,
		value,
		set,
		discard,
		apply
	};
}
var _hoisted_1 = { class: "htw:w-[min(100%,_740px)] htw:mx-auto" };
var _hoisted_2 = { class: "htw:flex htw:flex-wrap htw:items-center htw:justify-between htw:gap-4 htw:mb-[22px]" };
var _hoisted_3 = {
	key: 2,
	role: "alert",
	class: "htw:mb-4 htw:text-[12px]"
};
var _hoisted_4 = {
	key: 3,
	role: "alert",
	class: "htw:mb-4 htw:text-[12px]"
};
var _hoisted_5 = {
	key: 4,
	role: "region",
	"aria-label": "Plugin changes",
	class: "htw:sticky htw:bottom-4 htw:z-10 htw:ms-auto htw:mt-4 htw:flex htw:w-max htw:max-w-full htw:flex-wrap htw:items-center htw:justify-end htw:gap-2 htw:rounded-[12px] htw:bg-surface htw:p-2 htw:shadow-panel"
};
var _hoisted_6 = {
	key: 0,
	role: "alert",
	class: "htw:text-danger-text htw:text-[12px]"
};
var _hoisted_7 = {
	key: 1,
	class: "htw:px-1 htw:text-muted htw:text-[12px]"
};
var PluginsSection_default = /* @__PURE__ */ defineComponent({
	__name: "PluginsSection",
	props: { dev: {
		type: Boolean,
		default: false
	} },
	emits: ["section"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const dev = __props.dev;
		const store = useMarketplaceStore();
		const updates = store.updates;
		onMounted(() => {
			updates.refresh();
		});
		const jobs = store.settingsJobs;
		const manager = usePackageManager(store, dev);
		const sections = useContributionLookup("settings.section");
		const toggles = usePluginToggles();
		/** Show options reference while retaining the explicit configuration-editing action. */
		function options(plugin) {
			if (plugin.packageName) store.showPlugin(plugin.packageName, "options");
		}
		/** Plan and execute explicitly selected exact-version or removal actions. */
		function change(plugin, kind) {
			if (!plugin.packageName || !dev || toggles.changes.value.length || toggles.pending.value) return;
			jobs.run({
				id: plugin.packageName,
				kind,
				...kind === "pin" ? { version: plugin.version } : {},
				prefs: store.prefs.value
			});
		}
		/** Inline progress belongs only to the package being changed. */
		function progress(plugin) {
			if (!plugin.packageName) return;
			if (jobs.preparing.value === plugin.packageName) return "Preparing plugin change";
			if (jobs.active.value?.id === plugin.packageName && jobs.active.value.status === "running") return jobs.step.value;
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("section", _hoisted_1, [
				createBaseVNode("div", _hoisted_2, [_cache[9] || (_cache[9] = createBaseVNode("h1", { class: "htw:m-0 htw:text-[25px] htw:font-bold" }, " Plugins ", -1)), createVNode(unref(HstButton), {
					color: "primary",
					onClick: _cache[0] || (_cache[0] = ($event) => unref(store).openMarketplace("discover", $event.currentTarget))
				}, {
					default: withCtx(() => [createVNode(unref(BuiltinIcon), {
						icon: "search",
						size: 14
					}), _cache[8] || (_cache[8] = createTextVNode(" Browse marketplace ", -1))]),
					_: 1
				})]),
				unref(installedPlugins).length ? (openBlock(), createBlock(PluginSettingsCard_default, {
					key: 0,
					title: "Installed"
				}, {
					actions: withCtx(() => [unref(dev) && unref(updates).count.value ? (openBlock(), createBlock(unref(HstButton), {
						key: 0,
						disabled: unref(jobs).busy.value || unref(toggles).pending.value || Boolean(unref(toggles).changes.value.length),
						onClick: _cache[1] || (_cache[1] = ($event) => unref(jobs).updateAll(unref(updates).available.value))
					}, {
						default: withCtx(() => [..._cache[10] || (_cache[10] = [createTextVNode(" Update all ", -1)])]),
						_: 1
					}, 8, ["disabled"])) : createCommentVNode("", true)]),
					default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(installedPlugins), (plugin, index) => {
						return openBlock(), createBlock(InstalledPluginRow_default, {
							key: index,
							plugin,
							dev: unref(dev),
							update: unref(updates).available.value.find((item) => item.id === plugin.packageName)?.to,
							busy: unref(jobs).busy.value || unref(toggles).pending.value,
							"writes-blocked": Boolean(unref(toggles).changes.value.length),
							enabled: unref(toggles).value(plugin.toggleId ?? "", plugin.enabled),
							progress: progress(plugin),
							awaiting: unref(jobs).active.value?.id === plugin.packageName ? unref(jobs).active.value?.awaiting : void 0,
							"is-new": Boolean(plugin.packageName) && unref(updates).newPlugin.value === plugin.packageName,
							sections: unref(sections).list().filter((section) => plugin.id && section.pluginId === plugin.id),
							onToggle: ($event) => plugin.toggleId && unref(toggles).set(plugin.toggleId, $event),
							onSection: _cache[2] || (_cache[2] = ($event) => emit("section", $event)),
							onUpdate: ($event) => plugin.packageName && unref(store).openUpdate(plugin.packageName),
							onOptions: ($event) => options(plugin),
							onChangelog: ($event) => plugin.packageName && unref(store).showPlugin(plugin.packageName, "changelog"),
							onPin: ($event) => change(plugin, "pin"),
							onRemove: ($event) => change(plugin, "remove"),
							onAcknowledge: _cache[3] || (_cache[3] = ($event) => unref(updates).acknowledge()),
							onRestart: _cache[4] || (_cache[4] = ($event) => unref(jobs).restart())
						}, null, 8, [
							"plugin",
							"dev",
							"update",
							"busy",
							"writes-blocked",
							"enabled",
							"progress",
							"awaiting",
							"is-new",
							"sections",
							"onToggle",
							"onUpdate",
							"onOptions",
							"onChangelog",
							"onPin",
							"onRemove"
						]);
					}), 128))]),
					_: 1
				})) : (openBlock(), createBlock(WorkbenchEmptyState_default, {
					key: 1,
					icon: "puzzle",
					title: "No plugins installed"
				})),
				_cache[13] || (_cache[13] = createBaseVNode("p", { class: "htw:m-[0_0_22px] htw:text-[12px] htw:text-muted" }, [
					createTextVNode(" Plugin changes write to "),
					createBaseVNode("code", { class: "htw:font-mono" }, "package.json"),
					createTextVNode(" and "),
					createBaseVNode("code", { class: "htw:font-mono" }, "histoire.config.ts")
				], -1)),
				unref(updates).error.value ? (openBlock(), createElementBlock("p", _hoisted_3, [createTextVNode(toDisplayString(unref(updates).error.value) + " ", 1), createVNode(unref(HstButton), {
					color: "flat",
					onClick: _cache[5] || (_cache[5] = ($event) => unref(updates).refresh(true))
				}, {
					default: withCtx(() => [..._cache[11] || (_cache[11] = [createTextVNode(" Retry update check ", -1)])]),
					_: 1
				})])) : createCommentVNode("", true),
				unref(jobs).error.value ? (openBlock(), createElementBlock("p", _hoisted_4, toDisplayString(unref(jobs).error.value), 1)) : createCommentVNode("", true),
				createVNode(MarketplacePrefs_default, {
					dev: unref(dev),
					manager: unref(manager) ?? unref(jobs).manager.value
				}, null, 8, ["dev", "manager"]),
				unref(dev) && (unref(toggles).changes.value.length || unref(toggles).pending.value || unref(toggles).error.value) ? (openBlock(), createElementBlock("div", _hoisted_5, [
					unref(toggles).error.value ? (openBlock(), createElementBlock("span", _hoisted_6, toDisplayString(unref(toggles).error.value), 1)) : !unref(toggles).pending.value ? (openBlock(), createElementBlock("span", _hoisted_7, toDisplayString(unref(toggles).changes.value.length) + " " + toDisplayString(unref(toggles).changes.value.length === 1 ? "change" : "changes"), 1)) : createCommentVNode("", true),
					createVNode(unref(HstButton), {
						color: "default",
						disabled: unref(toggles).pending.value,
						onClick: _cache[6] || (_cache[6] = ($event) => unref(toggles).discard())
					}, {
						default: withCtx(() => [createVNode(unref(BuiltinIcon), {
							icon: "close",
							size: 16
						}), _cache[12] || (_cache[12] = createTextVNode(" Discard ", -1))]),
						_: 1
					}, 8, ["disabled"]),
					createVNode(unref(HstButton), {
						color: "primary",
						disabled: unref(jobs).busy.value || unref(toggles).pending.value || !unref(toggles).changes.value.length,
						onClick: _cache[7] || (_cache[7] = ($event) => unref(toggles).apply())
					}, {
						default: withCtx(() => [unref(toggles).pending.value ? (openBlock(), createBlock(unref(HstPulsatingDisc), {
							key: 0,
							size: 12
						})) : (openBlock(), createBlock(unref(BuiltinIcon), {
							key: 1,
							icon: "renew",
							size: 16
						})), createTextVNode(" " + toDisplayString(unref(toggles).pending.value ? "Restarting Histoire" : "Apply and restart"), 1)]),
						_: 1
					}, 8, ["disabled"])
				])) : createCommentVNode("", true)
			]);
		};
	}
});
//#endregion
export { PluginsSection_default as default };
