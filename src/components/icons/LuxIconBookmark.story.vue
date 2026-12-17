<template>
  <Story title="Icons/LuxIconBookmark" :layout="{ type: 'grid' }">
    <Variant title="you can pass in a smaller width and height as pr…">
      <lux-icon-base width="12" height="12" icon-name="bookmark">
        <lux-icon-bookmark></lux-icon-bookmark>
      </lux-icon-base>
    </Variant>
    <Variant title="or you can use the default, which is 18">
      <lux-icon-base icon-name="bookmark">
        <lux-icon-bookmark></lux-icon-bookmark>
      </lux-icon-base>
    </Variant>
    <Variant title="you can make the stroke color different from the…">
      <lux-icon-base width="30" height="30" icon-name="bookmark" icon-color="#F5A9B8">
        <lux-icon-bookmark line-color="#5BCEFA"></lux-icon-bookmark>
      </lux-icon-base>
    </Variant>
    <Variant title="or put it in a circle!">
      <lux-icon-base
        width="30"
        height="30"
        icon-name="bookmark"
        icon-color="#FCF434"
        circle-color="#9C59D1"
      >
        <lux-icon-bookmark line-color="black"></lux-icon-bookmark>
      </lux-icon-base>
    </Variant>
  </Story>
</template>

<script setup>
import "../../assets/styles/reset.css"
import "../../assets/styles/stack.css"
import "../../assets/styles/variables.css"
import LuxIconBookmark from "./LuxIconBookmark.vue"
import LuxIconBase from "./LuxIconBase.vue"
</script>

<docs lang="md">
```
<lux-icon-base width="12" height="12" icon-name="bookmark" >
      <lux-icon-bookmark></lux-icon-bookmark>
    </lux-icon-base>
<lux-icon-base icon-name="bookmark">
      <lux-icon-bookmark></lux-icon-bookmark>
    </lux-icon-base>
<lux-icon-base width="30" height="30" icon-name="bookmark" icon-color="#F5A9B8">
      <lux-icon-bookmark line-color="#5BCEFA"></lux-icon-bookmark>
    </lux-icon-base>
<lux-icon-base width="30" height="30" icon-name="bookmark" icon-color="#FCF434" circle-color="#9C59D1">
      <lux-icon-bookmark line-color="black"></lux-icon-bookmark>
    </lux-icon-base>
```
</docs>
