<template>
  <Story title="Lux Alert">
    <div>
      <lux-alert status="warning" autoclear>How to disappear completely...</lux-alert>
      <lux-alert status="error"></lux-alert>
      <lux-alert status="success">Like a boss!</lux-alert>
      <lux-alert status="info" dismissible>Here's some dismissible info for you.</lux-alert>
    </div>
  </Story>
</template>
<script setup>
import LuxAlert from "./LuxAlert.vue"
</script>

<docs lang="md">
# My documentation
</docs>
