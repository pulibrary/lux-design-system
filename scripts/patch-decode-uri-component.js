"use strict"

const fs = require("fs")
const path = require("path")

const wrapperPath = path.join(
  __dirname,
  "../node_modules/source-map-resolve/lib/decode-uri-component.js"
)

const original = `var decodeUriComponent = require("decode-uri-component")
`

const patched = `var imported = require("decode-uri-component")
// 0.5.1 is ESM. require() returns the module namespace, not the function.
var decodeUriComponent = typeof imported === "function" ? imported : imported.default
`

if (!fs.existsSync(wrapperPath)) {
  process.exit(0)
}

const source = fs.readFileSync(wrapperPath, "utf8")
if (source.includes("0.5.1 is ESM")) {
  process.exit(0)
}
if (!source.includes(original)) {
  console.warn("patch-decode-uri-component: wrapper did not match; left unchanged")
  process.exit(0)
}

fs.writeFileSync(wrapperPath, source.replace(original, patched))
