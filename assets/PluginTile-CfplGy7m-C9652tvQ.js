import { withCtx, defineComponent, watch, renderSlot, resolveDynamicComponent, openBlock, ref, normalizeStyle, computed, createElementBlock, normalizeClass, createBlock, toDisplayString } from "./b-vue--8DWN1iH.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/PluginTile-CfplGy7m.js
var BaseChip_default = /* @__PURE__ */ defineComponent({
	__name: "BaseChip",
	props: {
		tone: { default: "neutral" },
		as: { default: "span" },
		compact: {
			type: Boolean,
			default: false
		}
	},
	setup(__props) {
		/** Static classes keep every tone available to Tailwind's source scan. */
		const tones = {
			/** Ordinary metadata. */ neutral: "htw:bg-chip htw:text-body",
			/** Official status and active constraints. */ accent: "htw:bg-accent-soft htw:text-accent-text",
			/** Breaking changes or deprecated versions. */ warn: "htw:bg-warn/10 htw:text-warn",
			/** Suggested constraints on a neutral surface. */ outline: "htw:bg-surface htw:text-body htw:inset-ring htw:inset-ring-border"
		};
		return (_ctx, _cache) => {
			return openBlock(), createBlock(resolveDynamicComponent(__props.as), {
				type: __props.as === "button" ? "button" : void 0,
				class: normalizeClass(["htw:inline-flex htw:shrink-0 htw:items-center htw:gap-1 htw:rounded-full htw:text-[11px] htw:font-semibold", [
					tones[__props.tone],
					__props.compact ? "htw:min-h-[18px] htw:px-1.5" : "htw:min-h-[22px] htw:px-[9px]",
					__props.as === "button" ? "htw:cursor-pointer htw:border-0 htw:py-0 htw:focus-visible:outline-2 htw:focus-visible:outline-accent" : ""
				]])
			}, {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 8, ["type", "class"]);
		};
	}
});
var _hoisted_1 = ["src"];
var _hoisted_2 = { key: 2 };
var PluginTile_default = /* @__PURE__ */ defineComponent({
	__name: "PluginTile",
	props: {
		plugin: {},
		size: { default: 48 }
	},
	setup(__props) {
		const props = __props;
		const failed = ref(false);
		watch(() => props.plugin.logoUrl, () => {
			failed.value = false;
		});
		/**
		* Bundled official logos are monochrome SVG data URIs (community manifests only allow https),
		* drawn as a mask so they take the tint color in both themes. JSON quoting keeps one CSS string.
		*/
		const mask = computed(() => props.plugin.logoUrl?.startsWith("data:image/svg+xml") ? { "--plugin-logo": `url(${JSON.stringify(props.plugin.logoUrl)})` } : void 0);
		/** Fixed utility names remain discoverable by Tailwind without runtime CSS. */
		const tints = {
			green: "htw:bg-emerald-500/10 htw:text-emerald-600 htw:dark:text-emerald-300",
			violet: "htw:bg-violet-500/10 htw:text-violet-600 htw:dark:text-violet-300",
			blue: "htw:bg-blue-500/10 htw:text-blue-600 htw:dark:text-blue-300",
			amber: "htw:bg-amber-500/10 htw:text-amber-700 htw:dark:text-amber-300",
			rose: "htw:bg-rose-500/10 htw:text-rose-600 htw:dark:text-rose-300",
			sky: "htw:bg-sky-500/10 htw:text-sky-600 htw:dark:text-sky-300",
			slate: "htw:bg-slate-500/10 htw:text-slate-600 htw:dark:text-slate-300"
		};
		/** Keep every supported size in the static utility scan. */
		const sizes = {
			/** Collection card. */ 34: "htw:size-[34px]",
			/** Installed settings row. */ 36: "htw:size-[36px]",
			/** Catalog row and update header. */ 40: "htw:size-[40px]",
			/** Discover hero. */ 48: "htw:size-[48px]",
			/** Detail header. */ 64: "htw:size-[64px]"
		};
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("span", {
				"aria-hidden": "true",
				class: normalizeClass(["htw:inline-flex htw:shrink-0 htw:items-center htw:justify-center htw:overflow-hidden htw:font-mono htw:font-semibold", [
					tints[__props.plugin.tint],
					sizes[__props.size],
					__props.size === 64 ? "htw:rounded-[14px]" : "htw:rounded-[10px]"
				]])
			}, [mask.value ? (openBlock(), createElementBlock("span", {
				key: 0,
				class: "htw:size-[56%] htw:bg-current htw:[mask:var(--plugin-logo)_center/contain_no-repeat]",
				style: normalizeStyle(mask.value)
			}, null, 4)) : __props.plugin.logoUrl && !failed.value ? (openBlock(), createElementBlock("img", {
				key: 1,
				src: __props.plugin.logoUrl,
				alt: "",
				class: "htw:size-full htw:object-contain",
				onError: _cache[0] || (_cache[0] = ($event) => failed.value = true)
			}, null, 40, _hoisted_1)) : (openBlock(), createElementBlock("span", _hoisted_2, toDisplayString(__props.plugin.monogram), 1))], 2);
		};
	}
});
//#endregion
export { PluginTile_default as n, BaseChip_default as t };
