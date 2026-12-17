import { Ft as openBlock, Jt as withCtx, Kt as useTemplateRef, Rt as renderSlot, at as withKeys, bt as createVNode, gt as createElementBlock, ht as createCommentVNode, mt as createBlock, nn as normalizeClass, pt as createBaseVNode, yt as createTextVNode } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxHeading_default } from "./LuxHeading-Mki_-SVo.js";
import { t as LuxIconBase_default } from "./LuxIconBase-CxIhAgmO.js";
import { t as LuxIconClose_default } from "./LuxIconClose-DOHVRhrl.js";
import { t as LuxInputButton_default } from "./LuxInputButton-Ca4RGDCX.js";
//#region src/components/LuxDialog.vue
var _sfc_main = {
	__name: "LuxDialog",
	props: {
		/**
		* Where on the screen should the dialog appear? Options are centered or inline.
		*/
		position: {
			type: String,
			default: "centered",
			validator(value, _props) {
				return ["centered", "inline"].includes(value);
			}
		},
		/**
		* The id for this element in the DOM
		*/
		id: String
	},
	setup(__props, { expose: __expose }) {
		const props = __props;
		const dialog = useTemplateRef("dialog");
		const dialogContent = useTemplateRef("dialogContent");
		function open() {
			if (props.position == "inline") dialog.value.show();
			else dialog.value.showModal();
			setTimeout(() => dialogContent.value.focus());
		}
		function close() {
			dialog.value.close();
		}
		function isOpen() {
			return dialog.value?.open;
		}
		__expose({
			open,
			close,
			isOpen
		});
		const __returned__ = {
			props,
			dialog,
			dialogContent,
			open,
			close,
			isOpen,
			useTemplateRef,
			LuxInputButton: LuxInputButton_default,
			LuxHeading: LuxHeading_default,
			LuxIconBase: LuxIconBase_default,
			LuxIconClose: LuxIconClose_default
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
};
var _hoisted_1 = { class: "lux-dialog-container" };
var _hoisted_2 = ["id"];
var _hoisted_3 = {
	class: "dialog-content",
	tabindex: "-1",
	ref: "dialogContent"
};
var _hoisted_4 = { class: "dialog-title" };
var _hoisted_5 = { class: "lux-dialog-footer" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("div", _hoisted_1, [createBaseVNode("dialog", {
		ref: "dialog",
		class: normalizeClass({
			"lux-dialog": true,
			"lux-dialog-inline": $setup.props.position == "inline"
		}),
		id: $props.id,
		onKeydown: _cache[2] || (_cache[2] = withKeys(($event) => $setup.close(), ["esc"]))
	}, [createBaseVNode("div", _hoisted_3, [
		createBaseVNode("div", _hoisted_4, [_ctx.$slots.title ? (openBlock(), createBlock($setup["LuxHeading"], {
			key: 0,
			level: "h2",
			size: "h4"
		}, {
			default: withCtx(() => [renderSlot(_ctx.$slots, "title")]),
			_: 3
		})) : createCommentVNode("v-if", true), createVNode($setup["LuxInputButton"], {
			type: "button",
			variation: "text",
			currentColor: "black",
			onButtonClicked: _cache[0] || (_cache[0] = ($event) => $setup.close()),
			class: "lux-close-button"
		}, {
			default: withCtx(() => [createVNode($setup["LuxIconBase"], {
				height: "14",
				width: "14",
				iconName: "close"
			}, {
				default: withCtx(() => [createVNode($setup["LuxIconClose"])]),
				_: 1
			})]),
			_: 1
		})]),
		renderSlot(_ctx.$slots, "default"),
		createBaseVNode("div", _hoisted_5, [renderSlot(_ctx.$slots, "footer", {}, () => [createVNode($setup["LuxInputButton"], { onButtonClicked: _cache[1] || (_cache[1] = ($event) => $setup.close()) }, {
			default: withCtx(() => [..._cache[3] || (_cache[3] = [createTextVNode("Close", -1)])]),
			_: 1
		})])])
	], 512)], 42, _hoisted_2)]);
}
var LuxDialog_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxDialog.vue"]]);
_sfc_main.__file = "src/components/LuxDialog.vue";
//#endregion
export { LuxDialog_default as t };
