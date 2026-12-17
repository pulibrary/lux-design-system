<template>
  <Story title="LuxLibraryLogo" :layout="{ type: 'grid' }">
    <Variant title="light">
      <lux-library-logo theme="light"></lux-library-logo>
    </Variant>
  </Story>
</template>

<script setup>
import "../assets/styles/reset.css"
import "../assets/styles/stack.css"
import "../assets/styles/variables.css"
import LuxLibraryLogo from "./LuxLibraryLogo.vue"
</script>

<docs lang="md">
```
<lux-library-logo theme="light"></lux-library-logo>
```
</docs>
