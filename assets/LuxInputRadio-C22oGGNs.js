import { Bt as resolveDynamicComponent, Ft as openBlock, Jt as withCtx, Lt as renderList, ct as Fragment, ft as computed, gt as createElementBlock, ht as createCommentVNode, in as toDisplayString, mt as createBlock, nn as normalizeClass, pt as createBaseVNode } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
//#region src/components/LuxInputRadio.vue
/**
* Radio buttons should only be used when a user can select one option.
* For multiple selections, use checkboxes.
*/
var _sfc_main = /*@__PURE__*/ Object.assign({
	name: "LuxInputRadio",
	status: "ready",
	release: "1.0.0",
	type: "Element",
	model: {
		prop: "checked",
		event: "change"
	}
}, {
	__name: "LuxInputRadio",
	props: {
		/**
		* If true, the radio buttons will be stacked vertically. Otherwise they will be horizontal (inline).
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
		groupLabel: {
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
		* Unique identifier of the form input field.
		*/
		id: {
			type: String,
			default: "",
			required: true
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
		function change(value) {
			emit("change", value);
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
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createBlock(resolveDynamicComponent($setup.wrapper), { class: "lux-input" }, {
		default: withCtx(() => [
			$props.groupLabel ? (openBlock(), createElementBlock("legend", _hoisted_1, toDisplayString($props.groupLabel), 1)) : createCommentVNode("v-if", true),
			(openBlock(true), createElementBlock(Fragment, null, renderList($props.options, (option) => {
				return openBlock(), createElementBlock("div", {
					class: normalizeClass(["lux-radio", { "lux-inline": !$props.vertical }]),
					key: option.id
				}, [createBaseVNode("input", {
					type: "radio",
					id: option.id,
					name: option.name,
					value: option.value,
					checked: option.checked,
					disabled: option.disabled,
					required: option.required,
					onChange: _cache[0] || (_cache[0] = ($event) => $setup.change($event.target.value)),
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
var LuxInputRadio_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [
	["render", _sfc_render],
	["__scopeId", "data-v-97288885"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxInputRadio.vue"]
]);
_sfc_main.__file = "src/components/LuxInputRadio.vue";
//#endregion
export { LuxInputRadio_default as t };
