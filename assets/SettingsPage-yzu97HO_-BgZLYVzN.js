const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/GeneralSection-BPwJMRbo-Cf8m7WMm.js","assets/controls-DpdwHd4q-B-vQPCyU.js","assets/vendor-Dus3wX5f.js","assets/rolldown-runtime-D7D4PA-g.js","assets/sandbox-shared-BFBQn1_a-CDP6oLZW.js","assets/_virtual__histoire-config-BtkK_3zk.js","assets/preload-helper-B30mSam1.js","assets/settings-B8QvkMcW-COfiDzm5.js","assets/shell-extensions-BRqMTtWV-ChmLl6v3.js","assets/ids-DwcfmkbI.js","assets/keys-DWIOS_k-.js","assets/WorkbenchPanelAction-SLby10Vh-BgzEcOYs.js","assets/SettingsRow-C4lda-j7-Cmo1S8Qw.js","assets/SettingsChoices-BoESgi62-CxwDNx30.js","assets/AppearanceSection-DKEXkTbE-CuYNlT0o.js","assets/extensions-D4ZHok30-CqHsjBqm.js","assets/src-BC3l2JoZ-B4jgTuYm.js","assets/background-CUUIkZVL-DbtEB8gi.js","assets/presets-config-CfdpjV2k-iCib2UXI.js","assets/settings-BbefKI5N-CzlbYA7h.js","assets/ViewportsSection-Chcnx5tS-D_Hj_sWl.js","assets/ViewportsSection-Chcnx5tS-BCVeA7fS.js","assets/ShortcutsSection-oZq1mU7s-CIARMCfX.js","assets/shortcuts-BPetXlYX-tT3tcfBJ.js","assets/PluginsSection-41OgScMk-95J1Pcks.js","assets/marketplace-BG93qZqL-BX4SngDv.js","assets/PopoverDivider-vLxqs_KP-qu8YSWfh.js","assets/MenuItem-BYRJG5YA-B889zjzh.js","assets/_virtual__histoire-marketplace-official-BnptRgrA.js","assets/PluginTile-CfplGy7m-C9652tvQ.js","assets/AboutSection-J79Obq9N-M4qQbseO.js"])))=>i.map(i=>d[i]);
import { E as __exportAll, n as HstButton, t as BuiltinIcon } from "./controls-DpdwHd4q-B-vQPCyU.js";
import { withCtx, createTextVNode, defineComponent, defineAsyncComponent, watch, renderSlot, Fragment, resolveDynamicComponent, openBlock, renderList, computed, createElementBlock, createCommentVNode, unref, createBlock, toDisplayString, createElementVNode as createBaseVNode, createVNode } from "./b-vue--8DWN1iH.js";
import { t as __vitePreload } from "./preload-helper-B30mSam1.js";
import { i as isPluginContributionId, n as contributionKey, t as useContributionLookup } from "./shell-extensions-BRqMTtWV-ChmLl6v3.js";
import { t as WorkbenchLoadingState_default } from "./WorkbenchLoadingState-CWP4B4oj-C_v5DSPq.js";
import { n as resolveContributionIcon, t as ExtensionView_default } from "./icons-DTQZo5sE-6OBUAaDV.js";
import { r as normalizeSettingsSection, t as SETTINGS_SECTIONS } from "./settings-B8QvkMcW-COfiDzm5.js";
import { o as useOptionalMarketplaceStore } from "./marketplace-BG93qZqL-BX4SngDv.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/SettingsPage-yzu97HO_.js
var _hoisted_1$2 = { class: "htw:[border:1px_solid_var(--histoire-border,_#e4e4e7)] htw:rounded-[15px] htw:bg-surface htw:mb-[18px] htw:overflow-hidden" };
var SettingsCard_default = /* @__PURE__ */ defineComponent({
	__name: "SettingsCard",
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$2, [renderSlot(_ctx.$slots, "default")]);
		};
	}
});
var _hoisted_1$1 = {
	class: "htw:w-[280px] htw:[flex:0_0_280px] htw:flex htw:min-[601px]:flex-col htw:gap-[3px] htw:p-[20px_8px_16px] htw:bg-surface htw:[border-inline-end:1px_solid_var(--histoire-border,_#e4e4e7)] htw:[@media(600px<width<=900px)]:w-[210px] htw:[@media(600px<width<=900px)]:basis-[210px] htw:[@media(max-width:_600px)]:w-auto htw:[@media(max-width:_600px)]:basis-auto htw:[@media(max-width:_600px)]:flex-row htw:[@media(max-width:_600px)]:flex-wrap htw:[@media(max-width:_600px)]:p-[8px]",
	"aria-label": "Settings sections"
};
var _hoisted_2$1 = {
	key: 0,
	"aria-hidden": "true",
	class: "htw:ms-auto htw:rounded-full htw:bg-accent-soft htw:px-2 htw:text-accent htw:text-[12px]"
};
var SettingsNav_default = /* @__PURE__ */ defineComponent({
	__name: "SettingsNav",
	props: {
		section: {},
		dev: { type: Boolean }
	},
	emits: ["section"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const marketplace = useOptionalMarketplaceStore();
		const emit = __emit;
		/** Plugin sections precede the inventory and About. */
		const plugins = useContributionLookup("settings.section");
		/** Navigation order stays consistent for built-in and contributed sections. */
		const items = computed(() => {
			const icons = {
				general: "settings",
				appearance: "color-palette",
				viewports: "laptop",
				tests: "chemistry",
				agents: "bot",
				mcp: "plug",
				shortcuts: "keyboard",
				plugins: "puzzle",
				about: "information"
			};
			const builtins = SETTINGS_SECTIONS.filter((item) => props.dev || !("devOnly" in item)).map((item) => ({
				...item,
				icon: icons[item.id],
				badge: "badge" in item && item.badge === "marketplaceUpdates" ? marketplace?.updates.count.value : void 0
			}));
			const end = builtins.splice(builtins.findIndex((item) => item.id === "plugins"));
			return [
				...builtins,
				...plugins.list().map((item) => ({
					id: item.id,
					label: item.label,
					icon: resolveContributionIcon(item),
					badge: void 0
				})),
				...end
			];
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("nav", _hoisted_1$1, [
				_cache[0] || (_cache[0] = createBaseVNode("strong", { class: "htw:p-[0_10px_16px] htw:text-[15px] htw:[@media(max-width:_600px)]:hidden" }, "Settings", -1)),
				(openBlock(true), createElementBlock(Fragment, null, renderList(items.value, (item) => {
					return openBlock(), createBlock(unref(HstButton), {
						key: item.id,
						class: "htw:flex htw:items-center htw:justify-start htw:gap-[10px] htw:min-[601px]:w-full htw:p-[11px_10px] htw:border-0 htw:rounded-[9px] htw:bg-transparent htw:text-inherit htw:text-start htw:[font:inherit] htw:cursor-pointer htw:[&[aria-current='page']]:bg-chip htw:[&[aria-current='page']]:text-text htw:[&[aria-current='page']]:font-semibold htw:[@media(max-width:_600px)]:w-auto htw:[@media(max-width:_600px)]:p-[8px] htw:[@media(max-width:_600px)]:text-[12px]",
						color: "flat",
						type: "button",
						"aria-label": item.badge ? `${item.label}, ${item.badge} ${item.badge === 1 ? "update" : "updates"} available` : item.label,
						"aria-current": props.section === item.id ? "page" : void 0,
						onClick: ($event) => emit("section", item.id)
					}, {
						default: withCtx(() => [
							createVNode(unref(BuiltinIcon), {
								class: "htw:w-[18px] htw:text-muted htw:text-[18px] htw:[@media(max-width:_600px)]:hidden",
								icon: item.icon,
								size: 18
							}, null, 8, ["icon"]),
							createTextVNode(" " + toDisplayString(item.label) + " ", 1),
							item.badge ? (openBlock(), createElementBlock("span", _hoisted_2$1, toDisplayString(item.badge), 1)) : createCommentVNode("", true)
						]),
						_: 2
					}, 1032, [
						"aria-label",
						"aria-current",
						"onClick"
					]);
				}), 128)),
				_cache[1] || (_cache[1] = createBaseVNode("footer", { class: "htw:mt-auto htw:p-[16px_10px_0] htw:text-[11px] htw:text-muted htw:[@media(max-width:_600px)]:hidden" }, [createTextVNode(" Saved to localStorage · project defaults from "), createBaseVNode("code", null, "histoire.config")], -1))
			]);
		};
	}
});
var _hoisted_1 = { class: "htw:flex htw:h-full htw:min-h-0 htw:bg-canvas htw:text-text htw:[@media(max-width:_600px)]:flex-col" };
var _hoisted_2 = { class: "histoire-settings-content htw:flex-1 htw:min-w-0 htw:overflow-auto htw:p-[42px_6%] htw:[@media(600px<width<=900px)]:p-[28px_24px] htw:[@media(max-width:_600px)]:p-[24px_14px]" };
var _hoisted_3 = {
	key: 1,
	class: "htw:w-[min(100%,_740px)] htw:mx-auto"
};
var _hoisted_4 = { class: "htw:text-[25px] htw:font-bold htw:m-[0_0_22px]" };
var SettingsPage_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "SettingsPage",
	props: {
		section: {},
		buildInfo: {}
	},
	emits: ["section"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const dev = false;
		const plugins = useContributionLookup("settings.section");
		const section = computed(() => normalizeSettingsSection(props.section, dev, plugins));
		/** Selected plugin section, when registered and available. */
		const pluginSection = computed(() => isPluginContributionId(section.value) ? plugins.list().find((item) => item.id === section.value) : void 0);
		const sections = {
			general: defineAsyncComponent(() => globalThis["__vitest_browser_runner__"].wrapDynamicImport(() => __vitePreload(() => import("./GeneralSection-BPwJMRbo-Cf8m7WMm.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13])))),
			appearance: defineAsyncComponent(() => globalThis["__vitest_browser_runner__"].wrapDynamicImport(() => __vitePreload(() => import("./AppearanceSection-DKEXkTbE-CuYNlT0o.js"), __vite__mapDeps([14,1,2,3,4,5,6,15,10,16,7,8,9,11,17,18,19,12,13,20])))),
			viewports: defineAsyncComponent(() => globalThis["__vitest_browser_runner__"].wrapDynamicImport(() => __vitePreload(() => import("./ViewportsSection-Chcnx5tS-BCVeA7fS.js"), __vite__mapDeps([21,20,1,2,3,4,5,6,18,12]))).then((n) => n.n)),
			shortcuts: defineAsyncComponent(() => globalThis["__vitest_browser_runner__"].wrapDynamicImport(() => __vitePreload(() => import("./ShortcutsSection-oZq1mU7s-CIARMCfX.js"), __vite__mapDeps([22,2,3,23,15,1,6,10,12])))),
			plugins: defineAsyncComponent(() => globalThis["__vitest_browser_runner__"].wrapDynamicImport(() => __vitePreload(() => import("./PluginsSection-41OgScMk-95J1Pcks.js"), __vite__mapDeps([24,1,2,3,5,4,6,11,8,9,10,25,26,27,28,12,13,29])))),
			about: defineAsyncComponent(() => globalThis["__vitest_browser_runner__"].wrapDynamicImport(() => __vitePreload(() => import("./AboutSection-J79Obq9N-M4qQbseO.js"), __vite__mapDeps([30,2,3,12]))))
		};
		watch(section, (value) => {
			if (props.section !== value) emit("section", value);
		}, { immediate: true });
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [createVNode(SettingsNav_default, {
				section: section.value,
				dev: unref(dev),
				onSection: _cache[0] || (_cache[0] = ($event) => emit("section", $event))
			}, null, 8, ["section", "dev"]), createBaseVNode("main", _hoisted_2, [!unref(isPluginContributionId)(section.value) ? (openBlock(), createBlock(resolveDynamicComponent(sections[section.value]), {
				key: 0,
				"build-info": __props.buildInfo,
				onSection: _cache[1] || (_cache[1] = ($event) => emit("section", $event))
			}, null, 40, ["build-info"])) : pluginSection.value && unref(plugins).workbench ? (openBlock(), createElementBlock("section", _hoisted_3, [createBaseVNode("h1", _hoisted_4, toDisplayString(pluginSection.value.label), 1), createVNode(SettingsCard_default, { class: "histoire-settings-plugin htw:[--histoire-pane-gutter:20px] htw:[@media(max-width:_600px)]:[--histoire-pane-gutter:14px]" }, {
				default: withCtx(() => [(openBlock(), createBlock(ExtensionView_default, {
					key: unref(contributionKey)(pluginSection.value),
					contribution: pluginSection.value,
					context: unref(plugins).workbench.context
				}, null, 8, ["contribution", "context"]))]),
				_: 1
			})])) : (openBlock(), createBlock(WorkbenchLoadingState_default, {
				key: 2,
				title: "Loading settings"
			}))])]);
		};
	}
});
var SettingsPage_exports = /* @__PURE__ */ __exportAll({ default: () => SettingsPage_default });
var SettingsPage_default = SettingsPage_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { SettingsPage_default as n, SettingsPage_exports as r, SettingsCard_default as t };
