const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/_virtual__histoire-config-1Lktk6ll.js","assets/_virtual__histoire-config-BtkK_3zk.js"])))=>i.map(i=>d[i]);
import { t as __vitePreload } from "./preload-helper-C-oUlkXR.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/workbench-plugin-id-BgjbPURy.js
/** Resolve npm identity through generation-owned installed metadata. */
async function workbenchPluginId(packageName) {
	const { installedPlugins } = await globalThis["__vitest_browser_runner__"].wrapDynamicImport(() => __vitePreload(() => import("./_virtual__histoire-config-1Lktk6ll.js"), __vite__mapDeps([0,1])));
	return installedPlugins.find((plugin) => plugin.packageName === packageName)?.id;
}
//#endregion
export { workbenchPluginId as t };
