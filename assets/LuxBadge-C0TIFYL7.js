import { Ft as openBlock, Rt as renderSlot, ft as computed, gt as createElementBlock, nn as normalizeClass } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
//#region src/components/LuxBadge.vue
/**
* Badge is a basic informational component with various color options.
*/
var _sfc_main = /*@__PURE__*/ Object.assign({
	name: "LuxBadge",
	status: "ready",
	release: "6.8.0",
	type: "Element"
}, {
	__name: "LuxBadge",
	props: { 
	/**
	* Sets the color for the badge.
	*/
color: {
		type: String,
		default: "green"
	} },
	setup(__props, { expose: __expose }) {
		__expose();
		const props = __props;
		const __returned__ = {
			props,
			badgeClass: computed(() => `lux-badge lux-badge-${props.color}`),
			computed
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("span", { class: normalizeClass($setup.badgeClass) }, [renderSlot(_ctx.$slots, "default")], 2);
}
var LuxBadge_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxBadge.vue"]]);
_sfc_main.__file = "src/components/LuxBadge.vue";
//#endregion
export { LuxBadge_default as t };
