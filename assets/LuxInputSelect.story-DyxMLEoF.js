import { Bt as resolveDynamicComponent, Ft as openBlock, Jt as withCtx, Kt as useTemplateRef, Lt as renderList, Ot as nextTick, bt as createVNode, ct as Fragment, ft as computed, gt as createElementBlock, ht as createCommentVNode, in as toDisplayString, mt as createBlock, nn as normalizeClass, pt as createBaseVNode, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
//#region src/components/LuxInputSelect.vue
/**
* Input Selects are used to allow users to choose among a number of options.
*/
var _sfc_main$1 = /*@__PURE__*/ Object.assign({
	name: "LuxInputSelect",
	status: "ready",
	release: "1.0.0",
	type: "Element",
	model: { event: "change" }
}, {
	__name: "LuxInputSelect",
	props: {
		/**
		* Sets the value of the selected option.
		*/
		value: { type: String },
		/**
		* Determines whether the user can select multiple options.
		*/
		multiple: {
			type: Boolean,
			default: false
		},
		/**
		* The available options to check.
		*/
		options: {
			required: true,
			type: Array
		},
		/**
		* The label of the input select field.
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
		* Unique identifier of the input select field.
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
		* The width of the input select field.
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
		}
	},
	emits: ["change", "inputblur"],
	setup(__props, { expose: __expose, emit: __emit }) {
		const props = __props;
		const emit = __emit;
		function change(event) {
			emit("change", event.target.value);
		}
		function inputblur(value) {
			emit("inputblur", value);
		}
		const hasError = computed(() => props.errormessage.length);
		const selectRef = useTemplateRef("select");
		async function focusSelect() {
			await nextTick();
			selectRef.value.focus();
		}
		__expose({ focusSelect });
		const __returned__ = {
			props,
			emit,
			change,
			inputblur,
			hasError,
			selectRef,
			focusSelect,
			computed,
			nextTick,
			useTemplateRef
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
	"id",
	"disabled",
	"required",
	"multiple",
	"errormessage",
	"value",
	"name"
];
var _hoisted_3 = ["value", "disabled"];
var _hoisted_4 = {
	key: 1,
	role: "alert",
	class: "lux-error"
};
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createBlock(resolveDynamicComponent($props.wrapper), { class: "lux-select lux-stack" }, {
		default: withCtx(() => [
			$props.label ? (openBlock(), createElementBlock("label", {
				key: 0,
				for: $props.id,
				class: normalizeClass({ "lux-hidden": $props.hideLabel })
			}, toDisplayString($props.label), 11, _hoisted_1)) : createCommentVNode("v-if", true),
			createBaseVNode("select", {
				id: $props.id,
				class: normalizeClass([
					"lux-select",
					{ "lux-select-error": $setup.hasError },
					{ "lux-select-expand": $props.width === "expand" },
					$props.size
				]),
				disabled: $props.disabled,
				required: $props.required,
				multiple: $props.multiple,
				errormessage: $props.errormessage,
				value: $props.value,
				ref: "select",
				name: $props.name,
				onChange: _cache[0] || (_cache[0] = ($event) => $setup.change($event)),
				onBlur: _cache[1] || (_cache[1] = ($event) => $setup.inputblur($event.target))
			}, [(openBlock(true), createElementBlock(Fragment, null, renderList($props.options, (option, index) => {
				return openBlock(), createElementBlock("option", {
					key: index,
					value: option.value,
					disabled: option.disabled
				}, toDisplayString(option.label), 9, _hoisted_3);
			}), 128))], 42, _hoisted_2),
			$props.errormessage ? (openBlock(), createElementBlock("div", _hoisted_4, toDisplayString($props.errormessage), 1)) : createCommentVNode("v-if", true)
		]),
		_: 1
	});
}
var LuxInputSelect_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [
	["render", _sfc_render$1],
	["__scopeId", "data-v-ea76d866"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxInputSelect.vue"]
]);
_sfc_main$1.__file = "src/components/LuxInputSelect.vue";
//#endregion
//#region src/components/LuxInputSelect.story.vue?vue&type=docs&index=0&lang.md
var LuxInputSelect_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;lux-input-select label=\"Select...\" id=\"myChoice\" name=\"myChoice\" value=\"bar\" :options=\"[{label: 'opt 1', value: 'foo'}, {label: 'opt 2', value: 'bar'}]\">&#x3C;/lux-input-select></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/LuxInputSelect.story.vue
var _sfc_main = {
	__name: "LuxInputSelect.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = { LuxInputSelect: LuxInputSelect_default };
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
		title: "LuxInputSelect",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [createVNode(_component_Variant, { title: "Select..." }, {
			default: withCtx(() => [createVNode($setup["LuxInputSelect"], {
				label: "Select...",
				id: "myChoice",
				name: "myChoice",
				value: "bar",
				options: [{
					label: "opt 1",
					value: "foo"
				}, {
					label: "opt 2",
					value: "bar"
				}]
			})]),
			_: 1
		})]),
		_: 1
	});
}
if (typeof LuxInputSelect_story_vue_vue_type_docs_index_0_lang_default === "function") LuxInputSelect_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxInputSelect_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxInputSelect.story.vue"]]);
_sfc_main.__file = "src/components/LuxInputSelect.story.vue";
//#endregion
export { LuxInputSelect_story_default as default };
