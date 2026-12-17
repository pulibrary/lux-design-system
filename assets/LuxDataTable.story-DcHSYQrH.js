import { Ft as openBlock, Jt as withCtx, bt as createVNode, mt as createBlock, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxDataTable_default } from "./LuxDataTable-BJpnuaXX.js";
//#region src/components/LuxDataTable.story.vue?vue&type=docs&index=0&lang.md
var LuxDataTable_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;lux-data-table caption=\"Staff Emails\" summary-label=\"Average\"</span></span>\n<span class=\"line\"><span>      :columns=\"[</span></span>\n<span class=\"line\"><span>        { 'name': 'id', 'display_name': 'Select Items', 'align': 'center', 'checkbox': true },</span></span>\n<span class=\"line\"><span>        'name',</span></span>\n<span class=\"line\"><span>        { 'name': 'email', 'display_name': 'Email Address', 'align': 'center', 'sortable': true },</span></span>\n<span class=\"line\"><span>        { 'name': 'birthday', 'datatype': 'date', 'sortable': true },</span></span>\n<span class=\"line\"><span>        { 'name': 'age', 'datatype': 'number', 'summary_value': '33', 'sortable': true }</span></span>\n<span class=\"line\"><span>      ]\"</span></span>\n<span class=\"line\"><span>      :json-data=\"[</span></span>\n<span class=\"line\"><span>        {'id': 1,'name': { value: 'foo', link: 'https://library.princeton.edu'},'email': 'foo@xxx.xxx', 'age': 30, 'birthday': 'March 4, 1989' },</span></span>\n<span class=\"line\"><span>        {'id': 2,'name': 'bar','email': 'bar@xxx.xxx', 'age': 44, 'birthday': 'October 4, 1975' },</span></span>\n<span class=\"line\"><span>        {'id': 3,'name': 'fez','email': 'fez@xxx.xxx', 'age': 19, 'birthday': 'May 14, 2000' },</span></span>\n<span class=\"line\"><span>        {'id': 4,'name': 'hey','email': 'hey@xxx.xxx', 'age': 19 , 'birthday': 'May 5, 2000'},</span></span>\n<span class=\"line\"><span>      ]\"/></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/LuxDataTable.story.vue
var _sfc_main = {
	__name: "LuxDataTable.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = { LuxDataTable: LuxDataTable_default };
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
		title: "LuxDataTable",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [createVNode(_component_Variant, { title: "Staff Emails" }, {
			default: withCtx(() => [createVNode($setup["LuxDataTable"], {
				caption: "Staff Emails",
				"summary-label": "Average",
				columns: [
					{
						name: "id",
						display_name: "Select Items",
						align: "center",
						checkbox: true
					},
					"name",
					{
						name: "email",
						display_name: "Email Address",
						align: "center",
						sortable: true
					},
					{
						name: "birthday",
						datatype: "date",
						sortable: true
					},
					{
						name: "age",
						datatype: "number",
						summary_value: "33",
						sortable: true
					}
				],
				"json-data": [
					{
						id: 1,
						name: {
							value: "foo",
							link: "https://library.princeton.edu"
						},
						email: "foo@xxx.xxx",
						age: 30,
						birthday: "March 4, 1989"
					},
					{
						id: 2,
						name: "bar",
						email: "bar@xxx.xxx",
						age: 44,
						birthday: "October 4, 1975"
					},
					{
						id: 3,
						name: "fez",
						email: "fez@xxx.xxx",
						age: 19,
						birthday: "May 14, 2000"
					},
					{
						id: 4,
						name: "hey",
						email: "hey@xxx.xxx",
						age: 19,
						birthday: "May 5, 2000"
					}
				]
			})]),
			_: 1
		})]),
		_: 1
	});
}
if (typeof LuxDataTable_story_vue_vue_type_docs_index_0_lang_default === "function") LuxDataTable_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxDataTable_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxDataTable.story.vue"]]);
_sfc_main.__file = "src/components/LuxDataTable.story.vue";
//#endregion
export { LuxDataTable_story_default as default };
