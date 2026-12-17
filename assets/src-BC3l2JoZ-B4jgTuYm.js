import { l as HstSelect, n as HstButton, x as provideHistoireControls } from "./controls-DpdwHd4q-B-vQPCyU.js";
import { Il as resolveHistoireColorChannels, Sl as getHistoireTargetKey, Wl as validateEmbedPanels, Wn as getHistoireSessionDescriptor, qc as HistoireSdkError, xl as getHistoireSemanticThemeOverrides } from "./vendor-Dus3wX5f.js";import { readonly, defineComponent, provide, watch, h, onBeforeUnmount, useId, computed, inject, markRaw, toRaw, shallowRef, shallowReadonly, onMounted } from "./b-vue--8DWN1iH.js";
import { C as histoireExtensionsKey, D as provideNativeWorkbenchComponents, M as useHistoireResource, N as useHistoireSnapshot, S as histoireContextKey, T as provideHistoireExtensions, a as HistoireControls, b as createProviderExtensions, c as HistoireEvents, f as HistoireSource, j as useHistoireContext, s as HistoireDocs, u as HistoirePreview, v as bindPluginShortcuts } from "./extensions-D4ZHok30-CqHsjBqm.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/src-BC3l2JoZ.js
/** One active panel shares the scoped canvas session without another primary. */
var EmbedPanels = defineComponent({
	name: "HistoireEmbedPanels",
	props: { 
	/** Capability-filtered panels in canonical order. */
panels: {
		type: Array,
		required: true
	} },
	emits: ["error"],
	setup(props, { emit }) {
		const selected = shallowRef();
		const id = useId();
		/** Forward panel errors through the composition's live boundary. */
		const error = (value) => emit("error", value);
		return () => {
			const active = selected.value && props.panels.includes(selected.value) ? selected.value : props.panels[0];
			const component = active === "docs" ? HistoireDocs : active === "source" ? HistoireSource : active === "events" ? HistoireEvents : HistoireControls;
			return h("aside", {
				"class": "histoire-embed-panels",
				"aria-label": "Embed panels"
			}, [h("div", {
				"class": "histoire-embed-tabs",
				"role": "tablist",
				"aria-label": "Panels"
			}, props.panels.map((panel) => h(HstButton, {
				"id": `${id}-${panel}`,
				"color": "flat",
				"type": "button",
				"role": "tab",
				"aria-selected": panel === active,
				"aria-controls": `${id}-panel`,
				"tabindex": panel === active ? 0 : -1,
				"onClick": () => selected.value = panel,
				"onKeydown": (event) => {
					const index = props.panels.indexOf(panel);
					const next = event.key === "ArrowRight" ? (index + 1) % props.panels.length : event.key === "ArrowLeft" ? (index + props.panels.length - 1) % props.panels.length : event.key === "Home" ? 0 : event.key === "End" ? props.panels.length - 1 : -1;
					if (next < 0) return;
					event.preventDefault();
					selected.value = props.panels[next];
					event.currentTarget.parentElement?.querySelector(`[id="${id}-${selected.value}"]`)?.focus();
				}
			}, { default: () => panel[0].toUpperCase() + panel.slice(1) }))), h("div", {
				"id": `${id}-panel`,
				"class": "histoire-embed-panel",
				"role": "tabpanel",
				"aria-labelledby": `${id}-${active}`
			}, [h(component, {
				key: active,
				mode: "raw",
				storyLinkBehavior: "open",
				onError: error
			})])]);
		};
	}
});
/** Measure canvas itself, excluding embed title and optional panel area. */
function useEmbedGeometry(session, element, report) {
	let active = true;
	const stop = watch(element, (root, _previous, onCleanup) => {
		if (!root) return;
		let current = true;
		let previous = "";
		/** Positive changed dimensions avoid hidden-frame mounts and observer loops. */
		function measure() {
			if (!active || !current || element.value !== root) return;
			const width = Math.floor(root.clientWidth);
			const height = Math.floor(root.clientHeight);
			const key = `${width}:${height}`;
			if (!width || !height || key === previous) return;
			previous = key;
			session.settings.update({
				responsiveWidth: width,
				responsiveHeight: height
			}).catch((error) => {
				if (active && current && element.value === root && session.getSnapshot().status === "ready") report(error);
			});
		}
		const observer = new ResizeObserver(measure);
		observer.observe(root);
		measure();
		onCleanup(() => {
			current = false;
			observer.disconnect();
		});
	}, { flush: "post" });
	useHistoireResource(() => {
		active = false;
		stop();
	});
}
/** Compact composition captures one story or exact variant from its explicit session. */
var HistoireEmbed = defineComponent({
	name: "HistoireEmbed",
	props: {
		/** Story scope offers a local variant switcher; variant scope stays fixed. */
		scope: {
			type: String,
			required: true
		},
		/** Enabled panels; empty array gives canvas only. */
		panels: {
			type: Array,
			default: () => ["controls"]
		},
		/** Gutter in CSS pixels around the variant, replacing the story and project padding. */
		padding: {
			type: Number,
			default: void 0
		}
	},
	emits: ["ready", "error"],
	setup(props, { emit, slots }) {
		const { session } = useHistoireContext();
		const snapshot = useHistoireSnapshot();
		const initial = session.getSnapshot();
		const target = initial.selection && { ...initial.selection };
		const canvas = shallowRef(null);
		let active = true;
		let generation = 0;
		/** Emit only from this live composition; caller keeps session ownership. */
		function error(value) {
			if (active) emit("error", value);
		}
		const story = computed(() => {
			const matches = snapshot.value.catalog.stories.filter((story) => story.id === target?.storyId);
			return matches.length === 1 ? matches[0] : void 0;
		});
		const valid = computed(() => ["story", "variant"].includes(props.scope) && initial.status === "ready" && target?.variantId && snapshot.value.status === "ready" && !snapshot.value.stale && snapshot.value.source?.sourceId === initial.source?.sourceId && snapshot.value.source?.epoch === initial.source?.epoch && story.value && !story.value.docsOnly && snapshot.value.selection?.storyId === target.storyId && story.value.variants.some((variant) => variant.id === snapshot.value.selection?.variantId) && (props.scope === "story" || snapshot.value.selection?.variantId === target.variantId));
		const panels = computed(() => validateEmbedPanels(props.panels).filter((panel) => panel === "docs" ? story.value?.content.docs && snapshot.value.capabilities.docs.available : panel === "source" ? story.value?.content.rawSource && snapshot.value.capabilities.rawSource.available : true));
		watch(valid, (value) => {
			if (!value) error(new HistoireSdkError("VARIANT_NOT_FOUND", "Embedded target is unavailable"));
		}, { immediate: true });
		useEmbedGeometry(session, canvas, error);
		useHistoireResource(() => {
			active = false;
			generation++;
		});
		/** Dropdown selections retain captured story and suppress overtaken failures. */
		function selectVariant(variantId) {
			if (!active || !valid.value || !story.value?.variants.some((variant) => variant.id === variantId)) return;
			const current = ++generation;
			session.selection.select({
				storyId: target.storyId,
				variantId
			}).catch((value) => {
				if (active && generation === current && snapshot.value.selection?.variantId === variantId) error(value);
			});
		}
		return () => {
			if (!valid.value) return slots.error?.() ?? h("div", { role: "alert" }, "Embedded target is unavailable");
			const selected = snapshot.value.selection.variantId;
			const variant = story.value.variants.find((variant) => variant.id === selected);
			return h("section", {
				"class": "histoire-embed",
				"aria-label": props.scope === "story" ? `Embedded story: ${story.value.title}` : `Embedded variant: ${variant.title}`
			}, [h("header", { class: "histoire-embed-header" }, [h("strong", props.scope === "story" ? story.value.title : variant.title), props.scope === "story" ? h(HstSelect, {
				"layout": "inline",
				"aria-label": "Variant",
				"modelValue": selected,
				"options": story.value.variants.map((variant) => ({
					value: variant.id,
					label: variant.title
				})),
				"onUpdate:modelValue": selectVariant
			}) : null]), h("div", { class: "histoire-embed-workspace" }, [h("main", {
				"ref": canvas,
				"class": "histoire-embed-canvas",
				"aria-label": "Canvas"
			}, [h(HistoirePreview, {
				padding: props.padding,
				onReady: () => active && emit("ready"),
				onError: error
			}, slots.canvas)]), panels.value.length ? h(EmbedPanels, {
				panels: panels.value,
				onError: error
			}) : null])]);
		};
	}
});
/** Read explicit caller session from nearest native provider. */
function useHistoireSession() {
	return useHistoireContext().session;
}
/** Provider reuses its snapshot observer to retire local intent without another SDK subscription. */
function createHistoirePanelNavigation(snapshot) {
	const docs = shallowRef(null);
	const tab = shallowRef(null);
	let active = true;
	/** Exact source and selection prevent delayed activation from claiming another provider target. */
	function current(intent, value) {
		return value.status === "ready" && !value.stale && !!value.selection && getHistoireTargetKey(value.selection) === getHistoireTargetKey(intent.target) && value.source?.sourceId === intent.source.sourceId && value.source.epoch === intent.source.epoch && value.source.revision === intent.source.revision;
	}
	return {
		/** Readonly reactive intent consumed only by this provider's native panels. */
		docs: shallowReadonly(docs),
		/** Readonly reactive inspector tab request (qualified `builtin:` or plugin id). */
		tab: shallowReadonly(tab),
		/** Plugin navigation asks this provider's explorer panels to show one tab. */
		requestTab(id) {
			if (active) tab.value = { id };
		},
		/** Admit activation against its original source/target; only docs publish local panel intent. */
		showDocs(result, source) {
			if (!active || !source) return false;
			const intent = {
				target: result.target,
				source,
				anchor: result.anchor ?? ""
			};
			if (!current(intent, snapshot())) return false;
			if (result.kind === "docs") docs.value = intent;
			return true;
		},
		/** Source, navigation and disconnect publications retire old panel anchors immediately. */
		synchronize(value) {
			if (docs.value && !current(docs.value, value)) docs.value = null;
		},
		/** Explicit tab choice or provider session replacement owns local intent retirement. */
		clear() {
			docs.value = null;
			tab.value = null;
		},
		/** Provider teardown cannot publish another panel activation. */
		close() {
			active = false;
			docs.value = null;
			tab.value = null;
		}
	};
}
/** Project palette stays on owning provider; channels/alpha also feed peer controls and replicas. */
function getHistoireThemeVariables(config, dark) {
	const variables = {};
	for (const [color, shades] of Object.entries(config?.theme.colors ?? {})) for (const [shade, input] of Object.entries(shades)) {
		const value = resolveHistoireColorChannels(input);
		if (!value) continue;
		const name = `--_histoire-color-${color}-${shade}`;
		variables[name] = value.channels;
		variables[`${name}-alpha`] = value.alpha;
	}
	const overrides = getHistoireSemanticThemeOverrides(config?.theme.colors, dark);
	Object.assign(variables, overrides);
	for (const name of Object.keys(overrides)) {
		if (!name.endsWith("-rgb")) continue;
		const role = name.slice(0, -4);
		variables[role] = `rgb(var(${name}) / var(${role}-alpha, ${role === "--histoire-accent-soft" && dark ? ".12" : "1"}))`;
	}
	return variables;
}
/** Explicit session provider with local theme, overlay, measurement and resource ownership. */
var HistoireProvider = defineComponent({
	name: "HistoireProvider",
	inheritAttrs: false,
	props: {
		/** Caller connects/disposes this controller. */
		session: {
			type: Object,
			required: true
		},
		/**
		* Caller-owned extension host whose contributions native parts render. Never disposed by the
		* provider, kept across session replacement; nested providers without it reuse the nearest one.
		*/
		extensions: {
			type: Object,
			default: void 0
		}
	},
	emits: { 
	/** Async child mount/cleanup failures; never dropped as unhandled rejections. */
error: (_error) => true },
	setup(props, { attrs, slots, emit }) {
		const root = shallowRef(null);
		const overlay = shallowRef(null);
		const size = shallowRef({
			width: 0,
			height: 0
		});
		const snapshot = shallowRef(props.session.getSnapshot());
		const panels = createHistoirePanelNavigation(() => toRaw(props.session).getSnapshot());
		const generation = shallowRef(0);
		const ownHost = () => props.extensions ? markRaw(toRaw(props.extensions)) : void 0;
		const plugins = createProviderExtensions({
			own: ownHost,
			inherited: inject(histoireExtensionsKey, void 0),
			session: () => toRaw(props.session),
			panels
		});
		provideHistoireExtensions(() => plugins.state.host);
		provideNativeWorkbenchComponents();
		const systemDark = shallowRef(false);
		const dark = computed(() => snapshot.value.settings.colorScheme === "dark" || snapshot.value.settings.colorScheme === "auto" && systemDark.value);
		const paletteRevision = computed(() => snapshot.value.status === "ready" && snapshot.value.source ? JSON.stringify([snapshot.value.source.epoch, snapshot.value.source.revision]) : "");
		const theme = computed(() => {
			return getHistoireThemeVariables(paletteRevision.value ? getHistoireSessionDescriptor(toRaw(props.session)).config : void 0, dark.value);
		});
		const resources = /* @__PURE__ */ new Set();
		/** One subscription publishes both canonical snapshot and local navigation retirement. */
		function synchronize(value) {
			panels.synchronize(value);
			plugins.synchronize(value);
			snapshot.value = value;
		}
		let stop = props.session.subscribe(synchronize);
		let removed = false;
		let stopMedia;
		let stopShortcuts;
		/** Observe teardown failures and report child errors through live provider boundary. */
		function reportError(error) {
			emit("error", error);
		}
		/** Capture one teardown immediately, release once even if both scopes unmount. */
		function own(cleanup) {
			let active = true;
			const dispose = () => {
				if (!active) return;
				active = false;
				resources.delete(dispose);
				try {
					Promise.resolve(cleanup()).catch(reportError);
				} catch (error) {
					reportError(error);
				}
			};
			if (removed) dispose();
			else resources.add(dispose);
			return dispose;
		}
		const context = {
			get session() {
				return toRaw(props.session);
			},
			root,
			overlay,
			size: readonly(size),
			panels,
			own,
			reportError,
			extensions: plugins.state
		};
		provide(histoireContextKey, context);
		provideHistoireControls({
			overlay,
			dark
		});
		watch(() => props.session, (session) => {
			for (const dispose of Array.from(resources)) dispose();
			stop();
			panels.clear();
			plugins.replace();
			snapshot.value = session.getSnapshot();
			stop = session.subscribe(synchronize);
			generation.value++;
		}, { flush: "sync" });
		/** Keep one size observer bound to the current provider root. */
		const stopRootSize = watch(root, (element, _previous, onCleanup) => {
			if (!element) {
				size.value = {
					width: 0,
					height: 0
				};
				return;
			}
			const observedRoot = element;
			let active = true;
			/** Reject queued callbacks after replacement, including A/B/A root reuse. */
			function publish(width, height) {
				if (!active || removed || root.value !== observedRoot) return;
				size.value = {
					width,
					height
				};
			}
			const bounds = observedRoot.getBoundingClientRect();
			publish(bounds.width, bounds.height);
			const Observer = observedRoot.ownerDocument.defaultView?.ResizeObserver;
			if (!Observer) {
				onCleanup(() => active = false);
				return;
			}
			const observer = new Observer((entries) => {
				if (!active || removed || root.value !== observedRoot) return;
				const content = entries.find((entry) => entry.target === observedRoot)?.contentRect;
				if (content) publish(content.width, content.height);
			});
			onCleanup(() => {
				active = false;
				observer.disconnect();
			});
			observer.observe(observedRoot);
		}, {
			flush: "post",
			immediate: true
		});
		onMounted(() => {
			if (!root.value) return;
			stopShortcuts = bindPluginShortcuts(root.value, plugins.state, reportError);
			const media = root.value.ownerDocument.defaultView?.matchMedia?.("(prefers-color-scheme: dark)");
			if (media) {
				systemDark.value = media.matches;
				const change = (event) => systemDark.value = event.matches;
				media.addEventListener("change", change);
				stopMedia = () => media.removeEventListener("change", change);
			}
		});
		onBeforeUnmount(() => {
			removed = true;
			stopRootSize();
			stopMedia?.();
			stopShortcuts?.();
			stop();
			for (const dispose of Array.from(resources)) dispose();
			panels.close();
			plugins.close();
		});
		return () => h("div", {
			...attrs,
			"ref": root,
			"class": [
				"histoire-provider",
				{ "htw-dark": dark.value },
				attrs.class
			],
			"data-histoire-appearance": dark.value ? "dark" : "light",
			"dir": snapshot.value.settings.textDirection,
			"style": [theme.value, attrs.style]
		}, [h("div", {
			class: "histoire-provider-content",
			key: generation.value
		}, slots.default?.()), h("div", {
			"ref": overlay,
			"class": "histoire-provider-overlays",
			"data-histoire-overlay": ""
		})]);
	}
});
//#endregion
export { HistoireProvider as n, useHistoireSession as r, HistoireEmbed as t };
