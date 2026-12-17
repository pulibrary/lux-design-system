import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Oj7U5EUj.js";
import { t as LuxDialog_default } from "./LuxDialog-CGIkTLcE.js";
import { t as LuxInputButton_default } from "./LuxInputButton-BCVBmFfp.js";
import { t as LuxInputRadio_default } from "./LuxInputRadio-CzifA4n0.js";
import { $t as ref, Ft as openBlock, Jt as withCtx, Kt as useTemplateRef, bt as createVNode, mt as createBlock, pt as createBaseVNode, yt as createTextVNode, zt as resolveComponent } from "./vendor-ogurhM8n.js";
// src/components/LuxDialog.story.vue?vue&type=docs&index=0&lang.md
var LuxDialog_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;template></span></span>\n<span class=\"line\"><span>      &#x3C;div></span></span>\n<span class=\"line\"><span>        &#x3C;lux-input-button @buttonClicked=\"myDialogRef.open()\">Open&#x3C;/lux-input-button></span></span>\n<span class=\"line\"><span>        &#x3C;lux-input-button @buttonClicked=\"myDialogRef.close()\">Close&#x3C;/lux-input-button></span></span>\n<span class=\"line\"><span></span></span>\n<span class=\"line\"><span>        &#x3C;lux-dialog ref=\"dialog\" :position=\"position\"></span></span>\n<span class=\"line\"><span>          Welcome to my dialog!</span></span>\n<span class=\"line\"><span>        &#x3C;/lux-dialog></span></span>\n<span class=\"line\"><span></span></span>\n<span class=\"line\"><span>                &#x3C;lux-input-radio @change=\"updatePosition($event)\"</span></span>\n<span class=\"line\"><span>            id=\"position\"</span></span>\n<span class=\"line\"><span>            vertical groupLabel=\"Modal position\"</span></span>\n<span class=\"line\"><span>            :options=\"[</span></span>\n<span class=\"line\"><span>                {name: 'position', value: 'centered', id: 'position-centered', checked: true},</span></span>\n<span class=\"line\"><span>                {name: 'position', value: 'inline', id: 'position-inline'}</span></span>\n<span class=\"line\"><span>            ]\"></span></span>\n<span class=\"line\"><span>            &#x3C;/lux-input-radio></span></span>\n<span class=\"line\"><span>      &#x3C;/div></span></span>\n<span class=\"line\"><span>    &#x3C;/template></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
// src/components/LuxDialog.story.vue
var _sfc_main = {
	__name: "LuxDialog.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const myDialogRef = useTemplateRef("dialog");
		const position = ref("centered");
		function updatePosition(newValue) {
			position.value = newValue;
		}
		const __returned__ = {
			myDialogRef,
			position,
			updatePosition,
			LuxDialog: LuxDialog_default,
			LuxInputButton: LuxInputButton_default,
			LuxInputRadio: LuxInputRadio_default,
			ref,
			useTemplateRef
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
		title: "LuxDialog",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [createVNode(_component_Variant, { title: "Open Close Welcome to my dialog!" }, {
			default: withCtx(() => [createBaseVNode("div", null, [
				createVNode($setup["LuxInputButton"], { onButtonClicked: _cache[0] || (_cache[0] = ($event) => $setup.myDialogRef.open()) }, {
					default: withCtx(() => [..._cache[3] || (_cache[3] = [createTextVNode("Open", -1)])]),
					_: 1
				}),
				createVNode($setup["LuxInputButton"], { onButtonClicked: _cache[1] || (_cache[1] = ($event) => $setup.myDialogRef.close()) }, {
					default: withCtx(() => [..._cache[4] || (_cache[4] = [createTextVNode("Close", -1)])]),
					_: 1
				}),
				createVNode($setup["LuxDialog"], {
					ref: "dialog",
					position: $setup.position
				}, {
					default: withCtx(() => [..._cache[5] || (_cache[5] = [createTextVNode(" Welcome to my dialog! ", -1)])]),
					_: 1
				}, 8, ["position"]),
				createVNode($setup["LuxInputRadio"], {
					onChange: _cache[2] || (_cache[2] = ($event) => $setup.updatePosition($event)),
					id: "position",
					vertical: "",
					groupLabel: "Modal position",
					options: [{
						name: "position",
						value: "centered",
						id: "position-centered",
						checked: true
					}, {
						name: "position",
						value: "inline",
						id: "position-inline"
					}]
				})
			])]),
			_: 1
		})]),
		_: 1
	});
}
if (typeof LuxDialog_story_vue_vue_type_docs_index_0_lang_default === "function") LuxDialog_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxDialog_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxDialog.story.vue"]]);
_sfc_main.__file = "src/components/LuxDialog.story.vue";
export { LuxDialog_story_default as default };
