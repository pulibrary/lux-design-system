<template>
  <Story title="LuxBanner" :layout="{ type: 'grid' }">
    <Variant title="Fall Semester Announcements We’re currently…">
      <lux-banner dismissible>
        <h2>Fall Semester Announcements</h2>
        <p>
          We’re currently in beta for students and will be introducing faculty, advisor and staff
          functionality in the coming months.
        </p>
      </lux-banner>
    </Variant>
  </Story>
</template>

<script setup>
import "../assets/styles/reset.css"
import "../assets/styles/stack.css"
import "../assets/styles/variables.css"
import LuxBanner from "./LuxBanner.vue"
</script>

<docs lang="md">
```
<lux-banner dismissible>
      <h2>Fall Semester Announcements</h2>
      <p>We’re currently in beta for students and will be introducing faculty, advisor and staff functionality in the coming months.</p>
    </lux-banner>
```
</docs>
