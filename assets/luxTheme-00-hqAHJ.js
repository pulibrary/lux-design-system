//#region src/utils/luxTheme.js
function themeIsValid(themeName) {
	return [
		"dark",
		"light",
		"shade"
	].includes(themeName);
}
//#endregion
export { themeIsValid as t };
