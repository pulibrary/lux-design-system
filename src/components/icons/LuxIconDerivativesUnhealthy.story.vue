<template>
  <Story title="Icons/LuxIconDerivativesUnhealthy" :layout="{ type: 'grid' }">
    <Variant title="you can pass in a smaller width and height as pr…">
      <lux-icon-base width="12" height="12" icon-name="Unhealthy Derivatives">
        <lux-icon-derivatives-unhealthy></lux-icon-derivatives-unhealthy>
      </lux-icon-base>
    </Variant>
    <Variant title="or you can use the default, which is 18">
      <lux-icon-base icon-name="Unhealthy Derivatives">
        <lux-icon-derivatives-unhealthy></lux-icon-derivatives-unhealthy>
      </lux-icon-base>
    </Variant>
    <Variant title="or make it a little bigger too, with colors :)">
      <lux-icon-base width="30" height="30" icon-name="Unhealthy Derivatives" icon-color="red">
        <lux-icon-derivatives-unhealthy></lux-icon-derivatives-unhealthy>
      </lux-icon-base>
    </Variant>
  </Story>
</template>

<script setup>
import "../../assets/styles/reset.css"
import "../../assets/styles/stack.css"
import "../../assets/styles/variables.css"
import LuxIconDerivativesUnhealthy from "./LuxIconDerivativesUnhealthy.vue"
import LuxIconBase from "./LuxIconBase.vue"
</script>

<docs lang="md">
```
<lux-icon-base width="12" height="12" icon-name="Unhealthy Derivatives">
        <lux-icon-derivatives-unhealthy></lux-icon-derivatives-unhealthy>
      </lux-icon-base>
<lux-icon-base icon-name="Unhealthy Derivatives">
        <lux-icon-derivatives-unhealthy></lux-icon-derivatives-unhealthy>
      </lux-icon-base>
<lux-icon-base width="30" height="30" icon-name="Unhealthy Derivatives" icon-color="red">
        <lux-icon-derivatives-unhealthy></lux-icon-derivatives-unhealthy>
      </lux-icon-base>
```
</docs>
