import { Bt as resolveDynamicComponent, Ft as openBlock, Jt as withCtx, Kt as useTemplateRef, Mt as onMounted, Ot as nextTick, bt as createVNode, ft as computed, gt as createElementBlock, ht as createCommentVNode, in as toDisplayString, mt as createBlock, nn as normalizeClass, pt as createBaseVNode } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxIconBase_default } from "./LuxIconBase-CxIhAgmO.js";
import { t as LuxIconAlert_default } from "./LuxIconAlert-BAUocm92.js";
import { t as LuxIconApproved_default } from "./LuxIconApproved-BjLr9VEE.js";
import { t as LuxIconDenied_default } from "./LuxIconDenied-COXMNROa.js";
import { t as LuxIconCalendar_default } from "./LuxIconCalendar-Dw__fM-W.js";
//#region src/components/LuxInputText.vue
/**
* Form Inputs are used to allow users to provide text input when the expected
* input is short. Form Input has a range of options and supports several text
* formats including numbers. For longer input, use the `FormTextarea` element.
*/
var _sfc_main = /*@__PURE__*/ Object.assign({
	name: "LuxInputText",
	status: "ready",
	release: "1.0.0",
	type: "Element"
}, {
	__name: "LuxInputText",
	props: {
		/**
		* The type of the form input field.
		* `text, number, email`
		*/
		type: {
			type: String,
			default: "text",
			validator: (value) => {
				return value.match(/(text|number|email|textarea)/);
			}
		},
		/**
		* Text value of the form input field.
		*/
		value: {
			type: [String, Number],
			default: ""
		},
		/**
		* The placeholder value for the form input field.
		*/
		placeholder: {
			type: String,
			default: null
		},
		/**
		* The label of the form input field.
		*/
		label: {
			type: String,
			default: ""
		},
		/**
		* Visually hides the label of the form input field.
		*/
		hideLabel: {
			type: Boolean,
			default: false
		},
		/**
		* The validation message a user should get.
		*/
		errormessage: {
			type: String,
			default: ""
		},
		/**
		* The helper text a user should get.
		*/
		helper: {
			type: String,
			default: ""
		},
		/**
		* The html element name used for the wrapper.
		* `div, section`
		*/
		wrapper: {
			type: String,
			default: "div",
			validator: (value) => {
				return value.match(/(div|section)/);
			}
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
		* The name attribute for the form input field.
		*/
		name: {
			type: String,
			default: "",
			required: true
		},
		/**
		* The width of the form input field.
		* `auto, expand`
		*/
		width: {
			type: String,
			default: "auto",
			validator: (value) => {
				return value.match(/(auto|expand)/);
			}
		},
		/**
		* Sets the size of the input area `small, medium, large`
		*/
		size: {
			type: String,
			default: "medium",
			validator: (value) => {
				return value.match(/(small|medium|large)/);
			}
		},
		/**
		* The number of visible text lines for textarea.
		*/
		rows: {
			type: String,
			default: "5"
		},
		/**
		* The maximum number of characters that the user can enter in textarea.
		*/
		maxlength: {
			type: Number,
			default: 256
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
		* Whether the form input field is readonly or not.
		* `true, false`
		*/
		readonly: {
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
		focused: {
			type: Boolean,
			default: false
		},
		/**
		* Appends icon inside container. Option:
		* `alert`, `approved`, `denied`
		*/
		icon: {
			type: String,
			default: ""
		}
	},
	emits: [
		"inputvaluechange",
		"inputblur",
		"inputfocus",
		"update:value",
		"input",
		"keyup",
		"change",
		"blur",
		"focus"
	],
	setup(__props, { expose: __expose, emit: __emit }) {
		__expose();
		const props = __props;
		const emit = __emit;
		function inputvaluechange(value) {
			emit("update:value", value);
		}
		function inputFired(event) {
			emit("input", event);
			inputvaluechange(event.target.value);
		}
		function inputblur(value) {
			emit("inputblur", value);
		}
		function focusFired(event) {
			emit("focus", event);
			inputfocus(event.target.value);
		}
		function inputfocus(value) {
			emit("inputfocus", value);
		}
		const hasError = computed(() => props.errormessage.length);
		const textInputRef = useTemplateRef("textInput");
		const textAreaRef = useTemplateRef("textArea");
		onMounted(async () => {
			await nextTick();
			if (props.focused) {
				if (props.type == "text") textInputRef.value.focus();
				else if (props.type == "textarea") textAreaRef.value.focus();
			}
		});
		const __returned__ = {
			props,
			emit,
			inputvaluechange,
			inputFired,
			inputblur,
			focusFired,
			inputfocus,
			hasError,
			textInputRef,
			textAreaRef,
			computed,
			nextTick,
			onMounted,
			useTemplateRef,
			LuxIconAlert: LuxIconAlert_default,
			LuxIconApproved: LuxIconApproved_default,
			LuxIconBase: LuxIconBase_default,
			LuxIconDenied: LuxIconDenied_default,
			LuxIconCalendar: LuxIconCalendar_default
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
var _hoisted_1 = ["for"];
var _hoisted_2 = [
	"name",
	"value",
	"id",
	"readonly",
	"disabled",
	"required",
	"type",
	"maxlength",
	"hover",
	"placeholder",
	"errormessage"
];
var _hoisted_3 = [
	"name",
	"id",
	"disabled",
	"readonly",
	"required",
	"rows",
	"maxlength",
	"hover",
	"value",
	"placeholder",
	"errormessage"
];
var _hoisted_4 = {
	key: 2,
	class: "append-icon"
};
var _hoisted_5 = {
	key: 1,
	role: "alert",
	class: "lux-error"
};
var _hoisted_6 = {
	key: 2,
	class: "lux-helper"
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createBlock(resolveDynamicComponent($props.wrapper), { class: normalizeClass(["lux-input lux-stack", { "lux-has-icon": $props.icon }]) }, {
		default: withCtx(() => [
			$props.label ? (openBlock(), createElementBlock("label", {
				key: 0,
				for: $props.id,
				class: normalizeClass({ "lux-hidden": $props.hideLabel })
			}, toDisplayString($props.label), 11, _hoisted_1)) : createCommentVNode("v-if", true),
			createBaseVNode("div", { class: normalizeClass(["lux-input-field", [
				{ "lux-input-expand": $props.width === "expand" },
				{ disabled: $props.disabled },
				$props.size
			]]) }, [$props.type !== "textarea" ? (openBlock(), createElementBlock("input", {
				key: 0,
				autocomplete: "off",
				ref: "textInput",
				name: $props.name,
				value: $props.value,
				id: $props.id,
				readonly: $props.readonly,
				disabled: $props.disabled,
				required: $props.required,
				type: $props.type,
				maxlength: $props.maxlength,
				hover: $props.hover,
				placeholder: $props.placeholder,
				errormessage: $props.errormessage,
				class: normalizeClass(["lux-input", { "lux-input-error": $setup.hasError }]),
				onInput: _cache[0] || (_cache[0] = (event) => $setup.inputFired(event)),
				onChange: _cache[1] || (_cache[1] = (...args) => _ctx.$emit("change", ...args)),
				onKeyup: _cache[2] || (_cache[2] = (...args) => _ctx.$emit("keyup", ...args)),
				onBlur: _cache[3] || (_cache[3] = (...args) => _ctx.$emit("blur", ...args)),
				onFocus: _cache[4] || (_cache[4] = (event) => $setup.focusFired(event))
			}, null, 42, _hoisted_2)) : (openBlock(), createElementBlock("textarea", {
				key: 1,
				autocomplete: "off",
				ref: "textArea",
				name: $props.name,
				id: $props.id,
				disabled: $props.disabled,
				readonly: $props.readonly,
				required: $props.required,
				rows: $props.rows,
				maxlength: $props.maxlength,
				hover: $props.hover,
				value: $props.value,
				placeholder: $props.placeholder,
				errormessage: $props.errormessage,
				class: normalizeClass([
					"lux-input",
					{ "lux-input-error": $setup.hasError },
					{ "lux-input-expand": $props.width === "expand" }
				]),
				onInput: _cache[5] || (_cache[5] = ($event) => $setup.inputvaluechange($event.target.value)),
				onBlur: _cache[6] || (_cache[6] = ($event) => $setup.inputblur($event)),
				onFocus: _cache[7] || (_cache[7] = ($event) => $setup.inputfocus($event))
			}, null, 42, _hoisted_3)), $props.icon ? (openBlock(), createElementBlock("div", _hoisted_4, [createVNode($setup["LuxIconBase"], {
				width: "24",
				height: "24"
			}, {
				default: withCtx(() => [
					$props.icon === "alert" ? (openBlock(), createBlock($setup["LuxIconAlert"], { key: 0 })) : createCommentVNode("v-if", true),
					$props.icon === "approved" ? (openBlock(), createBlock($setup["LuxIconApproved"], { key: 1 })) : createCommentVNode("v-if", true),
					$props.icon === "denied" ? (openBlock(), createBlock($setup["LuxIconDenied"], { key: 2 })) : createCommentVNode("v-if", true),
					$props.icon === "calendar" ? (openBlock(), createBlock($setup["LuxIconCalendar"], { key: 3 })) : createCommentVNode("v-if", true)
				]),
				_: 1
			})])) : createCommentVNode("v-if", true)], 2),
			$props.errormessage ? (openBlock(), createElementBlock("div", _hoisted_5, toDisplayString($props.errormessage), 1)) : createCommentVNode("v-if", true),
			$props.helper ? (openBlock(), createElementBlock("div", _hoisted_6, toDisplayString($props.helper), 1)) : createCommentVNode("v-if", true)
		]),
		_: 1
	}, 8, ["class"]);
}
var LuxInputText_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [
	["render", _sfc_render],
	["__scopeId", "data-v-f2a652b7"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxInputText.vue"]
]);
_sfc_main.__file = "src/components/LuxInputText.vue";
//#endregion
export { LuxInputText_default as t };
