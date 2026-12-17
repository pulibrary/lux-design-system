<template>
  <Story title="Logos/LuxLogoLibrary" :layout="{ type: 'grid' }">
    <Variant title="Example 1">
      <lux-logo-library></lux-logo-library>
    </Variant>
    <Variant title="#000000">
      <lux-logo-library color="#000000"></lux-logo-library>
    </Variant>
  </Story>
</template>

<script setup>
import "../../assets/styles/reset.css"
import "../../assets/styles/stack.css"
import "../../assets/styles/variables.css"
import LuxLogoLibrary from "./LuxLogoLibrary.vue"
</script>

<docs lang="md">
```
<lux-logo-library></lux-logo-library>
<lux-logo-library color="#000000"></lux-logo-library>
```
</docs>
