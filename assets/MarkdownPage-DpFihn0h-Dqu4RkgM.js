import { n as HstButton, t as BuiltinIcon } from "./controls-DpdwHd4q-B-vQPCyU.js";
import { Jn as requestHistoireOpenInEditor } from "./vendor-Dus3wX5f.js";import { withCtx, createTextVNode, defineComponent, watch, Fragment, openBlock, ref, renderList, onBeforeUnmount, computed, createElementBlock, createCommentVNode, unref, createBlock, shallowRef, toDisplayString, nextTick, createElementVNode as createBaseVNode, createVNode } from "./b-vue--8DWN1iH.js";
import { N as useHistoireSnapshot, s as HistoireDocs } from "./extensions-D4ZHok30-y7eVFxLk.js";
import { r as useHistoireSession } from "./src-BC3l2JoZ-BAfEMnCh.js";
import { n as usePageOwnership } from "./ownership-B8nVuL_i-BVR34_rp.js";
import { n as orderedStories } from "./catalog-UvMhynPX-Dv0_d95_.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/MarkdownPage-DpFihn0h.js
var _hoisted_1$2 = {
	key: 0,
	class: "htw:sticky htw:top-[32px] htw:self-start htw:pt-[72px] htw:[@media(max-width:_1100px)]:hidden",
	"aria-label": "On this page"
};
var MarkdownOutline_default = /* @__PURE__ */ defineComponent({
	__name: "MarkdownOutline",
	props: {
		headings: {},
		active: {}
	},
	emits: ["select"],
	setup(__props) {
		return (_ctx, _cache) => {
			return __props.headings.length ? (openBlock(), createElementBlock("nav", _hoisted_1$2, [_cache[0] || (_cache[0] = createBaseVNode("h2", { class: "htw:m-[0_0_8px] htw:text-muted htw:text-[11px] htw:font-normal" }, " On this page ", -1)), (openBlock(true), createElementBlock(Fragment, null, renderList(__props.headings, (heading) => {
				return openBlock(), createBlock(unref(HstButton), {
					key: heading.id,
					class: "htw:flex htw:justify-start htw:w-full htw:p-[6px_10px] htw:border-0 htw:text-muted htw:text-start htw:aria-[current=location]:bg-accent-soft htw:aria-[current=location]:text-text htw:data-[nested=true]:ps-[22px] htw:data-[nested=true]:text-[12px] htw:hover:text-accent-link",
					color: "flat",
					type: "button",
					"data-nested": heading.level === 3,
					"aria-current": __props.active === heading.id ? "location" : void 0,
					onClick: ($event) => _ctx.$emit("select", heading)
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(heading.title), 1)]),
					_: 2
				}, 1032, [
					"data-nested",
					"aria-current",
					"onClick"
				]);
			}), 128))])) : createCommentVNode("", true);
		};
	}
});
var _hoisted_1$1 = {
	key: 0,
	class: "htw:flex htw:gap-[12px] htw:mt-[28px]",
	"aria-label": "Documentation pages"
};
var _hoisted_2$1 = { class: "htw:flex-1 htw:min-w-0" };
var _hoisted_3$1 = { class: "htw:block" };
var _hoisted_4$1 = { class: "htw:flex-1 htw:min-w-0" };
var _hoisted_5$1 = { class: "htw:block" };
var MarkdownPager_default = /* @__PURE__ */ defineComponent({
	__name: "MarkdownPager",
	props: {
		previous: {},
		next: {}
	},
	emits: ["select"],
	setup(__props) {
		return (_ctx, _cache) => {
			return __props.previous || __props.next ? (openBlock(), createElementBlock("nav", _hoisted_1$1, [__props.previous ? (openBlock(), createBlock(unref(HstButton), {
				key: 0,
				class: "htw:flex htw:flex-1 htw:items-center htw:gap-[12px] htw:min-w-0 htw:p-[18px_16px] htw:text-text htw:text-left htw:hover:border-accent",
				color: "flat",
				type: "button",
				onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("select", {
					storyId: __props.previous.id,
					variantId: null
				}))
			}, {
				default: withCtx(() => [createVNode(unref(BuiltinIcon), {
					icon: "chevron-left",
					size: 16
				}), createBaseVNode("div", _hoisted_2$1, [_cache[2] || (_cache[2] = createBaseVNode("small", { class: "htw:block htw:mb-[6px] htw:text-muted htw:text-[11px]" }, "Previous", -1)), createBaseVNode("strong", _hoisted_3$1, toDisplayString(__props.previous.title), 1)])]),
				_: 1
			})) : createCommentVNode("", true), __props.next ? (openBlock(), createBlock(unref(HstButton), {
				key: 1,
				color: "flat",
				type: "button",
				class: "htw:flex htw:flex-1 htw:items-center htw:gap-[12px] htw:min-w-0 htw:p-[18px_16px] htw:text-text htw:text-right htw:last:ml-auto htw:hover:border-accent",
				onClick: _cache[1] || (_cache[1] = ($event) => _ctx.$emit("select", {
					storyId: __props.next.id,
					variantId: null
				}))
			}, {
				default: withCtx(() => [createBaseVNode("div", _hoisted_4$1, [_cache[3] || (_cache[3] = createBaseVNode("small", { class: "htw:block htw:mb-[6px] htw:text-muted htw:text-[11px]" }, "Next", -1)), createBaseVNode("strong", _hoisted_5$1, toDisplayString(__props.next.title), 1)]), createVNode(unref(BuiltinIcon), {
					icon: "chevron-right",
					size: 16
				})]),
				_: 1
			})) : createCommentVNode("", true)])) : createCommentVNode("", true);
		};
	}
});
/** Documents navigate through real tree order, bounded by current logical group. */
function documentNeighbors(catalog, current) {
	const guides = current ? orderedStories(catalog).filter((story) => story.docsOnly && story.group === current.group) : [];
	const index = guides.findIndex((story) => story.id === current?.id);
	return {
		previous: index > 0 ? guides[index - 1] : void 0,
		next: index >= 0 ? guides[index + 1] : void 0
	};
}
/** Read renderer anchors inside one page only, preserving duplicate host IDs safely. */
function collectMarkdownHeadings(root) {
	return Array.from(root.querySelectorAll(".histoire-docs h2[id], .histoire-docs h3[id]")).map((element) => {
		const label = element.cloneNode(true);
		label.querySelectorAll(".header-anchor").forEach((anchor) => anchor.remove());
		return {
			id: element.id,
			title: label.textContent?.trim() ?? "",
			level: element.tagName === "H2" ? 2 : 3,
			element
		};
	});
}
/** Last heading above reading line follows scrolling without observing host viewport. */
function activeMarkdownHeading(root, headings) {
	const readingLine = root.getBoundingClientRect().top + 96;
	let active = headings[0]?.id ?? "";
	for (const heading of headings) {
		if (heading.element.getBoundingClientRect().top > readingLine) break;
		active = heading.id;
	}
	return active;
}
/** Scroll only owning page, using element references rather than document-wide IDs. */
function scrollMarkdownHeading(root, heading) {
	if (!root.contains(heading.element)) return;
	root.scrollTop += heading.element.getBoundingClientRect().top - root.getBoundingClientRect().top - 32;
}
/** Outline owns one page's scroll listener and renderer element references. */
function useMarkdownOutline(root) {
	const headings = shallowRef([]);
	const active = ref("");
	/** Document content event refreshes anchors after Vue commits rendered HTML. */
	function refresh() {
		headings.value = root.value ? collectMarkdownHeadings(root.value) : [];
		active.value = root.value ? activeMarkdownHeading(root.value, headings.value) : "";
	}
	/** Follow visible heading within local scrolling page. */
	function scroll() {
		if (root.value) active.value = activeMarkdownHeading(root.value, headings.value);
	}
	/** Outline activation never scrolls global host document. */
	function select(heading) {
		if (!root.value) return;
		scrollMarkdownHeading(root.value, heading);
		active.value = heading.id;
	}
	const stop = watch(root, (element, previous) => {
		previous?.removeEventListener("scroll", scroll);
		element?.addEventListener("scroll", scroll, { passive: true });
		refresh();
	}, { flush: "post" });
	onBeforeUnmount(() => {
		stop();
		root.value?.removeEventListener("scroll", scroll);
		headings.value = [];
	});
	return {
		headings,
		active,
		refresh,
		select
	};
}
var _hoisted_1 = { class: "htw:flex htw:justify-end htw:gap-[8px] htw:p-[20px_24px_0]" };
var _hoisted_2 = { class: "htw:min-[1101px]:grid htw:[grid-template-columns:minmax(0,_680px)_200px] htw:gap-[60px] htw:max-w-[1040px] htw:m-[0_auto] htw:p-[6px_40px_48px] htw:[@media(max-width:_1100px)]:max-w-[760px] htw:[@media(max-width:_600px)]:p-[20px_20px_36px]" };
var _hoisted_3 = { class: "htw:min-w-0" };
var _hoisted_4 = { class: "histoire-markdown-path htw:flex htw:items-center htw:gap-[8px] htw:m-[0_0_20px] htw:text-muted htw:text-[12px] htw:[overflow-wrap:anywhere]" };
var _hoisted_5 = {
	key: 0,
	class: "htw:m-[0_0_20px] htw:text-text htw:text-[36px] htw:font-extrabold htw:tracking-[-.02em] htw:leading-[1.2] htw:[@media(max-width:600px)]:text-[28px]"
};
var _hoisted_6 = {
	key: 2,
	class: "htw:text-muted"
};
var MarkdownPage_default = /* @__PURE__ */ defineComponent({
	__name: "MarkdownPage",
	props: { anchor: { default: "" } },
	emits: ["select", "error"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const session = useHistoireSession();
		const ownership = usePageOwnership(session);
		const snapshot = useHistoireSnapshot();
		const root = ref(null);
		const outline = useMarkdownOutline(root);
		const story = computed(() => snapshot.value.catalog.stories.find((story) => story.id === snapshot.value.selection?.storyId));
		const pager = computed(() => documentNeighbors(snapshot.value.catalog, story.value));
		const path = ref();
		const titleInContent = ref(false);
		const loaded = ref(false);
		const empty = ref(false);
		const copied = ref(false);
		const currentAnchor = ref(props.anchor);
		const canEdit = computed(() => false);
		watch(() => props.anchor, (value) => currentAnchor.value = value);
		/** Preserve rendered IDs while avoiding double encoding copied local anchors. */
		function encodedAnchor(anchor) {
			const value = anchor.replace(/^#/, "");
			try {
				return encodeURIComponent(decodeURIComponent(value));
			} catch {
				return encodeURIComponent(value);
			}
		}
		watch([
			() => snapshot.value.status,
			() => snapshot.value.stale,
			() => snapshot.value.source?.sourceId,
			() => snapshot.value.source?.epoch,
			() => snapshot.value.source?.revision,
			() => story.value?.id
		], () => {
			path.value = void 0;
			titleInContent.value = false;
			loaded.value = false;
			empty.value = false;
			copied.value = false;
			currentAnchor.value = props.anchor;
			if (root.value) root.value.scrollTop = 0;
			nextTick().then(outline.refresh);
		}, { flush: "sync" });
		/** Renderer stays authoritative; outline waits until its committed DOM is available. */
		async function content(value) {
			const owner = ownership.capture();
			if (!ownership.owns(owner) || value.storyId !== story.value?.id || value.epoch !== owner.source?.epoch || value.revision !== owner.source?.revision) return;
			path.value = value.relativePath;
			empty.value = !value.body.trim();
			await nextTick();
			if (!ownership.owns(owner)) return;
			titleInContent.value = !!root.value?.querySelector(".histoire-docs h1");
			loaded.value = true;
			outline.refresh();
		}
		/** Current canonical guide target dispatches through existing finite editor action. */
		async function edit() {
			if (!canEdit.value || !story.value) return;
			const owner = ownership.capture();
			try {
				await requestHistoireOpenInEditor(session, {
					storyId: story.value.id,
					variantId: null
				});
			} catch (error) {
				if (ownership.owns(owner)) emit("error", error);
			}
		}
		/** Preserve router URL, including hash-router route, when copying local outline anchor. */
		async function copyLink() {
			const window = root.value?.ownerDocument.defaultView;
			if (!window) return;
			const url = new URL(window.location.href);
			if (currentAnchor.value) {
				const anchor = encodedAnchor(currentAnchor.value);
				if (url.hash.startsWith("#/")) url.hash = `${url.hash.split("#").slice(0, 2).join("#")}#${anchor}`;
				else url.hash = anchor;
			}
			const owner = ownership.capture();
			try {
				await window.navigator.clipboard.writeText(url.href);
				if (ownership.owns(owner)) copied.value = true;
			} catch (error) {
				if (ownership.owns(owner)) emit("error", error);
			}
		}
		/** Prev/next stays in the same catalog group and never requests a preview variant. */
		async function select(target) {
			await ownership.select(target, (selected) => emit("select", selected), (error) => emit("error", error));
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("main", {
				ref_key: "root",
				ref: root,
				class: "histoire-markdown-page htw:h-full htw:overflow-auto htw:dark:bg-canvas htw:bg-surface htw:text-text",
				"data-histoire-docs-scroll": ""
			}, [createBaseVNode("div", _hoisted_1, [canEdit.value ? (openBlock(), createBlock(unref(HstButton), {
				key: 0,
				color: "default",
				type: "button",
				onClick: edit
			}, {
				default: withCtx(() => [createVNode(unref(BuiltinIcon), {
					icon: "edit",
					size: 16
				}), _cache[3] || (_cache[3] = createTextVNode("Edit .md ", -1))]),
				_: 1
			})) : createCommentVNode("", true), createVNode(unref(HstButton), {
				"icon-only": "",
				color: "default",
				type: "button",
				"aria-label": copied.value ? "Link copied" : "Copy link",
				title: copied.value ? "Link copied" : "Copy link",
				onClick: copyLink
			}, {
				default: withCtx(() => [createVNode(unref(BuiltinIcon), {
					icon: copied.value ? "checkmark-filled" : "link",
					size: 16
				}, null, 8, ["icon"])]),
				_: 1
			}, 8, ["aria-label", "title"])]), createBaseVNode("div", _hoisted_2, [createBaseVNode("article", _hoisted_3, [
				createBaseVNode("p", _hoisted_4, [createVNode(unref(BuiltinIcon), {
					icon: "document",
					size: 16
				}), createTextVNode(toDisplayString(path.value ?? story.value?.relativePath ?? story.value?.title), 1)]),
				!story.value?.content.docs || loaded.value && !titleInContent.value ? (openBlock(), createElementBlock("h1", _hoisted_5, toDisplayString(story.value?.title), 1)) : createCommentVNode("", true),
				story.value?.content.docs ? (openBlock(), createBlock(unref(HistoireDocs), {
					key: story.value.id,
					classes: { root: "htw:overflow-visible htw:p-0 htw:text-body htw:text-[15px] htw:leading-[1.75] htw:[&_h1]:m-[0_0_20px] htw:[&_h1]:text-text htw:[&_h1]:text-[36px] htw:[&_h1]:font-extrabold htw:[&_h1]:tracking-[-.02em] htw:[&_h1]:leading-[1.2] htw:[&_h2]:m-[28px_0_14px] htw:[&_h2]:text-text htw:[&_h2]:text-[21px] htw:[&_h2]:font-extrabold htw:[&_h2]:leading-[1.3] htw:[&_h3]:m-[24px_0_12px] htw:[&_h3]:text-text htw:[&_h3]:text-[17px] htw:[&_h3]:font-extrabold htw:[&_a]:text-accent-link htw:[&_a.header-anchor]:ml-[6px] htw:[&_a.header-anchor]:opacity-0 htw:[&_a.header-anchor]:no-underline htw:[&_:is(h1,h2,h3):hover_a.header-anchor]:opacity-100 htw:[&_a.header-anchor:focus-visible]:opacity-100 htw:[&_:is(code,pre)]:font-mono htw:[&_:is(code,pre)]:text-[.9em] htw:[&_pre]:overflow-auto htw:[&_pre]:m-[18px_0_26px] htw:[&_pre]:py-[12px] htw:[&_pre]:px-[16px] htw:[&_pre]:rounded-[10px] htw:[&_pre]:bg-code htw:[&_pre]:text-[#e6e7ea] htw:[&_:not(pre)>code]:py-[2px] htw:[&_:not(pre)>code]:px-[4px] htw:[&_:not(pre)>code]:rounded-[4px] htw:[&_:not(pre)>code]:bg-chip htw:[&_blockquote]:my-[16px] htw:[&_blockquote]:mx-0 htw:[&_blockquote]:py-[10px] htw:[&_blockquote]:px-[14px] htw:[&_blockquote]:border htw:[&_blockquote]:border-border htw:[&_blockquote]:rounded-[8px] htw:[&_blockquote]:bg-accent-soft htw:[&_blockquote>p]:m-0 htw:[&_table]:w-full htw:[&_table]:border-collapse htw:[&_:is(td,th)]:py-[8px] htw:[&_:is(td,th)]:px-[10px] htw:[&_:is(td,th)]:border htw:[&_:is(td,th)]:border-border htw:[&_:is(td,th)]:text-left htw:[&_iframe]:block htw:[&_iframe]:w-full htw:[&_iframe]:border htw:[&_iframe]:border-border htw:[&_iframe]:rounded-[12px] htw:[@media(max-width:600px)]:[&_h1]:text-[28px]" },
					anchor: __props.anchor,
					onAnchor: _cache[0] || (_cache[0] = ($event) => {
						currentAnchor.value = $event;
						copied.value = false;
					}),
					onContent: content,
					onError: _cache[1] || (_cache[1] = ($event) => emit("error", $event))
				}, null, 8, ["anchor"])) : createCommentVNode("", true),
				empty.value || !story.value?.content.docs ? (openBlock(), createElementBlock("p", _hoisted_6, " No Markdown content for " + toDisplayString(path.value ?? story.value?.relativePath ?? story.value?.title) + ". ", 1)) : createCommentVNode("", true),
				createVNode(MarkdownPager_default, {
					previous: pager.value.previous,
					next: pager.value.next,
					onSelect: select
				}, null, 8, ["previous", "next"])
			]), createVNode(MarkdownOutline_default, {
				headings: unref(outline).headings.value,
				active: unref(outline).active.value,
				onSelect: _cache[2] || (_cache[2] = ($event) => {
					unref(outline).select($event);
					currentAnchor.value = $event.id;
					copied.value = false;
				})
			}, null, 8, ["headings", "active"])])], 512);
		};
	}
});
//#endregion
export { MarkdownPage_default as default };
