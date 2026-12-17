import { h, createApp } from "./b-vue--8DWN1iH.js";
import { c as HistoireEvents, d as HistoireSearch, h as HistoireToolbar, p as HistoireStoryTree } from "./extensions-D4ZHok30-y7eVFxLk.js";
import { n as HistoireProvider } from "./src-BC3l2JoZ-BAfEMnCh.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/navigation-view-CUcmiKMz.js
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
//#endregion
export { createEmbedNavigationView };
