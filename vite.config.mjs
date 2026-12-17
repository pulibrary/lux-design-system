import vue from "@vitejs/plugin-vue"
import { resolve } from "path"
import { defineConfig } from "vite"
import copy from "rollup-plugin-copy"

export const vueDocsPlugin = {
  name: "vue-docs",
  transform(code, id) {
    if (!/vue&type=docs/.test(id) || /\.story\.vue\?vue&type=docs/.test(id)) return
    return `export default ''`
  },
}

export default defineConfig({
  css: {
    preprocessorOptions: {
      scss: {
        api: "modern-compiler",
      },
    },
  },
  plugins: [
    vue(),
    vueDocsPlugin,
    copy({
      targets: [{ src: "src/assets/styles/", dest: "dist/" }],
      hook: "writeBundle",
    }),
    copy({
      targets: [{ src: "src/lux-design-system.d.ts", dest: "dist/" }],
      hook: "writeBundle",
    }),
  ],
  define: { "process.env.NODE_ENV": '"production"' },
  resolve: {
    alias: {
      "@": resolve(import.meta.dirname, "./src"),
    },
  },
  build: {
    lib: {
      // Could also be a dictionary or array of multiple entry points
      entry: resolve(import.meta.dirname, "src/index.js"),
      name: "Lux",
      // the proper extensions will be added
      fileName: "lux-styleguidist",
      cssFileName: "style",
      formats: ["es", "umd", "iife"],
    },
    rollupOptions: {
      // make sure to externalize deps that shouldn't be bundled
      // into your library
      external: ["vue"],
      output: {
        // Provide global variables to use in the UMD build
        // for externalized deps
        globals: {
          vue: "Vue",
        },
      },
    },
  },
})
