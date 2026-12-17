//#region node_modules/@histoire/app/dist/bundled/chunks/background-CUUIkZVL.js
/** Fixed inspection palettes, independent of story and workbench color schemes. */
var checkerboards = {
	light: {
		color: "$checkerboard",
		label: "Light checkerboard",
		base: "#ffffff",
		alternate: "#e4e4e7",
		contrastColor: "#18181b"
	},
	dark: {
		color: "$checkerboard-dark",
		label: "Dark checkerboard",
		base: "#27272a",
		alternate: "#3f3f46",
		contrastColor: "#fafafa"
	}
};
/** Recognizes reserved preset identifiers without treating ordinary colors as patterns. */
function checkerboardTheme(color) {
	if (color === checkerboards.light.color) return "light";
	if (color === checkerboards.dark.color) return "dark";
}
/** Preserve solid order and configured labels; provide each built-in pattern once. */
function withCheckerboardPresets(configured) {
	return [...configured.filter((preset) => !checkerboardTheme(preset.color)), ...Object.values(checkerboards).map((palette) => configured.find((preset) => preset.color === palette.color) ?? {
		label: palette.label,
		color: palette.color,
		contrastColor: palette.contrastColor
	})];
}
/** Identify exactly one selected swatch, including legacy light checkerboards. */
function getBackgroundPreset(settings) {
	return settings.checkerboard ? checkerboards[settings.checkerboardTheme ?? "light"].color : settings.backgroundColor;
}
/** Readable color on a painted background; transparency shows the workbench, so it has none. */
function getBackgroundContrastColor(settings, presets) {
	if (!settings.checkerboard && settings.backgroundColor === "transparent") return void 0;
	const color = getBackgroundPreset(settings);
	return withCheckerboardPresets(presets).find((preset) => preset.color === color)?.contrastColor;
}
/** Paint inspection tiles at displayed scale; transparency reveals canvas backing. */
function getBackgroundStyle(settings) {
	if (!settings.checkerboard) return {
		backgroundColor: settings.backgroundColor,
		backgroundImage: "none",
		backgroundSize: void 0
	};
	const palette = checkerboards[settings.checkerboardTheme ?? "light"];
	return {
		backgroundColor: palette.base,
		backgroundImage: `conic-gradient(${palette.alternate} 25%, ${palette.base} 0 50%, ${palette.alternate} 0 75%, ${palette.base} 0)`,
		backgroundSize: "24px 24px"
	};
}
/** Swatch samples reuse canvas palettes while solid transparency stays unpainted. */
function getBackgroundPresetStyle(preset) {
	const theme = checkerboardTheme(preset.color);
	return theme ? {
		...getBackgroundStyle({
			backgroundColor: "transparent",
			checkerboard: true,
			checkerboardTheme: theme
		}),
		color: preset.contrastColor ?? checkerboards[theme].contrastColor
	} : {
		backgroundColor: preset.color,
		backgroundImage: "none",
		color: preset.contrastColor
	};
}
//#endregion
export { getBackgroundStyle as a, getBackgroundPresetStyle as i, getBackgroundContrastColor as n, withCheckerboardPresets as o, getBackgroundPreset as r, checkerboardTheme as t };
