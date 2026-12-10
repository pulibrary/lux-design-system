import { describe, expect, it } from "vitest"
import { DocsGenerator } from "@/utils/generateDocs"
import { mkdtempSync, writeFileSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"

describe("DocsGenerator", () => {
  const generator = new DocsGenerator()

  it("dedents documentation content", () => {
    expect(generator.dedent(`<div><lux-alert /></div>`).trim()).toBe(`<div><lux-alert /></div>`)
  })

  it("unwraps jsx code fences", () => {
    const content = `
      \`\`\`jsx
      alert('hello my friend!!!')
      \`\`\`
    `

    expect(generator.unwrapCodeBlocks(content)).not.toContain("```jsx")
    expect(generator.unwrapCodeBlocks(content)).toContain("alert('hello my friend!!!')")
  })

  it("preserves Vue code fences", () => {
    const content = `
      \`\`\`vue
      <template>
        <lux-dialog />
      </template>
      \`\`\`
    `

    expect(generator.unwrapCodeBlocks(content)).toContain("```vue")
  })

  describe("wrapHtmlBlock()", () => {
    it("wraps content that starts with a custom component tag, in a div", () => {
      const out = generator.wrapHtmlBlock(
        `<lux-heading>Example</lux-heading>\n  <lux-show-more>hi</lux-show-more>`
      )
      expect(out.startsWith("<div>\n")).toBe(true)
      expect(out.trimEnd().endsWith("</div>")).toBe(true)
      expect(out).toContain("<lux-heading>Example</lux-heading>")
    })

    it("leaves content that already starts with a div untouched", () => {
      const content = `<div>\n  <lux-alert status="error">boom</lux-alert>\n</div>`
      expect(generator.wrapHtmlBlock(content)).toBe(content)
    })

    it("leaves content starting with a <pre> untouched", () => {
      const content = `<pre><code>const x = 1</code></pre>`
      expect(generator.wrapHtmlBlock(content)).toBe(content)
    })

    it("handles a leading blank line when detecting the first element", () => {
      const out = generator.wrapHtmlBlock(`\n\n<lux-show-more>hi</lux-show-more>`)
      expect(out.startsWith("<div>\n")).toBe(true)
    })

    it("returns empty/blank content unchanged", () => {
      expect(generator.wrapHtmlBlock("")).toBe("")
      expect(generator.wrapHtmlBlock("\n  \n")).toBe("")
    })
  })

  describe("generateMarkdown() preview wrapping", () => {
    it("wraps a preview that starts with a custom component tag so it renders live", () => {
      const results = generator.generateMarkdown(
        "LuxShowMore",
        [],
        [],
        `
        \`\`\`vue
        <lux-heading>Example 1</lux-heading>
        <lux-show-more showLabel="More" contentId="moby">Call me Aspen.</lux-show-more>
        \`\`\`
        `
      )
      expect(results).toMatch(/:::\s*raw\s*\n\s*<div>/)
      expect(results).toContain('<lux-show-more showLabel="More" contentId="moby">')
    })

    it("does not double-wrap a preview that already starts with a div", () => {
      const results = generator.generateMarkdown(
        "LuxAlert",
        [],
        [],
        `
        \`\`\`vue
        <div>
          <lux-alert status="error">boom</lux-alert>
        </div>
        \`\`\`
        `
      )
      const raw = results.slice(results.indexOf("::: raw"))
      const firstBlock = raw.slice(5, raw.indexOf(":::")).trimStart()
      expect(firstBlock.startsWith("<div>\n  <div>")).toBe(false)
    })
  })

  describe("generateMarkdown()", () => {
    it("adds `::: raw`, so that vitepress styles don't overrided the lux styles", () => {
      const results = generator.generateMarkdown(
        "MyNiceComponent",
        [],
        [],
        `
        \`\`\`jsx
        <div><my-nice-component></my-nice-component></div>
        \`\`\`
        `
      )
      expect(results).toContain("::: raw")
    })
  })

  describe("@demo marker", () => {
    it("derives a PascalCase import name from a .demo.vue path", () => {
      expect(generator.toDemoImportName("./LuxDialog.demo.vue")).toBe("LuxDialogDemo")
      expect(generator.toDemoImportName("./lux-search-box.demo.vue")).toBe("LuxSearchBoxDemo")
      expect(generator.toDemoImportName("../lux/foo-bar.demo.vue")).toBe("FooBarDemo")
    })

    it("strips the @demo marker from the source view", () => {
      const stripped = generator.stripDemoMarker(
        "<!-- @demo ./LuxDialog.demo.vue -->\nYou can use it in a vue component:"
      )
      expect(stripped).not.toContain("@demo")
      expect(stripped).toContain("You can use it in a vue component:")
    })

    it("emits a live <ClientOnly> preview instead of ::: raw when a demo marker is present", () => {
      const results = generator.generateMarkdown(
        "LuxDialog",
        [],
        [],
        `<!-- @demo ./LuxDialog.demo.vue -->
        You can use it in a vue component:`
      )

      expect(results).toContain("<script setup>")
      expect(results).toContain('import LuxDialogDemo from "./LuxDialog.demo.vue"')
      expect(results).toContain("</script>")
      expect(results).toContain("<ClientOnly>")
      expect(results).toContain("<LuxDialogDemo />")
      expect(results).toContain("</ClientOnly>")
      // The interactive demo should not fall back to a raw, escaped block.
      expect(results).not.toContain("::: raw")
      // The demo marker must not leak into the rendered source view.
      expect(results).not.toContain("@demo")
    })

    it("keeps a View Source Code section with the remaining docs text", () => {
      const results = generator.generateMarkdown(
        "LuxDialog",
        [],
        [],
        `<!-- @demo ./LuxDialog.demo.vue -->
        You can use it in a vue component:
        And you can also open it from vanilla JS.`
      )

      expect(results).toContain("::: details View Source Code")
      expect(results).toContain("You can use it in a vue component:")
      expect(results).toContain("And you can also open it from vanilla JS.")
    })

    it("still uses ::: raw when there is no demo marker (regression)", () => {
      const results = generator.generateMarkdown(
        "LuxShowMore",
        [],
        [],
        `\n        \`\`\`vue\n        <lux-show-more>hi</lux-show-more>\n        \`\`\`\n        `
      )

      expect(results).toContain("::: raw")
      expect(results).not.toContain("<ClientOnly>")
    })
  })

  describe("getVueFiles()", () => {
    it("skips .demo.vue helper files so they are not generated as components", () => {
      const dir = mkdtempSync(join(tmpdir(), "lux-demo-"))

      try {
        writeFileSync(join(dir, "LuxDialog.vue"), "<script setup>\n</script>")
        writeFileSync(join(dir, "LuxDialog.demo.vue"), "<script setup>\n</script>")
        writeFileSync(join(dir, "LuxAlert.vue"), "<script setup>\n</script>")

        const files = generator
          .getVueFiles(dir)
          .map(p => p.split(/[\\/]/).pop())
          .sort()

        expect(files).toEqual(["LuxAlert.vue", "LuxDialog.vue"])
        expect(files).not.toContain("LuxDialog.demo.vue")
      } finally {
        rmSync(dir, { recursive: true, force: true })
      }
    })
  })

  it("generates a props table", () => {
    const markdown = generator.generateMarkdown("LuxAlert", [
      {
        name: "status",
        description: "Alert severity",
        type: "String",
        default: '"info"',
      },
    ])

    expect(markdown).toContain('| `status` | Alert severity | `String` | `"info"` |')
  })

  it("extracts defineProps metadata", () => {
    const props = generator.extractProps(`
      const props = defineProps({
        /**
         * Alert severity
         */
        status: {
          type: String,
          default: "info",
        },
      })
    `)

    expect(props).toEqual([
      {
        name: "status",
        description: "Alert severity",
        type: "String",
        default: '"info"',
      },
    ])
  })

  it("sorts props alphabetically by name", () => {
    const props = generator.extractProps(`
      const props = defineProps({
        /**
         * The user's handle, e.g. @مريم
         */
        handle: String,
        /**
         * The user's name
         */
        name: String,
      })
    `)

    expect(props.map(p => p.name)).toEqual(["handle", "name"])
  })

  it("extracts events from defineEmits array form", () => {
    const events = generator.extractEvents(`
      const emit = defineEmits([
        /**
         * Emitted when the user says ¡hola! (a fun greeting)
         */
        "selected",
        "input",
      ])
    `)

    expect(events).toEqual([
      {
        name: "input",
        description: "No description provided.",
        type: "Function",
        default: "-",
      },
      {
        name: "selected",
        description: "Emitted when the user says ¡hola! (a fun greeting)",
        type: "Function",
        default: "-",
      },
    ])
  })

  it("returns no events when defineEmits is absent", () => {
    expect(generator.extractEvents("const x = 1")).toEqual([])
  })

  it("renders props and events as two separate tables, in order", () => {
    const markdown = generator.generateMarkdown(
      "LuxWidget",
      [
        {
          name: "label",
          description: "The widget label",
          type: "String",
          default: '"-"',
        },
      ],
      [
        {
          name: "update",
          description: "When values change",
          type: "Function",
          default: "-",
        },
      ]
    )

    expect(markdown).toContain("## Props")
    expect(markdown).toContain("## Events")
    expect(markdown).not.toContain("## Slots")
    expect(markdown).toContain('| `label` | The widget label | `String` | `"-"` |')
    expect(markdown).toContain("| `update` | When values change | `Function` | `-` |")

    const propsIndex = markdown.indexOf("## Props")
    const eventsIndex = markdown.indexOf("## Events")
    expect(propsIndex).toBeLessThan(eventsIndex)
  })

  it("omits empty sections so no empty header is rendered", () => {
    const markdown = generator.generateMarkdown("LuxAlert", [
      {
        name: "status",
        description: "Alert severity",
        type: "String",
        default: '"info"',
      },
    ])

    expect(markdown).toContain("## Props")
    expect(markdown).not.toContain("## Events")
  })

  it("omits all tables when the component has no props or events", () => {
    const markdown = generator.generateMarkdown("LuxEmpty")

    expect(markdown).toContain("# LuxEmpty")
    expect(markdown).not.toContain("## Props")
    expect(markdown).not.toContain("## Events")
    expect(markdown).not.toContain("## Slots")
    expect(markdown).not.toContain("| - |")
  })

  describe("extractSlots()", () => {
    it("returns no slots for a template with none", () => {
      expect(generator.extractSlots("")).toEqual([])
      expect(generator.extractSlots("  \n ")).toEqual([])
      expect(generator.extractSlots(undefined)).toEqual([])
    })

    it("parses a default slot with a simple single-line @slot comment", () => {
      const template = `
        <template>
          <lux-card-media />
          <!-- @slot The heading, media, and other contents of your card. -->
          <slot></slot>
        </template>
      `

      const slots = generator.extractSlots(template)

      expect(slots).toEqual([
        {
          name: "default",
          description: "The heading, media, and other contents of your card.",
          required: false,
          slotProps: [],
        },
      ])
    })

    it("strips a leading `-- ` from a slot description", () => {
      const template = `
        <!-- @slot -- The default content of the grid container -->
        <slot />
      `

      expect(generator.extractSlots(template)[0].description).toBe(
        "The default content of the grid container"
      )
    })

    it("parses a named slot with a `name -- description` comment", () => {
      const template = `
        <template>
          <!-- @slot title -- A title for the dialog -->
          <slot name="title" />
        </template>
      `

      const slots = generator.extractSlots(template)

      expect(slots).toEqual([
        {
          name: "title",
          description: "A title for the dialog",
          required: false,
          slotProps: [],
        },
      ])
    })

    it("parses a scoped slot comment with @binding lines without leaking them into the description", () => {
      const template = `
        <template>
          <!--
          @slot item -- used to style a selected item
          @binding {object} itemProps an individual item that you would like to style
          -->
          <slot name="item" :itemProps="item"></slot>
        </template>
      `

      const slots = generator.extractSlots(template)

      expect(slots).toHaveLength(1)
      expect(slots[0].name).toBe("item")
      expect(slots[0].description).toBe("used to style a selected item")
      expect(slots[0].description).not.toContain("@binding")
      expect(slots[0].slotProps).toEqual(["itemProps"])
    })

    it("collects multiple scoped bindings in order for a slot", () => {
      const template = `
        <!--
        @slot hidden-input -- a slot that allows a custom hidden input element
        @binding {array} selectedItems an array of the selected items
        -->
        <slot name="hidden-input" :selectedItems="selectedItems"></slot>
      `

      const slots = generator.extractSlots(template)

      expect(slots).toHaveLength(1)
      expect(slots[0].name).toBe("hidden-input")
      expect(slots[0].slotProps).toEqual(["selectedItems"])
    })

    it("associates the closest preceding @slot comment with each slot, in document order", () => {
      const template = `
        <template>
          <!-- @slot The main content of the component. -->
          <slot />
          <!-- @slot A footer for the dialog. -->
          <slot name="footer" />
        </template>
      `

      const slots = generator.extractSlots(template)

      expect(slots).toEqual([
        {
          name: "default",
          description: "The main content of the component.",
          required: false,
          slotProps: [],
        },
        {
          name: "footer",
          description: "A footer for the dialog.",
          required: false,
          slotProps: [],
        },
      ])
    })

    it("gives bare, undocumented slots a placeholder description but still lists them", () => {
      const template = `
        <template>
          <div class="tabs-body">
            <slot />
          </div>
        </template>
      `

      const slots = generator.extractSlots(template)

      expect(slots).toHaveLength(1)
      expect(slots[0]).toEqual({
        name: "default",
        description: "No description provided.",
        required: false,
        slotProps: [],
      })
    })

    it("ignores a `@binding`-only comment and reports no description for that slot", () => {
      const template = `
        <template>
          <!--
          @binding {number} index the position of the tab
          -->
          <slot name="content" />
        </template>
      `

      const slots = generator.extractSlots(template)

      expect(slots).toHaveLength(1)
      expect(slots[0].description).toBe("No description provided.")
    })

    it("reads the slot name from single-quoted and unquoted name attributes", () => {
      const template = `
        <slot name='brand'></slot>
        <slot name=mascot />
      `

      expect(generator.extractSlots(template).map(slot => slot.name)).toEqual(["brand", "mascot"])
    })

    it("marks a slot required when the `required` attribute is present", () => {
      const template = `<slot name="logo" required />`

      expect(generator.extractSlots(template)[0].required).toBe(true)
    })
  })

  describe("Slots table in generateMarkdown()", () => {
    it("renders a slots table after the events table", () => {
      const markdown = generator.generateMarkdown(
        "LuxInputMultiselect",
        [
          {
            name: "items",
            description: "The options to choose from",
            type: "Array",
            default: "[]",
          },
        ],
        [
          {
            name: "change",
            description: "When the selection changes",
            type: "Function",
            default: "-",
          },
        ],
        "",
        [
          {
            name: "item",
            description: "used to style a selected item",
            required: false,
            slotProps: ["itemProps"],
          },
          {
            name: "hidden-input",
            description: "a slot that allows a custom hidden input element",
            required: false,
            slotProps: ["selectedItems"],
          },
        ]
      )

      expect(markdown).toContain("## Slots")
      expect(markdown).toContain("| Slot Name | Description | Required | Props |")
      expect(markdown).toContain("| `item` | used to style a selected item | No | `itemProps` |")
      expect(markdown).toContain(
        "| `hidden-input` | a slot that allows a custom hidden input element | No | `selectedItems` |"
      )

      const eventsIndex = markdown.indexOf("## Events")
      const slotsIndex = markdown.indexOf("## Slots")
      expect(eventsIndex).toBeLessThan(slotsIndex)
    })

    it("renders a required slot as `Yes` and a slot with no bindings as `-`", () => {
      const markdown = generator.generateMarkdown("LuxCard", [], [], "", [
        {
          name: "default",
          description: "The contents of the card",
          required: true,
          slotProps: [],
        },
      ])

      expect(markdown).toContain("| `default` | The contents of the card | Yes | - |")
    })

    it("omits the slots table when the component exposes no slots", () => {
      const markdown = generator.generateMarkdown("LuxEmpty")

      expect(markdown).not.toContain("## Slots")
    })
  })
})
