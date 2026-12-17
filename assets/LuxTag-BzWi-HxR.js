import { Bt as resolveDynamicComponent, Ft as openBlock, Jt as withCtx, Lt as renderList, bt as createVNode, ct as Fragment, gt as createElementBlock, ht as createCommentVNode, mt as createBlock, nn as normalizeClass, pt as createBaseVNode, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
//#region src/components/LuxTag.vue
var _sfc_main = /*@__PURE__*/ Object.assign({
	name: "LuxTag",
	status: "ready",
	release: "1.0.0",
	type: "Element"
}, {
	__name: "LuxTag",
	props: {
		/**
		* The type of tag. The `filter` option includes
		* a remove icon inside the tag.
		*/
		type: {
			type: String,
			default: "tag",
			validator: (value) => {
				return value.match(/(tag|filter)/);
			}
		},
		/**
		* Tag items are tags to be displayed to the user.
		* You can pass a `name` and `href` in a tag-items array.
		*/
		tagItems: {
			required: true,
			type: Array
		},
		/**
		* Sets the horizontal alignment of the item. `start`, `center`, or `end`.
		*/
		horizontal: {
			type: String,
			validator: (value) => {
				return value.match(/(start|center|end)/);
			}
		},
		/**
		* Sets the size of the item.
		*/
		size: {
			type: String,
			default: "medium",
			validator: (value) => {
				return value.match(/(small|medium|large)/);
			}
		},
		/**
		* Sets the label of the list.
		*/
		label: {
			type: String,
			default: ""
		}
	},
	setup(__props, { expose: __expose }) {
		__expose();
		/**
		* Tags are compact elements used for items that need to be labeled or categorized
		* using keywords that describe them. Tags are also used to represent applied filters.
		*
		* Multiple or single tags can be used to categorize items.
		*/
		function isPill(pill) {
			return pill === "pill";
		}
		function componentType(item) {
			if (item.hasOwnProperty("href")) return "a";
			else return "span";
		}
		const __returned__ = {
			isPill,
			componentType
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
var _hoisted_1 = ["aria-label"];
var _hoisted_2 = {
	key: 0,
	class: "prepend-icon"
};
var _hoisted_3 = ["innerHTML"];
var _hoisted_4 = {
	key: 1,
	class: "append-icon"
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_lux_icon_alert = resolveComponent("lux-icon-alert");
	const _component_lux_icon_approved = resolveComponent("lux-icon-approved");
	const _component_lux_icon_denied = resolveComponent("lux-icon-denied");
	const _component_lux_icon_clock = resolveComponent("lux-icon-clock");
	const _component_lux_icon_refresh = resolveComponent("lux-icon-refresh");
	const _component_lux_icon_reported = resolveComponent("lux-icon-reported");
	const _component_lux_icon_base = resolveComponent("lux-icon-base");
	return openBlock(), createElementBlock("ul", {
		class: normalizeClass(["lux-tag", [$props.type, $props.horizontal]]),
		"aria-label": $props.label
	}, [(openBlock(true), createElementBlock(Fragment, null, renderList($props.tagItems, (item, index) => {
		return openBlock(), createElementBlock("li", { key: item }, [(openBlock(), createBlock(resolveDynamicComponent($setup.componentType(item)), {
			key: index,
			href: item.href,
			class: normalizeClass([
				"lux-tag-item",
				$props.size,
				item.color,
				{ pill: $setup.isPill(item.style) }
			])
		}, {
			default: withCtx(() => [
				item.icon ? (openBlock(), createElementBlock("span", _hoisted_2, [createVNode(_component_lux_icon_base, {
					width: "14",
					height: "14"
				}, {
					default: withCtx(() => [
						item.icon === "alert" ? (openBlock(), createBlock(_component_lux_icon_alert, { key: 0 })) : createCommentVNode("v-if", true),
						item.icon === "approved" ? (openBlock(), createBlock(_component_lux_icon_approved, { key: 1 })) : createCommentVNode("v-if", true),
						item.icon === "denied" ? (openBlock(), createBlock(_component_lux_icon_denied, { key: 2 })) : createCommentVNode("v-if", true),
						item.icon === "clock" ? (openBlock(), createBlock(_component_lux_icon_clock, { key: 3 })) : createCommentVNode("v-if", true),
						item.icon === "refresh" ? (openBlock(), createBlock(_component_lux_icon_refresh, { key: 4 })) : createCommentVNode("v-if", true),
						item.icon === "reported" ? (openBlock(), createBlock(_component_lux_icon_reported, { key: 5 })) : createCommentVNode("v-if", true)
					]),
					_: 2
				}, 1024)])) : createCommentVNode("v-if", true),
				createBaseVNode("span", { innerHTML: item.name }, null, 8, _hoisted_3),
				$props.type === "filter" ? (openBlock(), createElementBlock("span", _hoisted_4, [createVNode(_component_lux_icon_base, {
					width: "14",
					height: "14"
				}, {
					default: withCtx(() => [createVNode(_component_lux_icon_denied)]),
					_: 1
				})])) : createCommentVNode("v-if", true)
			]),
			_: 2
		}, 1032, ["href", "class"]))]);
	}), 128))], 10, _hoisted_1);
}
var LuxTag_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxTag.vue"]]);
_sfc_main.__file = "src/components/LuxTag.vue";
//#endregion
export { LuxTag_default as t };
