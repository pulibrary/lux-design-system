<template>
  <Story title="LuxBadge" :layout="{ type: 'grid' }">
    <Variant title="A Green Badge">
      <lux-badge>A Green Badge</lux-badge>
    </Variant>
    <Variant title="yellow">
      <lux-badge color="yellow">A Yellow Badge</lux-badge>
    </Variant>
    <Variant title="blue">
      <lux-badge color="blue">A Blue Badge</lux-badge>
    </Variant>
    <Variant title="gray">
      <lux-badge color="gray">A Gray Badge</lux-badge>
    </Variant>
    <Variant title="red">
      <lux-badge color="red">A Red Badge</lux-badge>
    </Variant>
    <Variant title="purple">
      <lux-badge color="purple">A Purple Badge</lux-badge>
    </Variant>
  </Story>
</template>

<script setup>
import "../assets/styles/reset.css"
import "../assets/styles/stack.css"
import "../assets/styles/variables.css"
import LuxBadge from "./LuxBadge.vue"
</script>

<docs lang="md">
```
<lux-badge>A Green Badge</lux-badge>
<lux-badge color="yellow">A Yellow Badge</lux-badge>
<lux-badge color="blue">A Blue Badge</lux-badge>
<lux-badge color="gray">A Gray Badge</lux-badge>
<lux-badge color="red">A Red Badge</lux-badge>
<lux-badge color="purple">A Purple Badge</lux-badge>
```
</docs>
