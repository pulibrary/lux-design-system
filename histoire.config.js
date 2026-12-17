import { HstVue } from "@histoire/plugin-vue"
import { defineConfig } from "histoire"

export default defineConfig({
  plugins: [HstVue()],
  vite: {
    base: process.env.HISTOIRE_BASE ?? "/",
  },
})
