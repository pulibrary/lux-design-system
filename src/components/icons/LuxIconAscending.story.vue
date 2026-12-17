<template>
  <Story title="Icons/LuxIconAscending" :layout="{ type: 'grid' }">
    <Variant title="you can pass in a smaller width and height as pr…">
      <lux-icon-base width="16" height="16" icon-name="Add Item">
        <lux-icon-ascending></lux-icon-ascending>
      </lux-icon-base>
    </Variant>
    <Variant title="or you can use the default, which is 18">
      <lux-icon-base icon-name="Add Item">
        <lux-icon-ascending></lux-icon-ascending>
      </lux-icon-base>
    </Variant>
    <Variant title="or make it a little bigger too, with colors :)">
      <lux-icon-base width="30" height="30" icon-name="Add Item" icon-color="red">
        <lux-icon-ascending></lux-icon-ascending>
      </lux-icon-base>
    </Variant>
  </Story>
</template>

<script setup>
import "../../assets/styles/reset.css"
import "../../assets/styles/stack.css"
import "../../assets/styles/variables.css"
import LuxIconAscending from "./LuxIconAscending.vue"
import LuxIconBase from "./LuxIconBase.vue"
</script>

<docs lang="md">
```
<lux-icon-base width="16" height="16" icon-name="Add Item">
        <lux-icon-ascending></lux-icon-ascending>
      </lux-icon-base>
<lux-icon-base icon-name="Add Item">
        <lux-icon-ascending></lux-icon-ascending>
      </lux-icon-base>
<lux-icon-base width="30" height="30" icon-name="Add Item" icon-color="red">
        <lux-icon-ascending></lux-icon-ascending>
      </lux-icon-base>
```
</docs>
