<template>
  <Story title="LuxUniversityFooter" :layout="{ type: 'grid' }">
    <Variant title="dark">
      <lux-university-footer theme="dark"></lux-university-footer>
    </Variant>
  </Story>
</template>

<script setup>
import "../assets/styles/reset.css"
import "../assets/styles/stack.css"
import "../assets/styles/variables.css"
import LuxUniversityFooter from "./LuxUniversityFooter.vue"
</script>

<docs lang="md">
```
<lux-university-footer theme="dark"></lux-university-footer>
```
</docs>
