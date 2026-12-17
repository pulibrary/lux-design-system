<template>
  <Story title="LuxTabWrapper" :layout="{ type: 'grid' }">
    <Variant title="Aspen is a cute dog! Aspen is a majestic tr…">
      <lux-tab-wrapper>
        <lux-tab title="Dog">Aspen is a cute dog!</lux-tab>
        <lux-tab title="Tree">Aspen is a majestic tree!</lux-tab>
      </lux-tab-wrapper>
    </Variant>
  </Story>
</template>

<script setup>
import "../assets/styles/reset.css"
import "../assets/styles/stack.css"
import "../assets/styles/variables.css"
import LuxTabWrapper from "./LuxTabWrapper.vue"
import LuxTab from "./LuxTab.vue"
</script>

<docs lang="md">
```
<lux-tab-wrapper>
      <lux-tab title="Dog">Aspen is a cute dog!</lux-tab>
      <lux-tab title="Tree">Aspen is a majestic tree!</lux-tab>
    </lux-tab-wrapper>
```
</docs>
