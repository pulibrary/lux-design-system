import { $t as ref, Et as mergeModels, Ft as openBlock, Lt as renderList, Wt as useModel, Yt as withDirectives, at as withKeys, bt as createVNode, ct as Fragment, ft as computed, gt as createElementBlock, ht as createCommentVNode, in as toDisplayString, nn as normalizeClass, pt as createBaseVNode, yt as createTextVNode } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
//#region src/components/_LuxHamburger.vue
var _sfc_main$2 = /*@__PURE__*/ Object.assign({
	name: "LuxHamburger",
	status: "ready",
	release: "1.0.0",
	type: "Element"
}, {
	__name: "_LuxHamburger",
	setup(__props, { expose: __expose }) {
		__expose();
		/**
		* Used in conjunction with LuxMenuBar to display a menu on narrow screens.
		*/
		const __returned__ = {};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
var _hoisted_1$2 = { class: "hamburger-box" };
function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("span", _hoisted_1$2, [..._cache[0] || (_cache[0] = [createBaseVNode("span", { class: "hamburger-inner" }, null, -1)])]);
}
var _LuxHamburger_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$2, [
	["render", _sfc_render$2],
	["__scopeId", "data-v-df012ea9"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/_LuxHamburger.vue"]
]);
_sfc_main$2.__file = "src/components/_LuxHamburger.vue";
//#endregion
//#region src/components/_LuxMenuBarLabel.vue
var _sfc_main$1 = {
	__name: "_LuxMenuBarLabel",
	props: { item: Object },
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = {};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
};
var _hoisted_1$1 = ["innerHTML"];
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
	return $props.item.unsafe_name ? (openBlock(), createElementBlock("span", {
		key: 0,
		innerHTML: $props.item.unsafe_name
	}, null, 8, _hoisted_1$1)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [createTextVNode(toDisplayString($props.item.name), 1)], 64));
}
var _LuxMenuBarLabel_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["render", _sfc_render$1], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/_LuxMenuBarLabel.vue"]]);
_sfc_main$1.__file = "src/components/_LuxMenuBarLabel.vue";
//#endregion
//#region src/components/LuxMenuBar.vue
/**
* Used as main page navigation in templates.
*/
var _sfc_main = /*@__PURE__*/ Object.assign({
	name: "LuxMenuBar",
	status: "ready",
	release: "1.0.0",
	type: "Pattern"
}, {
	__name: "LuxMenuBar",
	props: /*@__PURE__*/ mergeModels({
		/**
		* The html element types used for the nav bar. Passing 'href' in menuItems
		* will only work if type = "links".
		* `links, buttons`
		*/
		type: {
			type: String,
			default: "links",
			validator: (value) => {
				return value.match(/(links|buttons|main-menu)/);
			}
		},
		/**
		* State which tab is active when initiated (using name of the component).
		*/
		active: {
			required: false,
			type: String
		},
		/**
		* Menu items are options to be displayed to the user.  They have several possible properties:
		* <dl><dt><code>name</code></dt><dd>The text that is displayed for this menu item</dd>
		* <dt><code>href</code></dt><dd>If the type is links or main-menu, the url that the menu item links to.</dd>
		* <dt><code>target</code></dt><dd>If the type is links or main-menu, where to display the linked URL (for example, <code>_blank</code> for a new tab).</dd>
		* <dt><code>children</code></dt><dd>An array of items that should display below the current item hierarchically.</dd>
		* <dt><code>disabled</code></dt><dd>If the type is buttons, whether or not the button should be disabled.</dd>
		* <dt><code>component</code></dt><dd>Optional. An identifier you can use in conjunction with the <code>active</code> prop.</dd>
		* <dt><code>unsafe_name</code></dt><dd>Optional. If you need to include some arbitrary HTML in the menu item text, you can here and it will override the label provided in <code>name</code>.  Don't bind the <code>unsafe_name</code> property to any user-provided value, since it does not have Cross-Site Scripting protections (<code>name</code> does have these protections).</dd>
		* <dt><code>method</code></dt><dd>Optional. For use in conjunction with Rails applications that use UJS to link to non-GET HTTP methods, like POST or DELETE.  To mimic a Rails link_to helper for an item, pass the HTTP method with a `method` property.</dd>
		* </dl>
		*/
		menuItems: {
			required: true,
			type: Array
		},
		/**
		* Whether the header is dark, shade, or light. Default is set to dark.
		*/
		theme: {
			type: String,
			default: "dark",
			validator: (value) => {
				return value.match(/(dark|shade|light)/);
			}
		}
	}, {
		"active": {},
		"activeModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels(["input", "menu-item-clicked"], ["update:active"]),
	setup(__props, { expose: __expose, emit: __emit }) {
		__expose();
		const props = __props;
		const emit = __emit;
		function menuItemClicked(value) {
			emit("menu-item-clicked", value);
		}
		const isVisible = ref(false);
		const activeModel = useModel(__props, "active");
		const localActive = computed({
			get() {
				return activeModel;
			},
			set(val) {
				emit("input", val);
			}
		});
		const activeItem = ref("");
		function setActiveItem(index) {
			if (activeItem.value === index) activeItem.value = "";
			else activeItem.value = index;
		}
		function hide() {
			activeItem.value = "";
		}
		function hideIfExitingMenu(event) {
			if (event.currentTarget?.closest(".lux-has-children") !== event.relatedTarget?.closest(".lux-has-children")) hide();
		}
		const __returned__ = {
			props,
			emit,
			menuItemClicked,
			isVisible,
			activeModel,
			localActive,
			activeItem,
			setActiveItem,
			hide,
			hideIfExitingMenu,
			vClickOutside: {
				beforeMount: function(el, binding) {
					const bubble = binding.modifiers.bubble;
					const handler = (e) => {
						if (el.ariaExpanded === "true" && (bubble || !el.contains(e.target) && el !== e.target)) binding.value(e);
					};
					el.__vueClickOutside__ = handler;
					document.addEventListener("click", handler);
				},
				unmounted: function(el, binding) {
					document.removeEventListener("click", el.__vueClickOutside__);
					el.__vueClickOutside__ = null;
				}
			},
			computed,
			ref,
			LuxHamburger: _LuxHamburger_default,
			LuxMenuBarLabel: _LuxMenuBarLabel_default
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
var _hoisted_1 = ["href", "onClick"];
var _hoisted_2 = {
	class: "lux-nav-children",
	"aria-label": "submenu"
};
var _hoisted_3 = [
	"href",
	"target",
	"onClick"
];
var _hoisted_4 = ["href", "onClick"];
var _hoisted_5 = [
	"href",
	"disabled",
	"onClick"
];
var _hoisted_6 = ["aria-expanded"];
var _hoisted_7 = [
	"aria-expanded",
	"data-method",
	"onClick",
	"onKeydown"
];
var _hoisted_8 = [
	"href",
	"target",
	"data-method",
	"onClick"
];
var _hoisted_9 = ["data-method", "onClick"];
var _hoisted_10 = [
	"href",
	"data-method",
	"target",
	"onClick"
];
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return $props.type === "links" ? (openBlock(), createElementBlock("nav", {
		key: 0,
		class: normalizeClass([
			"lux-nav",
			"lux-stack",
			$props.theme
		])
	}, [createBaseVNode("ul", null, [(openBlock(true), createElementBlock(Fragment, null, renderList($props.menuItems, (item, index) => {
		return openBlock(), createElementBlock("li", { key: index }, [item.children ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [(openBlock(), createElementBlock("a", {
			key: index,
			href: item.href,
			class: "lux-has-children lux-nav-item",
			"aria-haspopup": "true",
			onClick: ($event) => $setup.menuItemClicked($event, item)
		}, [createVNode($setup["LuxMenuBarLabel"], { item }, null, 8, ["item"])], 8, _hoisted_1)), createBaseVNode("ul", _hoisted_2, [(openBlock(true), createElementBlock(Fragment, null, renderList(item.children, ({ href, name, index, target }) => {
			return openBlock(), createElementBlock("li", { key: index }, [createBaseVNode("a", {
				href,
				target,
				class: "lux-nav-item",
				onClick: ($event) => $setup.menuItemClicked($event, item)
			}, toDisplayString(name), 9, _hoisted_3)]);
		}), 128))])], 64)) : (openBlock(), createElementBlock("a", {
			key: 1,
			href: item.href,
			class: "lux-nav-item",
			onClick: ($event) => $setup.menuItemClicked($event, item)
		}, [createVNode($setup["LuxMenuBarLabel"], { item }, null, 8, ["item"])], 8, _hoisted_4))]);
	}), 128))])], 2)) : $props.type === "buttons" ? (openBlock(), createElementBlock("div", {
		key: 1,
		class: normalizeClass(["lux-menu", $props.theme])
	}, [createBaseVNode("ul", null, [(openBlock(true), createElementBlock(Fragment, null, renderList($props.menuItems, (item, index) => {
		return openBlock(), createElementBlock("li", { key: item }, [(openBlock(), createElementBlock("button", {
			key: index,
			href: item.href,
			class: normalizeClass([
				"lux-menu-item",
				{ "lux-active": $setup.localActive === item.component },
				{ "lux-disabled": item.disabled },
				{ "lux-is-child": item.hasOwnProperty("parent") === true }
			]),
			disabled: item.disabled,
			onClick: ($event) => $setup.menuItemClicked($event, item),
			type: "button"
		}, [createVNode($setup["LuxMenuBarLabel"], { item }, null, 8, ["item"])], 10, _hoisted_5))]);
	}), 128))])], 2)) : $props.type === "main-menu" ? (openBlock(), createElementBlock("nav", {
		key: 2,
		class: normalizeClass([
			"lux-main-menu",
			"lux-stack",
			$props.theme
		]),
		"aria-label": "Main Navigation"
	}, [createBaseVNode("button", {
		"aria-haspopup": "true",
		"aria-label": "Main Menu",
		"aria-expanded": $setup.isVisible ? "true" : "false",
		class: normalizeClass(["lux-main-menu-toggle", { "is-active": $setup.isVisible }]),
		onClick: _cache[0] || (_cache[0] = ($event) => $setup.isVisible = !$setup.isVisible)
	}, [createVNode($setup["LuxHamburger"])], 10, _hoisted_6), createBaseVNode("ul", { class: normalizeClass(["lux-main-menu-list", { "lux-show": $setup.isVisible }]) }, [(openBlock(true), createElementBlock(Fragment, null, renderList($props.menuItems, (item, index) => {
		return openBlock(), createElementBlock("li", {
			key: index,
			class: normalizeClass({ "lux-has-children": item.children })
		}, [item.children ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [withDirectives((openBlock(), createElementBlock("button", {
			"aria-haspopup": "true",
			"aria-expanded": $setup.activeItem === index,
			class: "lux-submenu-toggle",
			"data-method": item.method,
			onClick: ($event) => $setup.setActiveItem(index),
			onKeydown: withKeys(($event) => $setup.setActiveItem(index), ["esc"]),
			onFocusout: $setup.hideIfExitingMenu
		}, [createVNode($setup["LuxMenuBarLabel"], { item }, null, 8, ["item"])], 40, _hoisted_7)), [[$setup["vClickOutside"], $setup.hide]]), createBaseVNode("ul", { class: normalizeClass({ "lux-show": index === $setup.activeItem }) }, [(openBlock(true), createElementBlock(Fragment, null, renderList(item.children, (child, index) => {
			return openBlock(), createElementBlock("li", { key: index }, [child.href ? (openBlock(), createElementBlock("a", {
				key: index,
				href: child.href,
				target: child.target,
				"data-method": child.method,
				class: "lux-nav-item",
				onClick: ($event) => $setup.menuItemClicked(child),
				onFocusout: $setup.hideIfExitingMenu
			}, [createVNode($setup["LuxMenuBarLabel"], { item: child }, null, 8, ["item"])], 40, _hoisted_8)) : (openBlock(), createElementBlock("button", {
				key: "{{ index }}-button",
				"data-method": child.method,
				class: "lux-nav-item",
				onClick: ($event) => $setup.menuItemClicked(child),
				onFocusout: $setup.hideIfExitingMenu
			}, [createVNode($setup["LuxMenuBarLabel"], { item: child }, null, 8, ["item"])], 40, _hoisted_9))]);
		}), 128))], 2)], 64)) : (openBlock(), createElementBlock("a", {
			key: index,
			href: item.href,
			"data-method": item.method,
			target: item.target,
			class: "lux-nav-item lux-nav-item-main",
			onClick: ($event) => $setup.menuItemClicked(item)
		}, [createVNode($setup["LuxMenuBarLabel"], { item }, null, 8, ["item"])], 8, _hoisted_10))], 2);
	}), 128))], 2)], 2)) : createCommentVNode("v-if", true);
}
var LuxMenuBar_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [
	["render", _sfc_render],
	["__scopeId", "data-v-f328bb9a"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxMenuBar.vue"]
]);
_sfc_main.__file = "src/components/LuxMenuBar.vue";
//#endregion
export { LuxMenuBar_default as t };
