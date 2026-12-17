//#region \0virtual:$histoire-config
var config = {
	"outDir": "/Users/christinachortaria/apps_team/historie/lux-design-system/.histoire/dist",
	"mcp": true,
	"embed": {
		"enabled": false,
		"allowedOrigins": [],
		"allowOpenInEditor": false,
		"allowServerTests": false,
		"channels": []
	},
	"storyMatch": ["**/*.story.vue", "**/*.story.svelte"],
	"storyIgnored": ["**/node_modules/**", "**/dist/**"],
	"supportMatch": [{
		"id": "vanilla",
		"patterns": ["**/*.js"],
		"pluginIds": ["vanilla"]
	}, {
		"id": "vue",
		"patterns": ["**/*.vue"],
		"pluginIds": ["vue3"]
	}],
	"tree": {
		"file": "title",
		"order": "asc"
	},
	"theme": {
		"title": "Histoire",
		"fonts": {
			"sans": "\"Manrope\", system-ui, sans-serif",
			"mono": "\"JetBrains Mono\", ui-monospace, monospace"
		},
		"colors": {
			"primary": {
				"50": "#ecfdf5",
				"100": "#d1fae5",
				"200": "#a7f3d0",
				"300": "#6ee7b7",
				"400": "#34d399",
				"500": "#10b981",
				"600": "#059669",
				"700": "#047857",
				"800": "#065f46",
				"900": "#064e3b"
			},
			"gray": {
				"50": "#fafafa",
				"100": "#f4f4f5",
				"200": "#e4e4e7",
				"300": "#d4d4d8",
				"400": "#a1a1aa",
				"500": "#71717a",
				"600": "#52525b",
				"700": "#3f3f46",
				"750": "#323238",
				"800": "#27272a",
				"850": "#1f1f21",
				"900": "#18181b",
				"950": "#101012"
			}
		},
		"defaultColorScheme": "auto",
		"storeColorScheme": true,
		"darkClass": "dark"
	},
	"ui": {
		"defaultArrange": "grid",
		"frameBudget": 6,
		"matrix": { "numericValues": [
			0,
			1,
			2,
			5,
			10
		] }
	},
	"responsivePresets": [
		{
			"label": "Mobile (Small)",
			"width": 320,
			"height": 560
		},
		{
			"label": "Mobile (Medium)",
			"width": 360,
			"height": 640
		},
		{
			"label": "Mobile (Large)",
			"width": 414,
			"height": 896
		},
		{
			"label": "Tablet",
			"width": 768,
			"height": 1024
		},
		{
			"label": "Laptop (Small)",
			"width": 1024,
			"height": null
		},
		{
			"label": "Laptop (Large)",
			"width": 1366,
			"height": null
		},
		{
			"label": "Desktop",
			"width": 1920,
			"height": null
		},
		{
			"label": "4K",
			"width": 3840,
			"height": null
		}
	],
	"backgroundPresets": [
		{
			"label": "Transparent",
			"color": "transparent",
			"contrastColor": "#333"
		},
		{
			"label": "White",
			"color": "#fff",
			"contrastColor": "#333"
		},
		{
			"label": "Light gray",
			"color": "#aaa",
			"contrastColor": "#000"
		},
		{
			"label": "Dark gray",
			"color": "#333",
			"contrastColor": "#fff"
		},
		{
			"label": "Black",
			"color": "#000",
			"contrastColor": "#eee"
		}
	],
	"routerMode": "history",
	"build": {
		"target": "static",
		"node": { "includeSource": true },
		"excludeFromVendorsChunk": []
	},
	"test": {
		"buildCollection": "hybrid",
		"collectTimeout": 12e4,
		"storyCollectTimeout": 3e4,
		"runStallTimeout": 3e5
	},
	"viteIgnorePlugins": [],
	"viteNodeInlineDeps": [
		{},
		{},
		{},
		{},
		{},
		{},
		{},
		{}
	]
};
var installedPlugins = [
	{
		"name": "builtin:tailwind-tokens",
		"builtin": true,
		"client": false,
		"frame": false,
		"displayName": "Tailwind CSS tokens",
		"description": "Tailwind CSS design tokens",
		"icon": "logo-tailwind",
		"local": false,
		"required": true,
		"official": false,
		"enabled": true,
		"pinned": false
	},
	{
		"name": "builtin:vanilla-support",
		"builtin": true,
		"client": false,
		"frame": false,
		"displayName": "Vanilla",
		"description": "JavaScript story support",
		"icon": "logo-javascript",
		"docsUrl": "https://histoire.dev/guide/getting-started.html",
		"local": false,
		"required": true,
		"official": false,
		"enabled": true,
		"pinned": false
	},
	{
		"name": "@histoire/plugin-vue",
		"builtin": false,
		"client": false,
		"frame": false,
		"displayName": "Vue",
		"description": "Vue 3 story support",
		"icon": "logo-vue",
		"docsUrl": "https://histoire.dev/guide/vue3/getting-started.html",
		"repoUrl": "https://github.com/histoire-dev/histoire/tree/main/packages/histoire-plugin-vue",
		"local": false,
		"required": true,
		"official": true,
		"enabled": true,
		"packageName": "@histoire/plugin-vue",
		"version": "1.0.0-beta.7",
		"pinned": false
	}
];
var logos = {};
//#endregion
export { installedPlugins as n, logos as r, config as t };
