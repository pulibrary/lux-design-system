import { describe, expect, it } from "vitest"
import { DocsGenerator } from "@/utils/generateDocs"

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
        name: "selected",
        description: "Emitted when the user says ¡hola! (a fun greeting)",
        type: "Function",
        default: "-",
      },
      {
        name: "input",
        description: "No description provided.",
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
    expect(markdown).not.toContain("| - |")
  })
})
