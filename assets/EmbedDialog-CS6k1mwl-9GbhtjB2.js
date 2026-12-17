import { c as HstPulsatingDisc, n as HstButton, t as BuiltinIcon } from "./controls-DpdwHd4q-B-vQPCyU.js";
import { Hc as HISTOIRE_EMBED_PANELS, Wl as validateEmbedPanels, hl as getEmbedRelativeUrl } from "./vendor-Dus3wX5f.js";import { withCtx, createTextVNode, defineComponent, vModelCheckbox, watch, withModifiers, Fragment, withDirectives, openBlock, ref, renderList, onBeforeUnmount, useId, computed, createElementBlock, createCommentVNode, unref, vModelText, createBlock, toDisplayString, nextTick, createElementVNode as createBaseVNode, createVNode } from "./b-vue--8DWN1iH.js";
import { r as WorkbenchEmptyState_default } from "./sandbox-shared-BFBQn1_a-CDP6oLZW.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/EmbedDialog-CS6k1mwl.js
/** Escape attributes for HTML/Vue output, without changing actual target values. */
function attribute(value) {
	return value.replace(/[&"<>]/g, (character) => ({
		"&": "&amp;",
		"\"": "&quot;",
		"<": "&lt;",
		">": "&gt;"
	})[character]);
}
/** Safe JavaScript literal inside a module script or Vue SFC. */
function literal(value) {
	return JSON.stringify(value).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
}
/** Validate outer layout and canonical source base for every output format. */
function base(options) {
	if (!Number.isFinite(options.height) || options.height <= 0) throw new Error("Use a positive height");
	const url = new URL(options.bookUrl);
	if (!["http:", "https:"].includes(url.protocol) || url.username || url.password || url.search || url.hash || !url.pathname.endsWith("/")) throw new Error("Expected HTTP(S) book base URL");
	return url;
}
/** Copyable direct URL contains presentation and exact target only. */
function createEmbedUrl(options) {
	const url = base(options);
	return new URL(getEmbedRelativeUrl({
		base: url.pathname,
		storyId: options.storyId,
		variantId: options.variantId,
		panels: options.panels
	}), url).href;
}
/** Generate executable consumer code from one model; cleanup remains explicitly callable. */
function createEmbedSnippet(format, options) {
	const url = createEmbedUrl(options);
	const panels = validateEmbedPanels(options.panels);
	const target = literal({
		storyId: options.storyId,
		...options.variantId === void 0 ? {} : { variantId: options.variantId }
	});
	const scope = options.variantId === void 0 ? "story" : "variant";
	if (format === "iframe") return `<iframe\n  src="${attribute(url)}"\n  title="${attribute(options.title)}"\n  loading="lazy"\n  style="width:100%;height:${options.height}px;border:0"\n></iframe>`;
	if (format === "javascript") return `<div id="histoire-embed" style="width:100%;height:${options.height}px"></div>
<script type="module">
import { createHistoireSession } from '@histoire/sdk'

const session = createHistoireSession({ url: ${literal(options.bookUrl)} })
let embed
try {
  await session.connect()
  await session.selection.select(${target})
  embed = session.mount(document.querySelector('#histoire-embed'), {
    surface: 'explorer',
    presentation: { type: 'embed', scope: '${scope}', panels: ${literal(panels)} },
  })
  await embed.ready
}
catch (error) {
  await session.dispose()
  throw error
}

// Call when removing this view.
async function disposeEmbed() {
  try {
    await embed?.unmount()
  }
  finally {
    await session.dispose()
  }
}
<\/script>`;
	return `<script setup>
import { createHistoireSession } from '@histoire/sdk'
import { HistoireEmbed, HistoireProvider } from '@histoire/vue'
import { onBeforeUnmount, onMounted, ref } from 'vue'
import '@histoire/vue/style.css'

const session = createHistoireSession({ url: ${literal(options.bookUrl)} })
const ready = ref(false)
const error = ref('')
let active = true

onMounted(async () => {
  try {
    await session.connect()
    if (!active) return
    await session.selection.select(${target})
    if (active) ready.value = true
  }
  catch (failure) {
    if (active) error.value = 'Embed failed to load'
  }
})
onBeforeUnmount(() => {
  active = false
  void session.dispose().catch(() => {})
})

function reportError() {
  if (active) error.value = 'Embed failed to load'
}
<\/script>

<template>
  <HistoireProvider v-if="ready" :session="session" style="width:100%;height:${options.height}px" @error="reportError">
    <HistoireEmbed scope="${scope}" :panels="${attribute(literal(panels))}" @error="reportError" />
  </HistoireProvider>
  <p v-if="error" role="alert">{{ error }}</p>
</template>`;
}
var _hoisted_1 = ["aria-labelledby"];
var _hoisted_2 = { class: "htw:flex htw:items-center htw:gap-[12px] htw:p-[14px_14px_14px_20px] htw:[border-bottom:1px_solid_var(--histoire-border)]" };
var _hoisted_3 = { class: "htw:flex-1 htw:min-w-0" };
var _hoisted_4 = ["id"];
var _hoisted_5 = ["title"];
var _hoisted_6 = { class: "htw:flex htw:flex-col htw:gap-[16px] htw:min-h-0 htw:p-[20px] htw:overflow-auto" };
var _hoisted_7 = { class: "htw:flex htw:flex-col htw:gap-[8px]" };
var _hoisted_8 = ["rows"];
var _hoisted_9 = { class: "htw:grid htw:[grid-template-columns:auto_1fr] htw:gap-[12px_20px] htw:items-center" };
var _hoisted_10 = { class: "htw:contents htw:m-0 htw:p-0 htw:border-0" };
var _hoisted_11 = { class: "htw:flex htw:flex-wrap htw:gap-[6px]" };
var _hoisted_12 = ["title"];
var _hoisted_13 = ["value", "disabled"];
var _hoisted_14 = {
	key: 0,
	class: "htw:text-[11px]"
};
var _hoisted_15 = { class: "htw:contents" };
var _hoisted_16 = ["for"];
var _hoisted_17 = { class: "htw:flex htw:flex-wrap htw:items-center htw:gap-[10px]" };
var _hoisted_18 = ["data-invalid"];
var _hoisted_19 = ["id"];
var _hoisted_20 = {
	key: 0,
	class: "htw:m-0 htw:text-danger-text htw:text-[12px]",
	role: "alert"
};
var _hoisted_21 = { class: "htw:flex htw:flex-col htw:gap-[8px]" };
var _hoisted_22 = ["id", "aria-labelledby"];
var _hoisted_23 = ["value"];
var _hoisted_24 = { class: "htw:flex htw:items-start htw:gap-[8px] htw:m-0 htw:text-muted htw:text-[12px]" };
var _hoisted_25 = { class: "htw:font-mono" };
var _hoisted_26 = {
	key: 3,
	class: "htw:m-0 htw:text-danger-text htw:text-[12px]",
	role: "alert"
};
var _hoisted_27 = {
	key: 0,
	class: "htw:flex htw:justify-between htw:items-center htw:gap-[8px] htw:p-[12px_16px] htw:[border-top:1px_solid_var(--histoire-border)]"
};
var setup = `export default defineConfig({\n  embed: {\n    enabled: true,\n    allowedOrigins: ['https://app.example.com'],\n  },\n})`;
var EmbedDialog_default = /* @__PURE__ */ defineComponent({
	__name: "EmbedDialog",
	props: {
		controller: {},
		bookUrl: {},
		enabled: { type: Boolean },
		allowedOrigins: {}
	},
	setup(__props) {
		const props = __props;
		const dialog = ref();
		const code = ref();
		const panels = ref(["controls"]);
		const height = ref(600);
		const format = ref("iframe");
		const copied = ref(false);
		const copying = ref(false);
		const copyError = ref("");
		const id = useId();
		const formats = [
			{
				value: "iframe",
				label: "Iframe"
			},
			{
				value: "javascript",
				label: "JavaScript"
			},
			{
				value: "vue",
				label: "Vue"
			}
		];
		let active = true;
		let generation = 0;
		const target = props.controller.target;
		const story = props.controller.story;
		const title = computed(() => target.value?.variantId === void 0 ? "Embed this story" : "Embed this variant");
		const label = computed(() => target.value?.variantId === void 0 ? story.value?.title : story.value?.variants.find((variant) => variant.id === target.value?.variantId)?.title);
		/** Variant targets keep their parent story visible for context. */
		const subtitle = computed(() => target.value?.variantId === void 0 ? label.value : [story.value?.title, label.value].filter(Boolean).join(" › "));
		const validHeight = computed(() => Number.isFinite(height.value) && height.value > 0);
		/** Unsupported panels explain unavailable source content without broadening output. */
		function panelReason(panel) {
			if (panel === "docs" && (!story.value?.content.docs || !props.controller.snapshot.value.capabilities.docs.available)) return "No docs available";
			if (panel === "source" && (!story.value?.content.rawSource || !props.controller.snapshot.value.capabilities.rawSource.available)) return "No source available";
		}
		const options = computed(() => target.value && story.value && validHeight.value ? {
			bookUrl: props.bookUrl,
			storyId: target.value.storyId,
			variantId: target.value.variantId,
			title: `${story.value.title}${target.value.variantId === void 0 ? "" : ` — ${label.value}`}`,
			panels: panels.value.filter((panel) => !panelReason(panel)),
			height: height.value
		} : void 0);
		const snippet = computed(() => props.enabled && options.value ? createEmbedSnippet(format.value, options.value) : "");
		const url = computed(() => props.enabled && options.value ? createEmbedUrl(options.value) : "");
		const copyText = computed(() => props.enabled ? snippet.value : setup);
		watch(target, async (value) => {
			generation++;
			if (!value) {
				dialog.value?.close();
				return;
			}
			panels.value = ["controls"];
			height.value = 600;
			format.value = "iframe";
			copied.value = false;
			copyError.value = "";
			const current = generation;
			await nextTick();
			if (active && generation === current && target.value && !dialog.value?.open) dialog.value?.showModal();
		}, { immediate: true });
		watch([snippet, props.controller.generation], () => {
			generation++;
			copied.value = false;
			copying.value = false;
			copyError.value = "";
		}, { flush: "sync" });
		onBeforeUnmount(() => {
			active = false;
			generation++;
			dialog.value?.close();
		});
		/** Completion belongs to exact code and dialog generation captured before clipboard work. */
		async function copy() {
			if (!copyText.value) return;
			const current = generation;
			const text = copyText.value;
			copying.value = true;
			try {
				await navigator.clipboard.writeText(text);
				if (active && current === generation) copied.value = true;
			} catch {
				if (active && current === generation) {
					copyError.value = "Could not copy. Select code and copy manually.";
					code.value?.focus();
					code.value?.select();
				}
			} finally {
				if (active && current === generation) copying.value = false;
			}
		}
		/** Browser click remains explicit; window features prevent access to opener. */
		function openEmbed() {
			if (url.value) window.open(url.value, "_blank", "noopener,noreferrer");
		}
		/** Arrow navigation follows standard tab semantics and keeps one tab stop. */
		function changeFormat(event) {
			const current = formats.findIndex((item) => item.value === format.value);
			const index = event.key === "Home" ? 0 : event.key === "End" ? formats.length - 1 : event.key === "ArrowRight" ? (current + 1) % formats.length : event.key === "ArrowLeft" ? (current + formats.length - 1) % formats.length : -1;
			if (index < 0) return;
			event.preventDefault();
			format.value = formats[index].value;
			nextTick(() => dialog.value?.querySelector(`[id="${id}-${format.value}"]`)?.focus());
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("dialog", {
				ref_key: "dialog",
				ref: dialog,
				class: "htw:box-border htw:flex htw:flex-col htw:w-[min(640px,_calc(100vw_-_32px))] htw:max-h-[calc(100vh_-_48px)] htw:m-auto htw:p-0 htw:overflow-hidden htw:[border:1px_solid_var(--histoire-border)] htw:rounded-panel htw:text-text htw:bg-surface htw:shadow-panel htw:text-[13px] htw:[&:not([open])]:hidden htw:backdrop:bg-scrim",
				"aria-labelledby": `${unref(id)}-title`,
				onCancel: _cache[3] || (_cache[3] = withModifiers(($event) => __props.controller.close(), ["prevent"])),
				onClose: _cache[4] || (_cache[4] = ($event) => unref(target) && __props.controller.close()),
				onKeydown: _cache[5] || (_cache[5] = withModifiers(() => {}, ["stop"])),
				onPointerdown: _cache[6] || (_cache[6] = withModifiers(() => {}, ["stop"])),
				onWheel: _cache[7] || (_cache[7] = withModifiers(() => {}, ["stop"]))
			}, [
				createBaseVNode("header", _hoisted_2, [createBaseVNode("div", _hoisted_3, [createBaseVNode("h2", {
					id: `${unref(id)}-title`,
					class: "htw:m-0 htw:text-[15px] htw:font-bold htw:leading-[1.3]"
				}, toDisplayString(title.value), 9, _hoisted_4), createBaseVNode("span", {
					class: "htw:block htw:overflow-hidden htw:text-ellipsis htw:whitespace-nowrap htw:text-muted htw:text-[12px]",
					title: subtitle.value
				}, toDisplayString(subtitle.value), 9, _hoisted_5)]), createVNode(unref(HstButton), {
					color: "flat",
					"icon-only": "",
					"aria-label": "Close",
					onClick: _cache[0] || (_cache[0] = ($event) => __props.controller.close())
				}, {
					default: withCtx(() => [createVNode(unref(BuiltinIcon), {
						icon: "close",
						size: 18
					})]),
					_: 1
				})]),
				createBaseVNode("div", _hoisted_6, [!unref(story) ? (openBlock(), createBlock(WorkbenchEmptyState_default, {
					key: 0,
					flush: "",
					class: "htw:m-[4px_0]",
					icon: "warning-alt",
					title: "Target unavailable"
				}, {
					default: withCtx(() => [..._cache[8] || (_cache[8] = [createTextVNode(" Story or variant no longer exists ", -1)])]),
					_: 1
				})) : !__props.enabled ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [createVNode(WorkbenchEmptyState_default, {
					flush: "",
					class: "htw:m-[4px_0]",
					icon: "code",
					title: "Embedding is disabled"
				}, {
					default: withCtx(() => [..._cache[9] || (_cache[9] = [
						createTextVNode(" Add ", -1),
						createBaseVNode("code", { class: "htw:text-text htw:font-mono" }, "embed", -1),
						createTextVNode(" to your Histoire config ", -1)
					])]),
					_: 1
				}), createBaseVNode("div", _hoisted_7, [_cache[10] || (_cache[10] = createBaseVNode("div", { class: "htw:text-muted htw:[font:11px_var(--histoire-font-mono,_monospace)]" }, " histoire.config.ts ", -1)), createBaseVNode("textarea", {
					ref_key: "code",
					ref: code,
					class: "htw:box-border htw:block htw:w-full htw:p-[12px_14px] htw:resize-none htw:[border:1px_solid_var(--histoire-border)] htw:rounded-[10px] htw:[outline:0] htw:[color:#e6e7ea] htw:bg-code htw:[font:12px/1.6_var(--histoire-font-mono,_monospace)] htw:whitespace-pre htw:focus-visible:[box-shadow:0_0_0_2px_var(--histoire-accent)]",
					value: setup,
					rows: setup.split("\n").length,
					readonly: "",
					"aria-label": "Config code",
					spellcheck: "false"
				}, null, 8, _hoisted_8)])], 64)) : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
					createBaseVNode("div", _hoisted_9, [createBaseVNode("fieldset", _hoisted_10, [_cache[11] || (_cache[11] = createBaseVNode("legend", { class: "htw:[float:none] htw:p-0 htw:text-muted htw:text-[12px] htw:font-semibold" }, " Panels ", -1)), createBaseVNode("div", _hoisted_11, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(HISTOIRE_EMBED_PANELS), (panel) => {
						return openBlock(), createElementBlock("label", {
							key: panel,
							class: "htw:inline-flex htw:items-center htw:gap-[6px] htw:p-[5px_10px] htw:[border:1px_solid_var(--histoire-border)] htw:rounded-[999px] htw:cursor-pointer htw:[&:has(:checked)]:border-accent htw:[&:has(:checked)]:bg-accent-soft htw:[&:has(:disabled)]:text-muted htw:[&:has(:disabled)]:cursor-not-allowed",
							title: panelReason(panel)
						}, [
							withDirectives(createBaseVNode("input", {
								"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => panels.value = $event),
								class: "htw:m-0 htw:accent-accent",
								type: "checkbox",
								value: panel,
								disabled: !!panelReason(panel)
							}, null, 8, _hoisted_13), [[vModelCheckbox, panels.value]]),
							createBaseVNode("span", null, toDisplayString(panel[0].toUpperCase() + panel.slice(1)), 1),
							panelReason(panel) ? (openBlock(), createElementBlock("small", _hoisted_14, toDisplayString(panelReason(panel)), 1)) : createCommentVNode("", true)
						], 8, _hoisted_12);
					}), 128))])]), createBaseVNode("div", _hoisted_15, [createBaseVNode("label", {
						class: "htw:[float:none] htw:p-0 htw:text-muted htw:text-[12px] htw:font-semibold",
						for: `${unref(id)}-height`
					}, "Height", 8, _hoisted_16), createBaseVNode("div", _hoisted_17, [createBaseVNode("span", {
						class: "htw:inline-flex htw:items-center htw:gap-[6px] htw:p-[0_10px_0_0] htw:[border:1px_solid_var(--histoire-border)] htw:rounded-control htw:text-muted htw:bg-input htw:[&:focus-within]:border-accent htw:[&[data-invalid]]:border-danger",
						"data-invalid": !validHeight.value || void 0
					}, [withDirectives(createBaseVNode("input", {
						id: `${unref(id)}-height`,
						"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => height.value = $event),
						class: "htw:w-[88px] htw:p-[6px_0_6px_10px] htw:border-0 htw:[outline:0] htw:text-text htw:bg-transparent htw:tabular-nums",
						type: "number",
						min: "0",
						step: "any",
						inputmode: "decimal"
					}, null, 8, _hoisted_19), [[
						vModelText,
						height.value,
						void 0,
						{ number: true }
					]]), _cache[12] || (_cache[12] = createBaseVNode("span", { "aria-hidden": "true" }, "px", -1))], 8, _hoisted_18), !validHeight.value ? (openBlock(), createElementBlock("span", _hoisted_20, "Use a positive height")) : createCommentVNode("", true)])])]),
					createBaseVNode("div", _hoisted_21, [createBaseVNode("div", {
						class: "histoire-button-group-options htw:self-start",
						role: "tablist",
						"aria-label": "Code format",
						onKeydown: changeFormat
					}, [(openBlock(), createElementBlock(Fragment, null, renderList(formats, (item) => {
						return createVNode(unref(HstButton), {
							id: `${unref(id)}-${item.value}`,
							key: item.value,
							class: "htw:flex-none htw:px-[12px]",
							color: "flat",
							role: "tab",
							tabindex: format.value === item.value ? 0 : -1,
							"aria-selected": format.value === item.value,
							"aria-controls": `${unref(id)}-code`,
							onClick: ($event) => format.value = item.value
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(item.label), 1)]),
							_: 2
						}, 1032, [
							"id",
							"tabindex",
							"aria-selected",
							"aria-controls",
							"onClick"
						]);
					}), 64))], 32), createBaseVNode("div", {
						id: `${unref(id)}-code`,
						role: "tabpanel",
						"aria-labelledby": `${unref(id)}-${format.value}`
					}, [createBaseVNode("textarea", {
						ref_key: "code",
						ref: code,
						class: "htw:box-border htw:block htw:w-full htw:p-[12px_14px] htw:resize-y htw:[border:1px_solid_var(--histoire-border)] htw:rounded-[10px] htw:[outline:0] htw:[color:#e6e7ea] htw:bg-code htw:[font:12px/1.6_var(--histoire-font-mono,_monospace)] htw:whitespace-pre-wrap htw:focus-visible:[box-shadow:0_0_0_2px_var(--histoire-accent)] htw:min-h-[180px] htw:max-h-[40vh] htw:break-all",
						value: snippet.value,
						readonly: "",
						"aria-label": "Embed code",
						spellcheck: "false"
					}, null, 8, _hoisted_23)], 8, _hoisted_22)]),
					createBaseVNode("p", _hoisted_24, [createVNode(unref(BuiltinIcon), {
						class: "htw:flex-none htw:mt-[2px]",
						icon: "information",
						size: 14
					}), createBaseVNode("span", null, [
						_cache[14] || (_cache[14] = createTextVNode("Allowed parent origins: book origin", -1)),
						(openBlock(true), createElementBlock(Fragment, null, renderList(__props.allowedOrigins, (origin) => {
							return openBlock(), createElementBlock("span", { key: origin }, [_cache[13] || (_cache[13] = createTextVNode(", ", -1)), createBaseVNode("code", _hoisted_25, toDisplayString(origin), 1)]);
						}), 128)),
						_cache[15] || (_cache[15] = createTextVNode(". ", -1)),
						_cache[16] || (_cache[16] = createBaseVNode("a", {
							class: "htw:text-accent-link",
							href: "https://histoire.dev/guide/embedding.html#origins-and-deployment-headers",
							target: "_blank",
							rel: "noopener noreferrer"
						}, "Static hosting headers", -1))
					])])
				], 64)), copyError.value ? (openBlock(), createElementBlock("p", _hoisted_26, toDisplayString(copyError.value), 1)) : createCommentVNode("", true)]),
				unref(story) ? (openBlock(), createElementBlock("footer", _hoisted_27, [__props.enabled ? (openBlock(), createBlock(unref(HstButton), {
					key: 0,
					class: "htw:[&[data-color='flat']]:text-muted! htw:[&[data-color='flat']]:no-underline htw:[&[data-color='flat']]:[&:not(:disabled)]:[&:hover]:text-text!",
					color: "flat",
					disabled: !url.value,
					onClick: openEmbed
				}, {
					default: withCtx(() => [createVNode(unref(BuiltinIcon), {
						icon: "launch",
						size: 14
					}), _cache[17] || (_cache[17] = createTextVNode("Open embed ", -1))]),
					_: 1
				}, 8, ["disabled"])) : (openBlock(), createBlock(unref(HstButton), {
					key: 1,
					class: "htw:[&[data-color='flat']]:text-muted! htw:[&[data-color='flat']]:no-underline htw:[&[data-color='flat']]:[&:not(:disabled)]:[&:hover]:text-text!",
					as: "a",
					color: "flat",
					href: "https://histoire.dev/guide/embedding.html",
					target: "_blank",
					rel: "noopener noreferrer"
				}, {
					default: withCtx(() => [createVNode(unref(BuiltinIcon), {
						icon: "launch",
						size: 14
					}), _cache[18] || (_cache[18] = createTextVNode("Embedding guide ", -1))]),
					_: 1
				})), createVNode(unref(HstButton), {
					class: "htw:[&[data-color='primary']]:min-w-[96px]",
					color: "primary",
					disabled: !copyText.value || copying.value,
					onClick: copy
				}, {
					default: withCtx(() => [copying.value ? (openBlock(), createBlock(unref(HstPulsatingDisc), {
						key: 0,
						size: 12
					})) : (openBlock(), createBlock(unref(BuiltinIcon), {
						key: 1,
						icon: copied.value ? "checkmark" : "copy",
						size: 14
					}, null, 8, ["icon"])), createTextVNode(toDisplayString(copied.value ? "Copied" : "Copy"), 1)]),
					_: 1
				}, 8, ["disabled"])])) : createCommentVNode("", true)
			], 40, _hoisted_1);
		};
	}
});
//#endregion
export { EmbedDialog_default as default };
