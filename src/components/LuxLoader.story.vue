<template>
  <Story title="LuxLoader" :layout="{ type: 'grid' }">
    <Variant title="medium">
      <lux-loader size="medium"></lux-loader>
    </Variant>
  </Story>
</template>

<script setup>
import "../assets/styles/reset.css"
import "../assets/styles/stack.css"
import "../assets/styles/variables.css"
import LuxLoader from "./LuxLoader.vue"
</script>

<docs lang="md">
```
<lux-loader size="medium"></lux-loader>
```
</docs>
