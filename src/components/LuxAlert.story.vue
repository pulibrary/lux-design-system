<template>
  <Story title="Lux Alert" :layout="{ type: 'grid' }">
    <Variant title="warning">
      <lux-alert status="warning" autoclear>How to disappear completely...</lux-alert>
    </Variant>
    <Variant title="error">
      <lux-alert status="error"></lux-alert>
    </Variant>
    <Variant title="success">
      <lux-alert status="success">Like a boss!</lux-alert>
    </Variant>
    <Variant title="info">
      <lux-alert status="info" dismissible>Here's some dismissible info for you.</lux-alert>
    </Variant>
  </Story>
</template>

<script setup>
import "../assets/styles/reset.css"
import "../assets/styles/stack.css"
import "../assets/styles/variables.css"
import LuxAlert from "./LuxAlert.vue"
</script>

<docs lang="md">
```
<lux-alert status="warning" autoclear>How to disappear completely...</lux-alert>
<lux-alert status="error"></lux-alert>
<lux-alert status="success">Like a boss!</lux-alert>
<lux-alert status="info" dismissible>Here's some dismissible info for you.</lux-alert>
```
</docs>
