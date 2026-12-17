<template>
  <Story title="LuxTextStyle" :layout="{ type: 'grid' }">
    <Variant title="default">
      <lux-text-style variation="default"
        >Design isn’t just about the look and feel. Design is how it works.</lux-text-style
      >
    </Variant>
    <Variant title="disabled">
      <lux-text-style variation="disabled"
        >Design isn’t just about the look and feel.</lux-text-style
      >
    </Variant>
    <Variant title="strong">
      <lux-text-style variation="strong">Design isn’t just about look and feel.</lux-text-style>
    </Variant>
    <Variant title="emphasis">
      <lux-text-style variation="emphasis">Design is how it works.</lux-text-style>
    </Variant>
    <Variant title="strong (1)">
      <lux-text-style variation="strong" color="red">Design is how it works.</lux-text-style>
    </Variant>
  </Story>
</template>

<script setup>
import "../assets/styles/reset.css"
import "../assets/styles/stack.css"
import "../assets/styles/variables.css"
import LuxTextStyle from "./LuxTextStyle.vue"
</script>

<docs lang="md">
```
<lux-text-style variation="default">Design isn’t just about the look and feel. Design is how it works.</lux-text-style>
<lux-text-style variation="disabled">Design isn’t just about the look and feel.</lux-text-style>
<lux-text-style variation="strong">Design isn’t just about look and feel.</lux-text-style>
<lux-text-style variation="emphasis">Design is how it works.</lux-text-style>
<lux-text-style variation="strong" color="red">Design is how it works.</lux-text-style>
```
</docs>
