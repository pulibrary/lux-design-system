import { defineComponent, h, createApp } from "./b-vue--8DWN1iH.js";
import { E as provideHistoireTestsModel, m as HistoireTests, y as createHistoireTestsModel } from "./extensions-D4ZHok30-y7eVFxLk.js";
import { n as HistoireProvider } from "./src-BC3l2JoZ-BAfEMnCh.js";
import { t as createHistoireTestsCollector } from "./internal-BOzwU0KU-DANgfuqx.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/tests-view-C874iurL.js
/** Test view collects definitions automatically but leaves assertion execution explicit. */
function createEmbedTestsView(context) {
	const model = createHistoireTestsModel(context.session);
	const collector = createHistoireTestsCollector(context.session, model);
	const Root = defineComponent({ 
	/** Provides one session-scoped model to the collector and native panel. */
setup: () => {
		provideHistoireTestsModel(model);
		return () => h(HistoireProvider, { session: context.session }, { default: () => h(HistoireTests) });
	} });
	const app = createApp(Root);
	try {
		app.mount(context.container);
	} catch (error) {
		collector.close();
		app.unmount();
		throw error;
	}
	return {
		ready: Promise.resolve(),
		/** Retires collection before unmounting provider-owned native controls. */
		close: () => {
			collector.close();
			app.unmount();
		}
	};
}
//#endregion
export { createEmbedTestsView };
