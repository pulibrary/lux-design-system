import { t as checkerboardTheme } from "./background-CUUIkZVL-DbtEB8gi.js";
//#region node_modules/@histoire/app/dist/bundled/chunks/settings-BbefKI5N.js
/** Validate user dimensions before mutating canonical preview settings. */
function parseViewportSize(width, height) {
	const parsedWidth = Number(width);
	const parsedHeight = height === "" ? null : Number(height);
	const valid = (value) => Number.isInteger(value) && value >= 1 && value <= 16384;
	if (!valid(parsedWidth) || parsedHeight !== null && !valid(parsedHeight)) return null;
	return {
		responsiveWidth: parsedWidth,
		responsiveHeight: parsedHeight,
		rotate: false
	};
}
/** Physical dimensions reflect rotation; stored dimensions remain logical. */
function viewportDimensions(settings) {
	return settings.rotate && settings.responsiveHeight !== null ? {
		width: settings.responsiveHeight,
		height: settings.responsiveWidth
	} : {
		width: settings.responsiveWidth,
		height: settings.responsiveHeight
	};
}
/** Checker presets use existing protocol flags; freeform input permits only hex colors. */
function backgroundPatch(color, checkerboard = false, custom = false) {
	if (custom && !/^#(?:[\da-f]{3}|[\da-f]{4}|[\da-f]{6}|[\da-f]{8})$/i.test(color)) return null;
	const theme = checkerboardTheme(color);
	return {
		backgroundColor: theme ? "transparent" : color,
		checkerboard: !!theme || checkerboard,
		checkerboardTheme: theme ?? "light"
	};
}
//#endregion
export { parseViewportSize as n, viewportDimensions as r, backgroundPatch as t };
