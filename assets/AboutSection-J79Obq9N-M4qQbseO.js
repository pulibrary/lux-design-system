import { withCtx, defineComponent, openBlock, createElementBlock, createCommentVNode, unref, createBlock, toDisplayString, createElementVNode as createBaseVNode, createVNode } from "./b-vue--8DWN1iH.js";
import { t as SettingsRow_default } from "./SettingsRow-C4lda-j7-Cmo1S8Qw.js";
import { n as SettingsCard_default } from "./SettingsPage-yzu97HO_-BU71xKTO.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/AboutSection-J79Obq9N.js
var version = "1.0.0-beta.7";
var _hoisted_1 = { class: "htw:w-[min(100%,_740px)] htw:mx-auto" };
var AboutSection_default = /* @__PURE__ */ defineComponent({
	__name: "AboutSection",
	props: { buildInfo: {} },
	setup(__props) {
		const props = __props;
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("section", _hoisted_1, [_cache[5] || (_cache[5] = createBaseVNode("h1", { class: "htw:text-[25px] htw:font-bold htw:m-[0_0_22px]" }, " About ", -1)), createVNode(SettingsCard_default, null, {
				default: withCtx(() => [
					createVNode(SettingsRow_default, null, {
						default: withCtx(() => [_cache[0] || (_cache[0] = createBaseVNode("strong", { class: "htw:first:flex-1" }, "Histoire", -1)), createBaseVNode("code", null, toDisplayString(unref(version)), 1)]),
						_: 1
					}),
					props.buildInfo?.version ? (openBlock(), createBlock(SettingsRow_default, { key: 0 }, {
						default: withCtx(() => [_cache[1] || (_cache[1] = createBaseVNode("strong", { class: "htw:first:flex-1" }, "Project version", -1)), createBaseVNode("code", null, toDisplayString(props.buildInfo.version), 1)]),
						_: 1
					})) : createCommentVNode("", true),
					props.buildInfo?.commit ? (openBlock(), createBlock(SettingsRow_default, { key: 1 }, {
						default: withCtx(() => [_cache[2] || (_cache[2] = createBaseVNode("strong", { class: "htw:first:flex-1" }, "Commit", -1)), createBaseVNode("code", null, toDisplayString(props.buildInfo.commit.slice(0, 8)), 1)]),
						_: 1
					})) : createCommentVNode("", true),
					props.buildInfo?.branch ? (openBlock(), createBlock(SettingsRow_default, { key: 2 }, {
						default: withCtx(() => [_cache[3] || (_cache[3] = createBaseVNode("strong", { class: "htw:first:flex-1" }, "Branch", -1)), createBaseVNode("code", null, toDisplayString(props.buildInfo.branch), 1)]),
						_: 1
					})) : createCommentVNode("", true),
					props.buildInfo?.builtAt ? (openBlock(), createBlock(SettingsRow_default, { key: 3 }, {
						default: withCtx(() => [_cache[4] || (_cache[4] = createBaseVNode("strong", { class: "htw:first:flex-1" }, "Built", -1)), createBaseVNode("time", null, toDisplayString(props.buildInfo.builtAt), 1)]),
						_: 1
					})) : createCommentVNode("", true)
				]),
				_: 1
			})]);
		};
	}
});
//#endregion
export { AboutSection_default as default };
