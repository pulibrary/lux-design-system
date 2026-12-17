<template>
  <Story title="LuxGridContainer" :layout="{ type: 'grid' }">
    <Variant title="Grid container can be used to contain grid …">
      <lux-grid-container
        >Grid container can be used to contain grid items together.</lux-grid-container
      >
    </Variant>
  </Story>
</template>

<script setup>
import "../assets/styles/reset.css"
import "../assets/styles/stack.css"
import "../assets/styles/variables.css"
import LuxGridContainer from "./LuxGridContainer.vue"
</script>

<docs lang="md">
```
<lux-grid-container>Grid container can be used to contain grid items together.</lux-grid-container>
```
</docs>
