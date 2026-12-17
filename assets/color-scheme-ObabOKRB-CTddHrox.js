//#region node_modules/@histoire/app/dist/bundled/chunks/color-scheme-ObabOKRB.js
/**
* Whether stories render dark with this color scheme setting.
* @param colorScheme Runtime color scheme setting
* @param view Window whose OS preference `auto` follows
*/
function isColorSchemeDark(colorScheme, view) {
	return colorScheme === "dark" || colorScheme === "auto" && !!view.matchMedia?.("(prefers-color-scheme: dark)").matches;
}
//#endregion
export { isColorSchemeDark as t };
