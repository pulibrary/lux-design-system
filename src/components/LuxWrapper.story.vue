<template>
  <Story title="LuxWrapper" :layout="{ type: 'grid' }">
    <Variant title="Wrapper can be used to wrap any components …">
      <lux-wrapper>Wrapper can be used to wrap any components together.</lux-wrapper>
    </Variant>
    <Variant title="Wrapper can be used to wrap any components … (1)">
      <lux-wrapper :max-width="1400"
        >Wrapper can be used to wrap any components together.</lux-wrapper
      >
    </Variant>
  </Story>
</template>

<script setup>
import "../assets/styles/reset.css"
import "../assets/styles/stack.css"
import "../assets/styles/variables.css"
import LuxWrapper from "./LuxWrapper.vue"
</script>

<docs lang="md">
```
<lux-wrapper>Wrapper can be used to wrap any components together.</lux-wrapper>
<lux-wrapper :max-width="1400">Wrapper can be used to wrap any components together.</lux-wrapper>
```
</docs>
