import { Ft as openBlock, Jt as withCtx, bt as createVNode, mt as createBlock, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxMenuBar_default } from "./LuxMenuBar-n8cgCCqq.js";
//#region src/components/LuxMenuBar.story.vue?vue&type=docs&index=0&lang.md
var LuxMenuBar_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;lux-menu-bar type=\"main-menu\" active=\"Dashboard\" :menu-items=\"[</span></span>\n<span class=\"line\"><span>      {name: 'Dashboard', component: 'Dashboard', href: '/example/'},</span></span>\n<span class=\"line\"><span>      {name: 'Posts', component: 'Posts', href: '/example/'},</span></span>\n<span class=\"line\"><span>      {name: 'Requests', component: 'Requests', href: '/example/', children: [</span></span>\n<span class=\"line\"><span>        {name: 'New Travel Request', component: 'New Travel Request', href: '/example/'},</span></span>\n<span class=\"line\"><span>        {name: 'New Leave Request', component: 'New Leave Request', href: '/example/'}</span></span>\n<span class=\"line\"><span>      ]},</span></span>\n<span class=\"line\"><span>      {name: 'Users', component: 'Users', href: '/example/', children: [</span></span>\n<span class=\"line\"><span>        {name: 'External Site', component: 'External Site', href: 'http://princeton.edu', target: '_blank'},</span></span>\n<span class=\"line\"><span>        {name: 'Settings', component: 'Settings', href: '/example/'},</span></span>\n<span class=\"line\"><span>        {name: 'Logout', component: 'Logout', href: '/example/'}</span></span>\n<span class=\"line\"><span>      ]}</span></span>\n<span class=\"line\"><span>    ]\"/></span></span>\n<span class=\"line\"><span>&#x3C;lux-menu-bar type=\"links\" active=\"Dashboard\" :menu-items=\"[</span></span>\n<span class=\"line\"><span>      {name: 'Logout', component: 'Logout', href: '/logout'}]\" theme=\"light\"/></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/LuxMenuBar.story.vue
var _sfc_main = {
	__name: "LuxMenuBar.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = { LuxMenuBar: LuxMenuBar_default };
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
		title: "LuxMenuBar",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [createVNode(_component_Variant, { title: "main-menu" }, {
			default: withCtx(() => [createVNode($setup["LuxMenuBar"], {
				type: "main-menu",
				active: "Dashboard",
				"menu-items": [
					{
						name: "Dashboard",
						component: "Dashboard",
						href: "/example/"
					},
					{
						name: "Posts",
						component: "Posts",
						href: "/example/"
					},
					{
						name: "Requests",
						component: "Requests",
						href: "/example/",
						children: [{
							name: "New Travel Request",
							component: "New Travel Request",
							href: "/example/"
						}, {
							name: "New Leave Request",
							component: "New Leave Request",
							href: "/example/"
						}]
					},
					{
						name: "Users",
						component: "Users",
						href: "/example/",
						children: [
							{
								name: "External Site",
								component: "External Site",
								href: "http://princeton.edu",
								target: "_blank"
							},
							{
								name: "Settings",
								component: "Settings",
								href: "/example/"
							},
							{
								name: "Logout",
								component: "Logout",
								href: "/example/"
							}
						]
					}
				]
			})]),
			_: 1
		}), createVNode(_component_Variant, { title: "links" }, {
			default: withCtx(() => [createVNode($setup["LuxMenuBar"], {
				type: "links",
				active: "Dashboard",
				"menu-items": [{
					name: "Logout",
					component: "Logout",
					href: "/logout"
				}],
				theme: "light"
			})]),
			_: 1
		})]),
		_: 1
	});
}
if (typeof LuxMenuBar_story_vue_vue_type_docs_index_0_lang_default === "function") LuxMenuBar_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxMenuBar_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxMenuBar.story.vue"]]);
_sfc_main.__file = "src/components/LuxMenuBar.story.vue";
//#endregion
export { LuxMenuBar_story_default as default };
