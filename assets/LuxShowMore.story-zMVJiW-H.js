import { $t as ref, Ft as openBlock, Gt as useSlots, Jt as withCtx, Kt as useTemplateRef, Rt as renderSlot, Yt as withDirectives, bt as createVNode, ft as computed, gt as createElementBlock, ht as createCommentVNode, in as toDisplayString, it as vShow, mt as createBlock, pt as createBaseVNode, yt as createTextVNode, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
import { t as LuxHeading_default } from "./LuxHeading-Mki_-SVo.js";
import { t as LuxDataTable_default } from "./LuxDataTable-BJpnuaXX.js";
import { t as LuxInputButton_default } from "./LuxInputButton-Ca4RGDCX.js";
//#region src/components/LuxShowMore.vue
/**
* LuxShowMore is used for long texts that are useful for some users, but
* disruptive for others.  For example, some users find it helpful to have
* lengthy journal article abstracts available on a search results page,
* while for others the abstracts are unhelpful and cause substantial
* unnecessary scrolling.
*/
var _sfc_main$1 = /*@__PURE__*/ Object.assign({ name: "LuxShowMore" }, {
	__name: "LuxShowMore",
	props: {
		/**
		* A description of the action of showing the full content.
		*/
		showLabel: {
			type: String,
			required: true
		},
		/**
		* A description of the action of hiding the full content.
		*/
		hideLabel: {
			type: String,
			required: true
		},
		/**
		* Used for setting focus and aria-controls.  It must be unique in your page.
		*/
		contentId: {
			type: String,
			required: true
		},
		/**
		* The ID of an element in the DOM that provides further description of the full content.
		*
		* Use this prop if you have multiple disclosures in your page with the same `showLabel` or `hideLabel`.
		*/
		descriptionId: { type: String },
		/**
		* How many characters to allow
		*/
		characterLimit: {
			type: Number,
			required: true
		}
	},
	setup(__props, { expose: __expose }) {
		__expose();
		const slots = useSlots();
		const props = __props;
		const open = ref(false);
		const contentContainer = useTemplateRef("contentContainer");
		function truncationPoint(text, characterLimit) {
			if (!characterLimit) return text.length;
			if (characterLimit >= text.length) return text.length;
			const finalDelimiter = text.lastIndexOf(" ", characterLimit);
			return finalDelimiter < 1 ? text.length : finalDelimiter;
		}
		const fullText = computed(() => {
			return contentContainer.value?.textContent || "";
		});
		const shouldTruncate = computed(() => {
			return truncationPoint(fullText.value, props.characterLimit) < fullText.value.length;
		});
		const truncatedText = computed(() => {
			if (shouldTruncate.value) return fullText.value.slice(0, truncationPoint(fullText.value, props.characterLimit)) + "…";
			else return fullText.value;
		});
		function toggleTheDisclosure() {
			open.value = !open.value;
			if (open.value === true) {
				if (contentContainer.value !== null) setTimeout(() => {
					contentContainer.value.focus({ preventScroll: true });
				}, 350);
			}
		}
		const __returned__ = {
			slots,
			props,
			open,
			contentContainer,
			truncationPoint,
			fullText,
			shouldTruncate,
			truncatedText,
			toggleTheDisclosure,
			LuxInputButton: LuxInputButton_default,
			computed,
			ref,
			useTemplateRef
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
var _hoisted_1 = { class: "lux-show-more" };
var _hoisted_2 = ["id"];
var _hoisted_3 = {
	key: 0,
	class: "lux-show-more-content"
};
function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
	return openBlock(), createElementBlock("div", _hoisted_1, [
		withDirectives(createBaseVNode("div", {
			id: $props.contentId,
			ref: "contentContainer",
			class: "lux-show-more-content",
			tabindex: "-1"
		}, [createCommentVNode(" @slot The full content that should be shown when the user presses the Show More button. "), renderSlot(_ctx.$slots, "default")], 8, _hoisted_2), [[vShow, $setup.open]]),
		!$setup.open ? (openBlock(), createElementBlock("div", _hoisted_3, toDisplayString($setup.truncatedText), 1)) : createCommentVNode("v-if", true),
		$setup.shouldTruncate ? (openBlock(), createBlock($setup["LuxInputButton"], {
			key: 1,
			type: "button",
			variation: "text",
			onClick: _cache[0] || (_cache[0] = ($event) => $setup.toggleTheDisclosure()),
			"aria-expanded": $setup.open.toString(),
			"aria-controls": $props.contentId,
			"aria-describedby": $props.descriptionId
		}, {
			default: withCtx(() => [createTextVNode(toDisplayString($setup.open ? $props.hideLabel : $props.showLabel), 1)]),
			_: 1
		}, 8, [
			"aria-expanded",
			"aria-controls",
			"aria-describedby"
		])) : createCommentVNode("v-if", true)
	]);
}
var LuxShowMore_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["render", _sfc_render$1], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxShowMore.vue"]]);
_sfc_main$1.__file = "src/components/LuxShowMore.vue";
//#endregion
//#region src/components/LuxShowMore.story.vue?vue&type=docs&index=0&lang.md
var LuxShowMore_story_vue_vue_type_docs_index_0_lang_default = (Comp) => {
	Comp.doc = "<div class=\"__histoire-code\"><pre class=\"shiki github-dark\" style=\"background-color:#24292e;color:#e1e4e8\" tabindex=\"0\"><code><span class=\"line\"><span>&#x3C;lux-heading level=\"h3\" size=\"h4\">Example 1&#x3C;/lux-heading></span></span>\n<span class=\"line\"><span>&#x3C;lux-show-more showLabel=\"More text\" hideLabel=\"Less text\" contentId=\"moby\" character-limit=\"20\"></span></span>\n<span class=\"line\"><span>      Call me Ishmael. Some years ago- never mind how long precisely- having little or no money in my purse,</span></span>\n<span class=\"line\"><span>      and nothing particular to interest me on shore, I thought I would sail about a little and see the watery</span></span>\n<span class=\"line\"><span>      part of the world. It is a way I have of driving off the spleen and regulating the circulation.</span></span>\n<span class=\"line\"><span>    &#x3C;/lux-show-more></span></span>\n<span class=\"line\"><span>&#x3C;lux-heading level=\"h3\" size=\"h4\">Example 2&#x3C;/lux-heading></span></span>\n<span class=\"line\"><span>&#x3C;lux-show-more showLabel=\"Show full proem\" hideLabel=\"Hide full proem\" contentId=\"illiad\" character-limit=\"80\"></span></span>\n<span class=\"line\"><span>      μῆνιν ἄειδε θεὰ Πηληϊάδεω Ἀχιλῆος&#x3C;br /></span></span>\n<span class=\"line\"><span>      οὐλομένην, ἣ μυρί’ Ἀχαιοῖς ἄλγε’ ἔθηκε,&#x3C;br /></span></span>\n<span class=\"line\"><span>      πολλὰς δ’ ἰφθίμους ψυχὰς Ἄϊδι προΐαψεν&#x3C;br /></span></span>\n<span class=\"line\"><span>      ἡρώων, αὐτοὺς δὲ ἑλώρια τεῦχε κύνεσσιν&#x3C;br /></span></span>\n<span class=\"line\"><span>      οἰωνοῖσί τε δαῖτα, Διὸς δ’ ἐτελείετο βουλή,&#x3C;br /></span></span>\n<span class=\"line\"><span>      ἐξ οὗ δὴ τὰ πρῶτα διαστήτην ἐρίσαντε&#x3C;br /></span></span>\n<span class=\"line\"><span>      Ἀτρεΐδης τε ἄναξ ἀνδρῶν καὶ δῖος Ἀχιλλεύς.&#x3C;br /></span></span>\n<span class=\"line\"><span>    &#x3C;/lux-show-more></span></span>\n<span class=\"line\"><span>&#x3C;lux-heading level=\"h3\" size=\"h4\">Example 3&#x3C;/lux-heading></span></span>\n<span class=\"line\"><span>&#x3C;lux-show-more showLabel=\"Show full table\" hideLabel=\"Hide full table\" contentId=\"table\" character-limit=\"20\"></span></span>\n<span class=\"line\"><span>      There are three entries:</span></span>\n<span class=\"line\"><span>      &#x3C;lux-data-table</span></span>\n<span class=\"line\"><span>        :columns=\"[</span></span>\n<span class=\"line\"><span>          'name',</span></span>\n<span class=\"line\"><span>          { 'name': 'email', 'display_name': 'Email Address', 'align': 'center', 'sortable': true },</span></span>\n<span class=\"line\"><span>        ]\"</span></span>\n<span class=\"line\"><span>        :json-data=\"[</span></span>\n<span class=\"line\"><span>          {'id': 1,'name': { value: 'foo', link: 'https://library.princeton.edu'},'email': 'foo@xxx.xxx',},</span></span>\n<span class=\"line\"><span>          {'id': 2,'name': 'bar','email': 'bar@xxx.xxx' },</span></span>\n<span class=\"line\"><span>          {'id': 3,'name': 'fez','email': 'fez@xxx.xxx' },</span></span>\n<span class=\"line\"><span>        ]\"/></span></span>\n<span class=\"line\"><span>    &#x3C;/lux-show-more></span></span>\n<span class=\"line\"><span></span></span></code></pre>\n</div>\n";
};
//#endregion
//#region src/components/LuxShowMore.story.vue
var _sfc_main = {
	__name: "LuxShowMore.story",
	setup(__props, { expose: __expose }) {
		__expose();
		const __returned__ = {
			LuxShowMore: LuxShowMore_default,
			LuxDataTable: LuxDataTable_default,
			LuxHeading: LuxHeading_default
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
		title: "LuxShowMore",
		layout: { type: "grid" }
	}, {
		default: withCtx(() => [
			createVNode(_component_Variant, { title: "h3" }, {
				default: withCtx(() => [createVNode($setup["LuxHeading"], {
					level: "h3",
					size: "h4"
				}, {
					default: withCtx(() => [..._cache[0] || (_cache[0] = [createTextVNode("Example 1", -1)])]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "It shows a snippet of the provided text when col…" }, {
				default: withCtx(() => [createVNode($setup["LuxShowMore"], {
					showLabel: "More text",
					hideLabel: "Less text",
					contentId: "moby",
					"character-limit": "20"
				}, {
					default: withCtx(() => [..._cache[1] || (_cache[1] = [createTextVNode(" Call me Ishmael. Some years ago- never mind how long precisely- having little or no money in my purse, and nothing particular to interest me on shore, I thought I would sail about a little and see the watery part of the world. It is a way I have of driving off the spleen and regulating the circulation. ", -1)])]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "h3 (1)" }, {
				default: withCtx(() => [createVNode($setup["LuxHeading"], {
					level: "h3",
					size: "h4"
				}, {
					default: withCtx(() => [..._cache[2] || (_cache[2] = [createTextVNode("Example 2", -1)])]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "The content can contain HTML, but it will be str…" }, {
				default: withCtx(() => [createVNode($setup["LuxShowMore"], {
					showLabel: "Show full proem",
					hideLabel: "Hide full proem",
					contentId: "illiad",
					"character-limit": "80"
				}, {
					default: withCtx(() => [..._cache[3] || (_cache[3] = [
						createTextVNode(" μῆνιν ἄειδε θεὰ Πηληϊάδεω Ἀχιλῆος", -1),
						createBaseVNode("br", null, null, -1),
						createTextVNode(" οὐλομένην, ἣ μυρί’ Ἀχαιοῖς ἄλγε’ ἔθηκε,", -1),
						createBaseVNode("br", null, null, -1),
						createTextVNode(" πολλὰς δ’ ἰφθίμους ψυχὰς Ἄϊδι προΐαψεν", -1),
						createBaseVNode("br", null, null, -1),
						createTextVNode(" ἡρώων, αὐτοὺς δὲ ἑλώρια τεῦχε κύνεσσιν", -1),
						createBaseVNode("br", null, null, -1),
						createTextVNode(" οἰωνοῖσί τε δαῖτα, Διὸς δ’ ἐτελείετο βουλή,", -1),
						createBaseVNode("br", null, null, -1),
						createTextVNode(" ἐξ οὗ δὴ τὰ πρῶτα διαστήτην ἐρίσαντε", -1),
						createBaseVNode("br", null, null, -1),
						createTextVNode(" Ἀτρεΐδης τε ἄναξ ἀνδρῶν καὶ δῖος Ἀχιλλεύς.", -1),
						createBaseVNode("br", null, null, -1)
					])]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "h3 (2)" }, {
				default: withCtx(() => [createVNode($setup["LuxHeading"], {
					level: "h3",
					size: "h4"
				}, {
					default: withCtx(() => [..._cache[4] || (_cache[4] = [createTextVNode("Example 3", -1)])]),
					_: 1
				})]),
				_: 1
			}),
			createVNode(_component_Variant, { title: "The content can even contain components" }, {
				default: withCtx(() => [createVNode($setup["LuxShowMore"], {
					showLabel: "Show full table",
					hideLabel: "Hide full table",
					contentId: "table",
					"character-limit": "20"
				}, {
					default: withCtx(() => [_cache[5] || (_cache[5] = createTextVNode(" There are three entries: ", -1)), createVNode($setup["LuxDataTable"], {
						columns: ["name", {
							name: "email",
							display_name: "Email Address",
							align: "center",
							sortable: true
						}],
						"json-data": [
							{
								id: 1,
								name: {
									value: "foo",
									link: "https://library.princeton.edu"
								},
								email: "foo@xxx.xxx"
							},
							{
								id: 2,
								name: "bar",
								email: "bar@xxx.xxx"
							},
							{
								id: 3,
								name: "fez",
								email: "fez@xxx.xxx"
							}
						]
					})]),
					_: 1
				})]),
				_: 1
			})
		]),
		_: 1
	});
}
if (typeof LuxShowMore_story_vue_vue_type_docs_index_0_lang_default === "function") LuxShowMore_story_vue_vue_type_docs_index_0_lang_default(_sfc_main);
var LuxShowMore_story_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render], ["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxShowMore.story.vue"]]);
_sfc_main.__file = "src/components/LuxShowMore.story.vue";
//#endregion
export { LuxShowMore_story_default as default };
