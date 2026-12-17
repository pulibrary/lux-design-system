import { $t as ref, Ft as openBlock, Jt as withCtx, Lt as renderList, ct as Fragment, ft as computed, gt as createElementBlock, ht as createCommentVNode, in as toDisplayString, mt as createBlock, nn as normalizeClass, pt as createBaseVNode, yt as createTextVNode, zt as resolveComponent } from "./vendor-Dus3wX5f.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-Ckwgp6sv.js";
//#region src/components/LuxDataTable.vue
/**
* Used to display data to end users.
*/
var _sfc_main = /*@__PURE__*/ Object.assign({
	name: "LuxDataTable",
	status: "ready",
	release: "3.1.4",
	type: "Element",
	computed: { footerColumns() {
		const fCols = this.columns;
		fCols.shift();
		return fCols;
	} },
	methods: {
		getAriaLabel(lineItems) {
			const lines = [];
			for (const [key, item] of Object.entries(lineItems)) lines.push(`${key}: ${item.value}`);
			return lines.join(", ");
		},
		iconLabel(value) {
			if (value === true) return "ascending";
			else if (value === false) return "descending";
			else if (value === null) return "unsorted";
		},
		displayName(col) {
			if (col.hasOwnProperty("display_name")) return col.display_name;
			else return col.name;
		}
	}
}, {
	__name: "LuxDataTable",
	props: {
		/**
		* caption provides context for the data that is helpful to users, particularly those who use screenreaders.
		* `e.g. [name, title, age]`
		*/
		caption: {
			required: true,
			type: String
		},
		/**
		* summaryLabel provides context to the data values in tfoot element cells.
		*/
		summaryLabel: {
			required: false,
			type: String
		},
		/**
		* columns define the columns and order for which the data should be displayed.
		* Columns entries can be simple strings, or they may be more complicated objects
		* that can define `name`, `display_name`,`align`, `sortable`, and `checkbox` properties.
		* Sorting on `numeric` or `currency` values requires a column to have
		* a `datatype='number'` or `datatype='currency'` property.
		* Sorting on `date` values requires a column to have
		* a `datatype='date'` property.
		* Use `checkbox=true` to create a checkbox whose value is the value for that
		* column value for the row in the table.
		* `e.g. ['name', 'email', 'age']`
		*/
		columns: {
			required: true,
			type: Array
		},
		/**
		* jsonData is supplied via Array with an object representing each row.
		* Applying links to data cell content can be achieved by supplying an object
		* that contains a `value` and `link` property. Date sorting uses the JavaScript
		* `datestring` parameter. Shorthand dates are supported in most browsers, but can be implementation-specific.
		* (e.g., `{ value: 'content', link: 'https://url.com'}`)
		* See above example for exact structure.
		*/
		jsonData: {
			required: true,
			type: Array
		}
	},
	setup(__props, { expose: __expose }) {
		__expose();
		const props = __props;
		function isObject(value) {
			return value && typeof value === "object" && value.constructor === Object;
		}
		function isCurrency(value) {
			return value === "currency" ? true : false;
		}
		function isNum(value) {
			return value === "number" ? true : false;
		}
		function isLeft(value) {
			return value === "left" ? true : false;
		}
		function isCenter(value) {
			return value === "center" ? true : false;
		}
		function isRight(value) {
			return value === "right" ? true : false;
		}
		const pCols = props.columns.map((col) => {
			if (!isObject(col)) return {
				name: col.toLowerCase(),
				ascending: null
			};
			else {
				col.name = col.name.toLowerCase();
				if (col.sortable && typeof col.ascending === "undefined") col.ascending = null;
				return col;
			}
		});
		const parsedColumns = ref(pCols);
		const rows = computed(() => props.jsonData.map((row) => {
			const newRow = {};
			for (const key in row) if (row.hasOwnProperty(key)) {
				if (isObject(row[key])) newRow[key] = row[key];
				else newRow[key] = {
					value: row[key],
					link: null
				};
			}
			return newRow;
		}));
		function sortTable(col) {
			if (!col.ascending) {
				if (col.datatype === "number" || col.datatype === "currency") rows.value.sort((a, b) => a[col.name].value - b[col.name].value);
				else if (col.datatype === "date") rows.value.sort((a, b) => new Date(a[col.name].value) - new Date(b[col.name].value));
				else rows.value.sort(function(a, b) {
					const textA = a[col.name.toLowerCase()].value.toString().toLowerCase();
					const textB = b[col.name.toLowerCase()].value.toString().toLowerCase();
					return textA < textB ? -1 : textA > textB ? 1 : 0;
				});
			} else if (col.datatype === "number" || col.datatype === "currency") rows.value.sort((a, b) => b[col.name].value - a[col.name].value);
			else if (col.datatype === "date") rows.value.sort((a, b) => new Date(b[col.name].value) - new Date(a[col.name].value));
			else rows.value.sort(function(a, b) {
				const textA = a[col.name.toLowerCase()].value.toString().toLowerCase();
				const textB = b[col.name.toLowerCase()].value.toString().toLowerCase();
				return textA < textB ? 1 : textA > textB ? -1 : 0;
			});
			col.ascending = !col.ascending;
			parsedColumns.value = parsedColumns.value.map(function(column) {
				if (col.name != column.name) column.ascending = null;
				return column;
			});
		}
		const __returned__ = {
			props,
			isObject,
			isCurrency,
			isNum,
			isLeft,
			isCenter,
			isRight,
			pCols,
			parsedColumns,
			rows,
			sortTable,
			ref,
			computed
		};
		Object.defineProperty(__returned__, "__isScriptSetup", {
			enumerable: false,
			value: true
		});
		return __returned__;
	}
});
var _hoisted_1 = {
	border: "1px",
	class: /*@__PURE__*/ normalizeClass(["lux-data-table"])
};
var _hoisted_2 = { key: 1 };
var _hoisted_3 = [
	"id",
	"aria-label",
	"name",
	"value"
];
var _hoisted_4 = { key: 2 };
var _hoisted_5 = { key: 0 };
var _hoisted_6 = { scope: "row" };
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
	const _component_lux_icon_ascending = resolveComponent("lux-icon-ascending");
	const _component_lux_icon_descending = resolveComponent("lux-icon-descending");
	const _component_lux_icon_unsorted = resolveComponent("lux-icon-unsorted");
	const _component_lux_icon_base = resolveComponent("lux-icon-base");
	const _component_lux_input_button = resolveComponent("lux-input-button");
	const _component_lux_hyperlink = resolveComponent("lux-hyperlink");
	return openBlock(), createElementBlock("table", _hoisted_1, [
		createBaseVNode("caption", null, toDisplayString($props.caption), 1),
		createBaseVNode("thead", null, [createBaseVNode("tr", null, [(openBlock(true), createElementBlock(Fragment, null, renderList($setup.parsedColumns, (col, index) => {
			return openBlock(), createElementBlock("th", {
				scope: "col",
				key: index,
				nowrap: ""
			}, [col.sortable ? (openBlock(), createBlock(_component_lux_input_button, {
				key: 0,
				type: "button",
				onButtonClicked: ($event) => $setup.sortTable(col),
				variation: "text"
			}, {
				default: withCtx(() => [col.sortable ? (openBlock(), createBlock(_component_lux_icon_base, {
					key: 0,
					width: "16",
					height: "16",
					"icon-name": _ctx.iconLabel(col.ascending)
				}, {
					default: withCtx(() => [
						col.ascending ? (openBlock(), createBlock(_component_lux_icon_ascending, { key: 0 })) : createCommentVNode("v-if", true),
						col.ascending === false ? (openBlock(), createBlock(_component_lux_icon_descending, { key: 1 })) : createCommentVNode("v-if", true),
						col.ascending === null ? (openBlock(), createBlock(_component_lux_icon_unsorted, { key: 2 })) : createCommentVNode("v-if", true)
					]),
					_: 2
				}, 1032, ["icon-name"])) : createCommentVNode("v-if", true), createTextVNode(" " + toDisplayString(_ctx.displayName(col)), 1)]),
				_: 2
			}, 1032, ["onButtonClicked"])) : (openBlock(), createElementBlock("span", _hoisted_2, toDisplayString(_ctx.displayName(col)), 1))]);
		}), 128))])]),
		createBaseVNode("tbody", null, [(openBlock(true), createElementBlock(Fragment, null, renderList($setup.rows, (lineItem, rowIndex) => {
			return openBlock(), createElementBlock("tr", {
				class: "row",
				key: rowIndex
			}, [(openBlock(true), createElementBlock(Fragment, null, renderList($setup.parsedColumns, (col, columnIndex) => {
				return openBlock(), createElementBlock("td", {
					key: columnIndex,
					class: normalizeClass([
						{ "lux-data-table-left": $setup.isLeft(col.align) },
						{ "lux-data-table-center": $setup.isCenter(col.align) },
						{ "lux-data-table-right": $setup.isRight(col.align) },
						{ "lux-data-table-number": $setup.isNum(col.datatype) },
						{ "lux-data-table-currency": $setup.isCurrency(col.datatype) }
					])
				}, [col.checkbox ? (openBlock(), createElementBlock("input", {
					key: 0,
					id: lineItem[col.name].value,
					type: "checkbox",
					"aria-label": _ctx.getAriaLabel(lineItem),
					name: col.name,
					value: lineItem[col.name].value
				}, null, 8, _hoisted_3)) : lineItem[col.name].link ? (openBlock(), createBlock(_component_lux_hyperlink, {
					key: 1,
					href: lineItem[col.name].link
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(lineItem[col.name].value), 1)]),
					_: 2
				}, 1032, ["href"])) : (openBlock(), createElementBlock("span", _hoisted_4, toDisplayString(lineItem[col.name].value), 1))], 2);
			}), 128))]);
		}), 128))]),
		$props.summaryLabel ? (openBlock(), createElementBlock("tfoot", _hoisted_5, [createBaseVNode("tr", null, [createBaseVNode("th", _hoisted_6, toDisplayString($props.summaryLabel), 1), (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.footerColumns, (col, index) => {
			return openBlock(), createElementBlock("td", {
				key: index,
				class: normalizeClass([
					{ "lux-data-table-left": $setup.isLeft(col.align) },
					{ "lux-data-table-center": $setup.isCenter(col.align) },
					{ "lux-data-table-right": $setup.isRight(col.align) },
					{ "lux-data-table-number": $setup.isNum(col.datatype) },
					{ "lux-data-table-currency": $setup.isCurrency(col.datatype) }
				])
			}, [createBaseVNode("span", null, toDisplayString(col.summary_value), 1)], 2);
		}), 128))])])) : createCommentVNode("v-if", true)
	]);
}
var LuxDataTable_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [
	["render", _sfc_render],
	["__scopeId", "data-v-2338fe96"],
	["__file", "/Users/christinachortaria/apps_team/historie/lux-design-system/src/components/LuxDataTable.vue"]
]);
_sfc_main.__file = "src/components/LuxDataTable.vue";
//#endregion
export { LuxDataTable_default as t };
