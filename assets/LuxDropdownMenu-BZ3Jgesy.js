import { $t as ref, Bt as resolveDynamicComponent, Ft as openBlock, Jt as withCtx, Yt as withDirectives, bt as createVNode, in as toDisplayString, mt as createBlock, nn as normalizeClass, yt as createTextVNode } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxInputButton_default } from "./LuxInputButton-Ca4RGDCX.js";
import { t as LuxMenuBar_default } from "./LuxMenuBar-n8cgCCqq.js";
//#region src/components/LuxDropdownMenu.vue
/**
* Dropdowns allows a user to select a value from a series of options. Note that a simple,
* two-level hierarchy (not recursive) is possible by adding a `children` property
* to the item and supplying sub-items using the same syntax as the top level items.
*/
var _sfc_main = /*@__PURE__*/ Object.assign({
	name: "LuxDropdownMenu",
	status: "ready",
	release: "1.0.0",
	type: "Pattern"
}, {
	__name: "LuxDropdownMenu",
	props: {
		element: {
			type: String,
			default: "div"
		},
		/**
		* The menu items in the dropdown
		*/
		buttonLabel: {
			type: String,
			default: "Dropdown"
		},
		/**
		* Whether the dropdown includes links or buttons as menu items
		* `links, buttons`
		*/
		type: {
			type: String,
			default: "buttons",
			validator: (value) => {
				return value.match(/(links|buttons)/);
			}
		},
		/**
		* An array of item (and sub-item) options for the DropdownMenu. Properties
		* for menuItems are described in the LuxMenuBar pattern.
		*/
		menuItems: {
			type: Array,
			default() {
				return ["div"];
			}
		},
		/**
		* Alignment of menu items (not currently working)
		* `left, right`
		*/
		align: {
			type: String,
			default: "left",
			validator: (value) => {
				return value.match(/(left|right)/);
			}
		},
		/**
		* Sets the size of the dropdown menu area `small, medium, large`
		*/
		size: {
			type: String,
			default: "medium",
			validator: (value) => {
				return value.match(/(small|medium|large)/);
			}
		}
	},
	emits: ["button-clicked", "menu-item-clicked"],
	setup(__props, { expose: __expose, emit: __emit }) {
		__expose();
		const props = __props;
		const emit = __emit;
		const isVisible = ref(false);
		function hide() {
			isVisible.value = false;
		}
		function buttonClicked(value) {
			isVisible.value = !isVisible.value;
			emit("button-clicked", value);
		}
		function menuItemClicked(value) {
			isVisible.value = false;
			emit("menu-item-clicked", value);
		}
		const __returned__ = {
			props,
			emit,
			isVisible,
			hide,
			buttonClicked,
			menuItemClicked,
			vClickOutside: {
				beforeMount: function(el, binding) {
					const bubble = binding.modifiers.bubble;
					const handler = (e) => {
						if (bubble || !el.contains(e.target) && el !== e.target) binding.value(e);
					};
					el.__vueClickOutside__ = handler;
					document.addEventListener("click", handler);
				},
				unmounted: function(el, binding) {
					document.removeEventListener("click", el.__vueClickOutside__);
					el.__vueClickOutside__ = null;
				}
			},
			ref,
			LuxInputButton: LuxInputButton_default,
			LuxMenuBar: LuxMenuBar_default
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return withDirectives((openBlock(), createBlock(resolveDynamicComponent($props.element), { class: normalizeClass(["lux-dropdown-menu", $props.size]) }, {
		default: withCtx(() => [createVNode($setup["LuxInputButton"], {
			onButtonClicked: _cache[0] || (_cache[0] = ($event) => $setup.buttonClicked($event)),
			class: "lux-dropdown-button",
			variation: "dropdown",
			size: $props.size
		}, {
			default: withCtx(() => [createTextVNode(toDisplayString($props.buttonLabel), 1)]),
			_: 1
		}, 8, ["size"]), createVNode($setup["LuxMenuBar"], {
			class: normalizeClass({ "lux-show": $setup.isVisible }),
			onMenuItemClicked: _cache[1] || (_cache[1] = ($event) => $setup.menuItemClicked($event)),
			type: $props.type,
			active: "All",
			"menu-items": $props.menuItems
		}, null, 8, [
			"class",
			"type",
			"menu-items"
		])]),
		_: 1
	}, 8, ["class"])), [[$setup["vClickOutside"], $setup.hide]]);
}
var LuxDropdownMenu_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [
	["render", _sfc_render],
	["__scopeId", "data-v-4dce0a16"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxDropdownMenu.vue"]
]);
_sfc_main.__file = "src/components/LuxDropdownMenu.vue";
//#endregion
export { LuxDropdownMenu_default as t };
