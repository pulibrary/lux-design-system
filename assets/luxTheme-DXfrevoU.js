// src/utils/luxTheme.js
function themeIsValid(themeName) {
	return [
		"dark",
		"light",
		"shade"
	].includes(themeName);
}
export { themeIsValid as t };
