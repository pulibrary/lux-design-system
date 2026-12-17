import { Bt as resolveDynamicComponent, Ft as openBlock, Jt as withCtx, Lt as renderList, bt as createVNode, ct as Fragment, ft as computed, gt as createElementBlock, ht as createCommentVNode, in as toDisplayString, mt as createBlock, nn as normalizeClass, pt as createBaseVNode, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
//#region src/components/LuxInputCheckbox.vue
/**
* Form Inputs are used to allow users to provide text input when the expected
* input is short. Form Input has a range of options and supports several text
* formats including numbers. For longer input, use the `FormTextarea` element.
*/
var _sfc_main$1 = /*@__PURE__*/ Object.assign({
	name: "LuxInputCheckbox",
	status: "ready",
	release: "1.0.0",
	type: "Element",
	model: {
		prop: "checked",
		event: "change"
	}
}, {
	__name: "LuxInputCheckbox",
	props: {
		/**
		* If true, the checkboxes will be stacked vertically. Otherwise they will be horizontal (inline).
		*/
		vertical: {
			type: Boolean,
			default: false
		},
		/**
		* The available options to check. Option properties are: id, value, disabled, required, checked
		*/
		options: {
			required: true,
			type: Array
		},
		/**
		* The label of the form input field.
		*/
		label: {
			type: String,
			default: ""
		},
		/**
		* The validation message a user should get.
		*/
		errormessage: {
			type: String,
			default: ""
		},
		/**
		* The html element name used for the wrapper.
		* `div, section`
		*/
		groupLabel: {
			type: String,
			default: ""
		},
		/**
		* Whether the form input field is disabled or not.
		* `true, false`
		*/
		disabled: {
			type: Boolean,
			default: false
		},
		/**
		* Whether the form input field is required or not.
		* `true, false`
		*/
		required: {
			type: Boolean,
			default: false
		},
		/**
		* Manually trigger input field’s hover state.
		* `true, false`
		*/
		hover: {
			type: Boolean,
			default: false
		},
		/**
		* Manually trigger input field’s focus state.
		* `true, false`
		*/
		focus: {
			type: Boolean,
			default: false
		}
	},
	emits: ["change", "inputblur"],
	setup(__props, { expose: __expose, emit: __emit }) {
		__expose();
		const props = __props;
		const emit = __emit;
		function change(event) {
			emit("change", event.target.checked);
		}
		function inputblur(value) {
			emit("inputblur", value);
		}
		const __returned__ = {
			props,
			emit,
			change,
			inputblur,
			wrapper: computed(() => props.groupLabel.length ? "fieldset" : "div"),
			computed
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
var _hoisted_1 = { key: 0 };
var _hoisted_2 = [
	"id",
	"name",
	"value",
	"checked",
	"disabled",
	"required"
];
var _hoisted_3 = ["for"];
var _hoisted_4 = ["for"];
var _hoisted_5 = {
	key: 1,
	role: "alert",
	class: "lux-error"
};
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createBlock(resolveDynamicComponent($setup.wrapper), { class: "lux-input" }, {
		default: withCtx(() => [
			$props.groupLabel ? (openBlock(), createElementBlock("legend", _hoisted_1, toDisplayString($props.groupLabel), 1)) : createCommentVNode("v-if", true),
			(openBlock(true), createElementBlock(Fragment, null, renderList($props.options, (option) => {
				return openBlock(), createElementBlock("div", {
					class: normalizeClass(["lux-checkbox", { "lux-inline": !$props.vertical }]),
					key: option.id
				}, [createBaseVNode("input", {
					type: "checkbox",
					id: option.id,
					name: $props.label,
					value: option.value,
					checked: option.checked,
					disabled: option.disabled,
					required: option.required,
					onChange: _cache[0] || (_cache[0] = ($event) => $setup.change($event)),
					onBlur: _cache[1] || (_cache[1] = ($event) => $setup.inputblur($event.target))
				}, null, 40, _hoisted_2), option.label ? (openBlock(), createElementBlock("label", {
					key: 0,
					for: option.id
				}, toDisplayString(option.label), 9, _hoisted_3)) : (openBlock(), createElementBlock("label", {
					key: 1,
					for: option.id
				}, toDisplayString(option.value), 9, _hoisted_4))], 2);
			}), 128)),
			$props.errormessage ? (openBlock(), createElementBlock("div", _hoisted_5, toDisplayString($props.errormessage), 1)) : createCommentVNode("v-if", true)
		]),
		_: 1
	});
}
var LuxInputCheckbox_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [
	["render", _sfc_render$1],
	["__scopeId", "data-v-44d49ccc"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxInputCheckbox.vue"]
]);
_sfc_main$1.__file = "src/components/LuxInputCheckbox.vue";
//#endregion
//#region src/components/LuxInputCheckbox.story.vue?vue&type=docs&index=0&lang.md
var LuxInputCheckbox_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;lux-input-checkbox groupLabel=\"Where is my mind?\" :options=\"[{name: 'opt 1', value: 'In the clouds', id: 'checkbox-opt1', required: true}, {name: 'opt 2', value: 'I don\\'t know', id: 'checkbox-opt2', disabled: true}]\">&#x3C;/lux-input-checkbox></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/LuxInputCheckbox.story.vue
var _sfc_main = {
	__name: "LuxInputCheckbox.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = { LuxInputCheckbox: LuxInputCheckbox_default };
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
		title: "LuxInputCheckbox",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [createVNode(_component_Variant, { title: "Where is my mind?" }, {
			default: withCtx(() => [createVNode($setup["LuxInputCheckbox"], {
				groupLabel: "Where is my mind?",
				options: [{
					name: "opt 1",
					value: "In the clouds",
					id: "checkbox-opt1",
					required: true
				}, {
					name: "opt 2",
					value: "I don't know",
					id: "checkbox-opt2",
					disabled: true
				}]
			})]),
			_: 1
		})]),
		_: 1
	});
}
if (typeof LuxInputCheckbox_story_vue_vue_type_docs_index_0_lang_default === "function") LuxInputCheckbox_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxInputCheckbox_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxInputCheckbox.story.vue"]]);
_sfc_main.__file = "src/components/LuxInputCheckbox.story.vue";
//#endregion
export { LuxInputCheckbox_story_default as default };
