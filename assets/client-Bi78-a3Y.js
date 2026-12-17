import { v as MountStory_default } from "./vendor-Dus3wX5f.js";import { defineComponent, watch, ref, h, onBeforeUnmount, onMounted } from "./b-vue--8DWN1iH.js";import { withStoryExecution } from "./dist-AS4Ta3cT.js";
import { t as _virtual_$histoire_generated_global_setup_exports } from "./_virtual__histoire-generated-global-setup-ZVXoCboq.js";
import { n as virtual_$histoire_noop_exports } from "./virtual__histoire-noop-CuqvkUW4.js";
//#region node_modules/histoire/dist/node/builtin-plugins/vanilla-support/RenderStory.js
/**
* Setup modules in run order. Accessed through this array: a static
* `setup.setupVanilla` makes the bundler warn on every build whose setup
* file only has hooks for other frameworks.
*/
var setupModules = [_virtual_$histoire_generated_global_setup_exports, virtual_$histoire_noop_exports];
var RenderStory_default = defineComponent({
	name: "RenderStory",
	props: {
		variant: {
			type: Object,
			required: true
		},
		story: {
			type: Object,
			required: true
		},
		slotName: {
			type: String,
			default: "default"
		}
	},
	emits: { ready: () => true },
	setup(props, { emit }) {
		const sandbox = ref();
		let mounting = false;
		let app;
		let appHooks;
		async function unmountVariant() {
			if (app) {
				await app.onUnmount?.();
				if (appHooks) for (const hook of appHooks.onUnmount) await hook();
				app.el.parentNode.removeChild(app.el);
				app = null;
			}
		}
		async function mountVariant() {
			if (mounting) return;
			mounting = true;
			await unmountVariant();
			app = { el: document.createElement("div") };
			for (const setupModule of setupModules) {
				const setupVanilla = setupModule?.setupVanilla;
				if (typeof setupVanilla === "function") await withStoryExecution(() => setupVanilla({
					app,
					story: props.story,
					variant: props.variant
				}), sandbox.value);
			}
			if (typeof props.variant.setupApp === "function") await withStoryExecution(() => props.variant.setupApp({
				app,
				story: props.story,
				variant: props.variant
			}), sandbox.value);
			await withStoryExecution(() => app.onMount?.(), sandbox.value);
			appHooks = {
				onUpdate: [],
				onUnmount: []
			};
			const api = {
				el: app.el,
				state: props.variant.state,
				onUpdate: (cb) => {
					appHooks.onUpdate.push(cb);
				},
				onUnmount: (cb) => {
					appHooks.onUnmount.push(cb);
				}
			};
			const onMount = props.variant.slots()[props.slotName];
			await withStoryExecution(() => onMount(api), sandbox.value);
			sandbox.value.appendChild(app.el);
			emit("ready");
		}
		onMounted(async () => {
			if (props.variant.configReady) await mountVariant();
		});
		watch(() => props.variant, async (value) => {
			if (value.configReady && !mounting) {
				if (!app) await mountVariant();
			}
		}, { deep: true });
		watch(() => props.variant.state, async () => {
			if (appHooks) for (const hook of appHooks.onUpdate) await hook();
		}, { deep: true });
		onBeforeUnmount(() => {
			unmountVariant();
		});
		return { sandbox };
	},
	render() {
		return h("div", { ref: "sandbox" });
	}
});
//#endregion
//#region node_modules/histoire/dist/node/builtin-plugins/vanilla-support/client.js
function generateSourceCode() {}
//#endregion
export { MountStory_default as MountStory, RenderStory_default as RenderStory, generateSourceCode };
