import { Bt as resolveDynamicComponent, Ft as openBlock, Jt as withCtx, Rt as renderSlot, bt as createVNode, ht as createCommentVNode, mt as createBlock, nn as normalizeClass, yt as createTextVNode, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxDropdownMenu_default } from "./LuxDropdownMenu-BZ3Jgesy.js";
import { t as LuxGridContainer_default } from "./LuxGridContainer-D5f7tCN_.js";
//#region src/components/LuxGridItem.vue
var _sfc_main$1 = /*@__PURE__*/ Object.assign({
	name: "LuxGridItem",
	status: "ready",
	release: "1.0.0",
	type: "Element"
}, {
	__name: "LuxGridItem",
	props: {
		/**
		* The html element name used for the container.
		*/
		type: {
			type: String,
			default: "div"
		},
		/**
		* Sets the size of the column. Prefix with `sm-` or `lg-`. Based on a 12 column grid.
		* The inclusion of `auto` will set that grid item to have a width based on the width and height of the content.
		* The inclusion of `fill` will set the grid item to have a width based on the space available.
		*/
		columns: {
			type: String,
			default: ""
		},
		/**
		* Sets the order to lay out an item in a grid container.
		*/
		order: {
			type: String,
			default: ""
		},
		/**
		* Pushes grid items to the right side of the container.
		*/
		offset: {
			type: Boolean,
			default: false
		},
		/**
		* Sets the vertical alignment of the item. `start`, `center`, or `end`. For horizontal alignment, please look at the grid-container component.
		*/
		vertical: {
			type: String,
			default: ""
		}
	},
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = { props: __props };
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createBlock(resolveDynamicComponent($setup.props.type), { class: normalizeClass([
		"lux-col",
		$setup.props.columns,
		$setup.props.vertical,
		{ push: $setup.props.offset },
		$setup.props.order
	]) }, {
		default: withCtx(() => [createCommentVNode(" @slot The content of your grid item. "), renderSlot(_ctx.$slots, "default")]),
		_: 3
	}, 8, ["class"]);
}
var LuxGridItem_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["render", _sfc_render$1], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxGridItem.vue"]]);
_sfc_main$1.__file = "src/components/LuxGridItem.vue";
//#endregion
//#region src/components/LuxGridItem.story.vue?vue&type=docs&index=0&lang.md
var LuxGridItem_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;lux-grid-container></span></span>\n<span class=\"line\"><span>        &#x3C;lux-grid-item columns=\"lg-9 sm-6\">Grid items can be used to layout a page using a 12 column grid.&#x3C;/lux-grid-item></span></span>\n<span class=\"line\"><span>        &#x3C;!-- passing \"auto\" as a value in columns will size the grid item based on width and height of the item with space between each grid item --></span></span>\n<span class=\"line\"><span>        &#x3C;lux-grid-item columns=\"lg-3 sm-6 auto\" :offset=\"true\"></span></span>\n<span class=\"line\"><span>          &#x3C;lux-dropdown-menu type=\"links\" button-label=\"Select Options\" :menu-items=\"[</span></span>\n<span class=\"line\"><span>            {name: 'Vegetable', component: 'Vegetable', disabled: true},</span></span>\n<span class=\"line\"><span>            {name: 'Fruit', component: 'Fruit'},</span></span>\n<span class=\"line\"><span>            {name: 'Apple', component: 'Apple', parent: 'Fruit'},</span></span>\n<span class=\"line\"><span>            {name: 'Lettuce', component: 'Lettuce', parent: 'Vegetable'},</span></span>\n<span class=\"line\"><span>            {name: 'Carrot', component: 'Carrot', parent: 'Vegetable'},</span></span>\n<span class=\"line\"><span>            {name: 'Pear', component: 'Pear', parent: 'Fruit'},</span></span>\n<span class=\"line\"><span>          ]\">&#x3C;/lux-dropdown-menu></span></span>\n<span class=\"line\"><span>        &#x3C;/lux-grid-item></span></span>\n<span class=\"line\"><span>      &#x3C;/lux-grid-container></span></span>\n<span class=\"line\"><span>&#x3C;lux-grid-container horizontal=\"center\" style=\"height:200px;\"></span></span>\n<span class=\"line\"><span>        &#x3C;lux-grid-item columns=\"lg-3\" vertical=\"start\" style=\"border: 1px solid black; padding: 1rem;\">Grid items can be used to layout a page using a 12 column grid.&#x3C;/lux-grid-item></span></span>\n<span class=\"line\"><span>        &#x3C;lux-grid-item columns=\"lg-3 auto\" vertical=\"center\" style=\"border: 1px solid black; padding: 1rem;\" :offset=\"true\">Grid items can be used to layout a page using a 12 column grid.&#x3C;/lux-grid-item></span></span>\n<span class=\"line\"><span>        &#x3C;lux-grid-item columns=\"lg-3\" vertical=\"end\" style=\"border: 1px solid black; padding: 1rem;\">Grid items can be used to layout a page using a 12 column grid.&#x3C;/lux-grid-item></span></span>\n<span class=\"line\"><span>      &#x3C;/lux-grid-container></span></span>\n<span class=\"line\"><span>&#x3C;lux-grid-container horizontal=\"center\" style=\"height:200px;\"></span></span>\n<span class=\"line\"><span>        &#x3C;lux-grid-item columns=\"lg-3\" order=\"order-sm-3 order-lg-1\" vertical=\"start\" style=\"border: 1px solid black; padding: 1rem;\">First - Grid items can be used to layout a page using a 12 column grid.&#x3C;/lux-grid-item></span></span>\n<span class=\"line\"><span>        &#x3C;lux-grid-item columns=\"lg-3 auto\" order=\"order-sm-2 order-lg-2\" vertical=\"center\" style=\"border: 1px solid black; padding: 1rem;\" :offset=\"true\">Second - Grid items can be used to layout a page using a 12 column grid.&#x3C;/lux-grid-item></span></span>\n<span class=\"line\"><span>        &#x3C;lux-grid-item columns=\"lg-3\" order=\"order-sm-1 order-lg-3\" vertical=\"end\" style=\"border: 1px solid black; padding: 1rem;\">Third - Grid items can be used to layout a page using a 12 column grid.&#x3C;/lux-grid-item></span></span>\n<span class=\"line\"><span>      &#x3C;/lux-grid-container></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/LuxGridItem.story.vue
var _sfc_main = {
	__name: "LuxGridItem.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = {
			LuxGridItem: LuxGridItem_default,
			LuxDropdownMenu: LuxDropdownMenu_default,
			LuxGridContainer: LuxGridContainer_default
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_Variant = resolveComponent("Variant");
	const _component_Story = resolveComponent("Story");
	return openBlock(), createBlock(_component_Story, {
		title: "LuxGridItem",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [
			createVNode(_component_Variant, { title: "Grid items can be used to layout a page usi…" }, {
				default: withCtx(() => [createVNode($setup["LuxGridContainer"], null, {
					default: withCtx(() => [
						createVNode($setup["LuxGridItem"], { columns: "lg-9 sm-6" }, {
							default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode("Grid items can be used to layout a page using a 12 column grid.", -1)])]),
							_: 1
						}),
						createCommentVNode(" passing \"auto\" as a value in columns will size the grid item based on width and height of the item with space between each grid item "),
						createVNode($setup["LuxGridItem"], {
							columns: "lg-3 sm-6 auto",
							offset: true
						}, {
							default: withCtx(() => [createVNode($setup["LuxDropdownMenu"], {
								type: "links",
								"button-label": "Select Options",
								"menu-items": [
									{
										name: "Vegetable",
										component: "Vegetable",
										disabled: true
									},
									{
										name: "Fruit",
										component: "Fruit"
									},
									{
										name: "Apple",
										component: "Apple",
										parent: "Fruit"
									},
									{
										name: "Lettuce",
										component: "Lettuce",
										parent: "Vegetable"
									},
									{
										name: "Carrot",
										component: "Carrot",
										parent: "Vegetable"
									},
									{
										name: "Pear",
										component: "Pear",
										parent: "Fruit"
									}
								]
							})]),
							_: 1
						})
					]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "inline styling for demonstration purposes only" }, {
				default: withCtx(() => [createVNode($setup["LuxGridContainer"], {
					horizontal: "center",
					style: { "height": "200px" }
				}, {
					default: withCtx(() => [
						createVNode($setup["LuxGridItem"], {
							columns: "lg-3",
							vertical: "start",
							style: {
								"border": "1px solid black",
								"padding": "1rem"
							}
						}, {
							default: withCtx(() => [..._cache[1] || (_cache[1] = [createTextVNode("Grid items can be used to layout a page using a 12 column grid.", -1)])]),
							_: 1
						}),
						createVNode($setup["LuxGridItem"], {
							columns: "lg-3 auto",
							vertical: "center",
							style: {
								"border": "1px solid black",
								"padding": "1rem"
							},
							offset: true
						}, {
							default: withCtx(() => [..._cache[2] || (_cache[2] = [createTextVNode("Grid items can be used to layout a page using a 12 column grid.", -1)])]),
							_: 1
						}),
						createVNode($setup["LuxGridItem"], {
							columns: "lg-3",
							vertical: "end",
							style: {
								"border": "1px solid black",
								"padding": "1rem"
							}
						}, {
							default: withCtx(() => [..._cache[3] || (_cache[3] = [createTextVNode("Grid items can be used to layout a page using a 12 column grid.", -1)])]),
							_: 1
						})
					]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "inline styling for demonstration purposes only (1)" }, {
				default: withCtx(() => [createVNode($setup["LuxGridContainer"], {
					horizontal: "center",
					style: { "height": "200px" }
				}, {
					default: withCtx(() => [
						createVNode($setup["LuxGridItem"], {
							columns: "lg-3",
							order: "order-sm-3 order-lg-1",
							vertical: "start",
							style: {
								"border": "1px solid black",
								"padding": "1rem"
							}
						}, {
							default: withCtx(() => [..._cache[4] || (_cache[4] = [createTextVNode("First - Grid items can be used to layout a page using a 12 column grid.", -1)])]),
							_: 1
						}),
						createVNode($setup["LuxGridItem"], {
							columns: "lg-3 auto",
							order: "order-sm-2 order-lg-2",
							vertical: "center",
							style: {
								"border": "1px solid black",
								"padding": "1rem"
							},
							offset: true
						}, {
							default: withCtx(() => [..._cache[5] || (_cache[5] = [createTextVNode("Second - Grid items can be used to layout a page using a 12 column grid.", -1)])]),
							_: 1
						}),
						createVNode($setup["LuxGridItem"], {
							columns: "lg-3",
							order: "order-sm-1 order-lg-3",
							vertical: "end",
							style: {
								"border": "1px solid black",
								"padding": "1rem"
							}
						}, {
							default: withCtx(() => [..._cache[6] || (_cache[6] = [createTextVNode("Third - Grid items can be used to layout a page using a 12 column grid.", -1)])]),
							_: 1
						})
					]),
					_: 1
				})]),
				_: 1
			})
		]),
		_: 1
	});
}
if (typeof LuxGridItem_story_vue_vue_type_docs_index_0_lang_default === "function") LuxGridItem_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxGridItem_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxGridItem.story.vue"]]);
_sfc_main.__file = "src/components/LuxGridItem.story.vue";
//#endregion
export { LuxGridItem_story_default as default };
