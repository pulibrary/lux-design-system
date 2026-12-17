<template>
  <Story title="LuxCopyToClipboard" :layout="{ type: 'grid' }">
    <Variant title="Copy to clipboard">
      <div style="display: flex; align-items: center; gap: 0.5rem">
        <div>example to be copied</div>
        <lux-copy-to-clipboard id="example-clip" clipboard-value="example to be copied">
        </lux-copy-to-clipboard>
      </div>
    </Variant>
    <Variant title="Copy to clipboard (1)">
      <div style="display: flex; align-items: center; gap: 0.5rem">
        <div>example to be copied</div>
        <lux-copy-to-clipboard
          id="example-clip"
          clipboard-value="example to be copied"
          tooltip-text="Copy example"
          copied-tooltip-text="Copied example"
        >
        </lux-copy-to-clipboard>
      </div>
    </Variant>
  </Story>
</template>

<script setup>
import "../assets/styles/reset.css"
import "../assets/styles/stack.css"
import "../assets/styles/variables.css"
import LuxCopyToClipboard from "./LuxCopyToClipboard.vue"
</script>

<docs lang="md">
```
<div style="display: flex; align-items: center; gap: 0.5rem;">
      <div>example to be copied</div>
      <lux-copy-to-clipboard id="example-clip" clipboard-value="example to be copied"> </lux-copy-to-clipboard>
      </div>
<div style="display: flex; align-items: center; gap: 0.5rem;">
      <div>example to be copied</div>
      <lux-copy-to-clipboard id="example-clip" clipboard-value="example to be copied" tooltip-text="Copy example" copied-tooltip-text="Copied example"> </lux-copy-to-clipboard>
      </div>
```
</docs>
