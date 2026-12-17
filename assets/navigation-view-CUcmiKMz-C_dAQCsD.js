import { c as HistoireEvents, d as HistoireSearch, h as HistoireToolbar, p as HistoireStoryTree } from "./extensions-D4ZHok30-B5M4v-zt.js";
import { n as HistoireProvider } from "./src-BC3l2JoZ-DP-nobT3.js";
import { h, createApp } from "./b-vue-Da0clLYU.js";
// node_modules/@histoire/app/dist/bundled/chunks/navigation-view-CUcmiKMz.js
/** Independent data parts share parent proxy; no router, active session, or story loader. */
function createEmbedNavigationView(context, surface) {
	const component = {
		tree: HistoireStoryTree,
		search: HistoireSearch,
		toolbar: HistoireToolbar,
		events: HistoireEvents
	}[surface];
	const app = createApp({ render: () => h(HistoireProvider, { session: context.session }, { default: () => h(component) }) });
	app.mount(context.container);
	return {
		ready: Promise.resolve(),
		close: () => app.unmount()
	};
}
export { createEmbedNavigationView };
