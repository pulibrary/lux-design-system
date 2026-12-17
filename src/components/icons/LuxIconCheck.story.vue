<template>
  <Story title="Icons/LuxIconCheck" :layout="{ type: 'grid' }">
    <Variant title="you can pass in a smaller width and height as pr…">
      <lux-icon-base width="12" height="12" icon-name="check">
        <lux-icon-check></lux-icon-check>
      </lux-icon-base>
    </Variant>
    <Variant title="or you can use the default, which is 18">
      <lux-icon-base icon-name="check">
        <lux-icon-check></lux-icon-check>
      </lux-icon-base>
    </Variant>
    <Variant title="or make it a little bigger too, with colors :)">
      <lux-icon-base width="30" height="30" icon-name="check" icon-color="red">
        <lux-icon-check></lux-icon-check>
      </lux-icon-base>
    </Variant>
  </Story>
</template>

<script setup>
import "../../assets/styles/reset.css"
import "../../assets/styles/stack.css"
import "../../assets/styles/variables.css"
import LuxIconCheck from "./LuxIconCheck.vue"
import LuxIconBase from "./LuxIconBase.vue"
</script>

<docs lang="md">
```
<lux-icon-base width="12" height="12" icon-name="check">
        <lux-icon-check></lux-icon-check>
      </lux-icon-base>
<lux-icon-base icon-name="check">
         <lux-icon-check></lux-icon-check>
      </lux-icon-base>
<lux-icon-base width="30" height="30" icon-name="check" icon-color="red">
        <lux-icon-check></lux-icon-check>
      </lux-icon-base>
```
</docs>
