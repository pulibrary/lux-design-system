import { Ft as openBlock, gt as createElementBlock, pt as createBaseVNode } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
//#region src/components/icons/LuxIconDescending.vue
var _sfc_main = /*@__PURE__*/ Object.assign({
	name: "LuxIconDescending",
	status: "ready",
	release: "1.0.0",
	type: "Element"
}, {
	__name: "LuxIconDescending",
	setup(__props, { expose: __expose }) {
		__expose();
		/**
		* Icons are used to visually communicate core parts of the product and
		* available actions. Please be aware that all elements must have closing tags (not "self-closing").
		* To add additional icons, please consult [the instructions](/#/Adding%20Icons).
		*/
		const __returned__ = {};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("g", null, [..._cache[0] || (_cache[0] = [
		createBaseVNode("circle", {
			class: "st0",
			cx: "12",
			cy: "12",
			r: "2"
		}, null, -1),
		createBaseVNode("polygon", {
			class: "st1",
			points: "17.5,6.5 12,0.5 6.5,6.5 	"
		}, null, -1),
		createBaseVNode("polygon", {
			class: "st2",
			points: "6.5,17.5 12,23.5 17.5,17.5 	"
		}, null, -1)
	])]);
}
var LuxIconDescending_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [
	["render", _sfc_render],
	["__scopeId", "data-v-da7ef298"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/icons/LuxIconDescending.vue"]
]);
_sfc_main.__file = "src/components/icons/LuxIconDescending.vue";
//#endregion
export { LuxIconDescending_default as t };
