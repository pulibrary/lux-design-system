import { h, createApp } from "./b-vue--8DWN1iH.js";
import { f as HistoireSource, s as HistoireDocs } from "./extensions-D4ZHok30-y7eVFxLk.js";
import { n as HistoireProvider } from "./src-BC3l2JoZ-BAfEMnCh.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/content-view-Bt49IYEM.js
/** Source-owned iframe renders same native parts against finite parent session proxy. */
function createEmbedContentView(context, surface) {
	const component = surface === "docs" ? HistoireDocs : HistoireSource;
	const app = createApp({ render: () => h(HistoireProvider, { session: context.session }, { default: () => h(component) }) });
	app.mount(context.container);
	return {
		ready: Promise.resolve(),
		close: () => app.unmount()
	};
}
//#endregion
export { createEmbedContentView };
