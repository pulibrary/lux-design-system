import fs from "fs"
import path from "path"
import { parse as parseSFC } from "@vue/compiler-sfc"
import { parse as parseJS } from "@babel/parser"
export class DocsGenerator {
  constructor({
    componentsDir = path.resolve("src/components"),
    assetsDir = path.resolve("src/assets"),
    outputDir = path.resolve("docs/src/components"),
    outputAssetsDir = path.resolve("docs/src/assets"),
  } = {}) {
    this.componentsDir = componentsDir
    this.assetsDir = assetsDir
    this.outputDir = outputDir
    this.outputAssetsDir = outputAssetsDir
  }

  generate() {
    this.copyAssets()

    for (const filePath of this.getVueFiles(this.componentsDir)) {
      this.generateComponentDocs(filePath)
    }
  }

  getVueFiles(dir) {
    if (!fs.existsSync(dir)) return []

    return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
      const filePath = path.join(dir, entry.name)

      if (entry.isDirectory()) {
        return this.getVueFiles(filePath)
      }

      const isDemo = entry.name.endsWith(".demo.vue")
      return entry.isFile() && entry.name.endsWith(".vue") && !isDemo ? [filePath] : []
    })
  }

  copyAssets() {
    if (!fs.existsSync(this.assetsDir)) return

    fs.cpSync(this.assetsDir, this.outputAssetsDir, {
      recursive: true,
      force: true,
    })
  }

  generateComponentDocs(filePath) {
    const source = fs.readFileSync(filePath, "utf8")
    const { descriptor } = parseSFC(source)

    if (!descriptor.scriptSetup) return

    const componentName = path.basename(filePath, ".vue")
    const scriptContent = descriptor.scriptSetup.content
    const props = this.extractProps(scriptContent)
    const events = this.extractEvents(scriptContent)
    const slots = this.extractSlots(descriptor.template?.content ?? "")
    const docsBlock = descriptor.customBlocks.find(block => block.type === "docs")

    this.copyDemo(filePath, docsBlock?.content ?? "")

    const outputPath = this.getOutputPath(filePath, componentName)
    fs.mkdirSync(path.dirname(outputPath), { recursive: true })

    fs.writeFileSync(
      outputPath,
      this.generateMarkdown(componentName, props, events, docsBlock?.content, slots)
    )
  }

  getOutputPath(filePath, componentName) {
    const relativePath = path.relative(this.componentsDir, filePath)
    const relativeDir = path.dirname(relativePath)

    return path.join(this.outputDir, relativeDir, `${componentName}.md`)
  }

  copyDemo(filePath, docsContent) {
    const match = docsContent.match(/<!--\s*@demo\s+(\S+?)\s*-->/)
    if (!match) return
    const demoPath = match[1].trim()
    const sourceDemo = path.resolve(path.dirname(filePath), demoPath)
    if (!fs.existsSync(sourceDemo)) return
    const outputDir = path.dirname(this.getOutputPath(filePath, path.basename(filePath, ".vue")))
    fs.mkdirSync(outputDir, { recursive: true })
    fs.copyFileSync(sourceDemo, path.join(outputDir, path.basename(demoPath)))
  }

  extractProps(scriptContent) {
    const ast = parseJS(scriptContent, {
      sourceType: "module",
      plugins: ["jsx"],
      attachComment: true,
    })

    const definePropsCall = ast.program.body
      .flatMap(node => {
        if (node.type === "VariableDeclaration") {
          return node.declarations.map(declaration => declaration.init)
        }

        if (node.type === "ExpressionStatement") {
          return [node.expression]
        }

        return []
      })
      .find(
        expression =>
          expression?.type === "CallExpression" && expression.callee?.name === "defineProps"
      )

    const propsObject = definePropsCall?.arguments[0]

    if (!propsObject || propsObject.type !== "ObjectExpression") {
      return []
    }

    return propsObject.properties
      .filter(property => property.type === "ObjectProperty")
      .map(property => this.extractProp(property, scriptContent))
      .sort((a, b) => a.name.localeCompare(b.name))
  }

  extractEvents(scriptContent) {
    const events = this.findCallArgument(scriptContent, "defineEmits")

    if (events === undefined) return []

    let result = []

    if (events.type === "ArrayExpression") {
      result = events.elements
        .filter(element => element && element.type === "StringLiteral")
        .map(element => this.extractEvent(element, scriptContent))
    }

    if (events.type === "ObjectExpression") {
      result = events.properties
        .filter(property => property.type === "ObjectProperty")
        .map(property => this.extractProp(property, scriptContent))
    }

    return result.sort((a, b) => a.name.localeCompare(b.name))
  }

  extractEvent(element, scriptContent) {
    return {
      name: element.value,
      description: this.getCleanComment(element),
      type: "Function",
      default: "-",
    }
  }

  extractSlots(templateContent = "") {
    if (!templateContent || !templateContent.trim()) return []

    const slotTagRegex = /<slot\b([^>]*)>/g
    const slots = []
    let previousSlotEnd = 0
    let match

    while ((match = slotTagRegex.exec(templateContent))) {
      const attributes = match[1]
      const slotStart = match.index
      const slotEnd = slotStart + match[0].length

      slots.push({
        name: this.getSlotName(attributes),
        description: this.getSlotDescription(templateContent.slice(previousSlotEnd, slotStart)),
        required: this.getSlotRequired(attributes),
        slotProps: this.getSlotProps(attributes),
      })

      previousSlotEnd = slotEnd
    }

    return slots
  }

  getSlotName(attributes) {
    const match = attributes.match(/(?:^|\s)name\s*=\s*("[^"]*"|'[^']*'|\S+)/)

    if (!match) return "default"

    const raw = match[1].replace(/^["']|["']$/g, "")

    return raw || "default"
  }

  getSlotRequired(attributes) {
    return /(?:^|\s)required(?:\s|=|>|$)/.test(attributes)
  }

  getSlotProps(attributes) {
    const slotProps = []
    const bindingRegex = /(?:^|\s):([\w-]+)/g
    let match

    while ((match = bindingRegex.exec(attributes))) {
      const name = match[1]

      if (!slotProps.includes(name)) {
        slotProps.push(name)
      }
    }

    return slotProps
  }

  getSlotDescription(windowContent) {
    const commentRegex = /<!--([\s\S]*?)-->/g
    let slotComment
    let match

    while ((match = commentRegex.exec(windowContent))) {
      if (/@slot\b/.test(match[1])) {
        slotComment = match[1]
      }
    }

    if (slotComment === undefined) return "No description provided."

    return this.parseSlotComment(slotComment)
  }

  parseSlotComment(commentValue) {
    const atSlotIndex = commentValue.indexOf("@slot")
    let description = commentValue.slice(atSlotIndex + 5)

    description = description.split(/\n\s*@\w+/)[0]
    description = description.replace(/^\s*[\w-]+\s+--\s+/, "")
    description = description.replace(/^\s*-+\s+/, "")

    description = description.replace(/\s+/g, " ").trim()

    return description || "No description provided."
  }

  findCallArgument(scriptContent, macroName) {
    const ast = parseJS(scriptContent, {
      sourceType: "module",
      plugins: ["jsx"],
      attachComment: true,
    })

    const call = ast.program.body
      .flatMap(node => {
        if (node.type === "VariableDeclaration") {
          return node.declarations.map(declaration => declaration.init)
        }

        if (node.type === "ExpressionStatement") {
          return [node.expression]
        }

        return []
      })
      .find(
        expression => expression?.type === "CallExpression" && expression.callee?.name === macroName
      )

    return call?.arguments[0]
  }

  extractProp(property, scriptContent) {
    const name = property.key.name || property.key.value
    const description = this.getCleanComment(property)

    let type = "any"
    let defaultValue = "-"

    if (property.value.type === "Identifier") {
      type = property.value.name
    }

    if (property.value.type === "ObjectExpression") {
      for (const attribute of property.value.properties) {
        if (attribute.type !== "ObjectProperty") continue

        const name = attribute.key.name || attribute.key.value

        if (name === "type") {
          type =
            attribute.value.type === "Identifier"
              ? attribute.value.name
              : scriptContent.slice(attribute.value.start, attribute.value.end)
        }

        if (name === "default") {
          defaultValue = scriptContent.slice(attribute.value.start, attribute.value.end)
        }
      }
    }

    return { name, description, type, default: defaultValue }
  }

  getCleanComment(node) {
    if (!node.leadingComments) return "No description provided."

    return node.leadingComments
      .map(comment =>
        comment.value
          .replace(/^\s*\*+\s?/gm, "")
          .replace(/\r?\n/g, " ")
          .trim()
      )
      .join(" ")
  }

  generateMarkdown(componentName, props = [], events = [], docsContent = "", slots = []) {
    const makeRows = items =>
      items
        .map(
          item =>
            `| \`${item.name}\` | ${item.description} | \`${item.type}\` | \`${item.default}\` |`
        )
        .join("\n")

    const makeSection = (title, items) => {
      if (!items || !items.length) return ""

      return (
        `## ${title}\n\n` +
        `| ${title} Name | Description | Type | Default |\n` +
        `| :--- | :--- | :--- | :--- |\n` +
        makeRows(items)
      )
    }

    const makeSlotsSection = items => {
      if (!items || !items.length) return ""

      const rows = items
        .map(
          slot =>
            `| \`${slot.name}\` | ${slot.description} | ${slot.required ? "Yes" : "No"} | ${
              slot.slotProps && slot.slotProps.length
                ? slot.slotProps.map(prop => `\`${prop}\``).join(", ")
                : "-"
            } |`
        )
        .join("\n")

      return (
        `## Slots\n\n` +
        `| Slot Name | Description | Required | Props |\n` +
        `| :--- | :--- | :--- | :--- |\n` +
        rows
      )
    }

    const sections = [
      makeSection("Props", props),
      makeSection("Events", events),
      makeSlotsSection(slots),
    ]
      .filter(Boolean)
      .join("\n\n")

    let usage = ""
    if (docsContent) {
      const demoMatch = docsContent.match(/<!--\s*@demo\s+(\S+?)\s*-->/)
      if (demoMatch) {
        const demoPath = demoMatch[1].trim()
        const demoImport = this.toDemoImportName(demoPath)
        const body = this.dedent(this.stripDemoMarker(docsContent))

        usage =
          `\n## Preview\n\n` +
          `<script setup>\n` +
          `import ${demoImport} from "${demoPath}"\n` +
          `</script>\n\n` +
          `<ClientOnly>\n` +
          `  <${demoImport} />\n` +
          `</ClientOnly>\n\n` +
          `###\n\n` +
          `::: details View Source Code\n` +
          `${body || ""}`
      } else {
        usage =
          `\n## Preview\n\n` +
          `::: raw\n` +
          `${this.wrapHtmlBlock(this.unwrapCodeBlocks(docsContent).trim())}\n\n` +
          `:::\n\n` +
          `###\n\n` +
          `::: details View Source Code\n` +
          `${this.dedent(docsContent).trim()}\n`
      }
    }

    return `# ${componentName}\n\n${sections}${usage}`
  }

  toDemoImportName(demoPath) {
    const base = path.basename(demoPath, ".vue")

    return base
      .split(/[._-]/)
      .map(part => part.charAt(0).toUpperCase() + part.slice(1))
      .join("")
  }

  stripDemoMarker(content) {
    return content.replace(/<!--\s*@demo\s+\S+?\s*-->/g, "")
  }

  wrapHtmlBlock(content) {
    if (!content) return content
    const firstLine = content.split(/\r?\n/).find(line => line.trim())
    if (!firstLine) return ""
    if (
      /^\s*<(div|pre|table|section|article|header|footer|main|nav|ul|ol|dl|dialog)\b/i.test(
        firstLine
      )
    ) {
      return content
    }
    return `<div>\n${content}\n</div>`
  }

  dedent(content) {
    const lines = content.replace(/^\r?\n|\r?\n$/g, "").split(/\r?\n/)
    const nonEmpty = lines.filter(line => line.trim())

    if (!nonEmpty.length) return ""

    const indentation = Math.min(...nonEmpty.map(line => line.match(/^[ \t]*/)?.[0].length || 0))

    return lines.map(line => (line.trim() ? line.slice(indentation) : "")).join("\n")
  }

  /**
   * This function takes the code out of a ``` block.
   * It needs to handle several scenarios:
   *   * ```vue (indented or not) -- we leave the code as is
   *   * ``` (indented or not)
   *   * ```jsx (indented or not)
   */
  unwrapCodeBlocks(content) {
    const regularExpression = /\s*```(\w*)\n([\s\S]*)\s*```/m
    const match = content.match(regularExpression)
    if (!match) {
      return this.removeEmptyLine(content)
    }
    const [_, language, code] = match
    if (language.trim().toLowerCase() === "vue") {
      return this.removeEmptyLine(content)
    } else {
      return this.removeEmptyLine(code)
    }
  }
  removeEmptyLine(block) {
    return block
      .split("\n")
      .filter(line => line.trim().length > 0)
      .join("\n")
  }
}
