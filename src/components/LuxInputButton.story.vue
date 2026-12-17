<template>
  <Story title="LuxInputButton" :layout="{ type: 'grid' }">
    <Variant title="use :focused sparingly and only when necessary t…">
      <lux-input-button type="button" variation="icon-prepend" size="small" icon="search" hideLabel
        >Search</lux-input-button
      >
    </Variant>
    <Variant title="solid">
      <lux-input-button variation="solid" size="small">Apply Changes</lux-input-button>
    </Variant>
    <Variant title="button">
      <lux-input-button type="button" variation="solid">Apply Changes</lux-input-button>
    </Variant>
    <Variant title="button (1)">
      <lux-input-button type="button" variation="solid" size="large" disabled
        >Apply Changes</lux-input-button
      >
    </Variant>
    <Variant title="submit">
      <lux-input-button type="submit" variation="solid" block>Submit</lux-input-button>
    </Variant>
    <Variant title="button (2)">
      <lux-input-button type="button" variation="outline">Manage Files</lux-input-button>
    </Variant>
    <Variant title="button (3)">
      <lux-input-button type="button" variation="text">Manage Files</lux-input-button>
    </Variant>
  </Story>
</template>

<script setup>
import "../assets/styles/reset.css"
import "../assets/styles/stack.css"
import "../assets/styles/variables.css"
import LuxInputButton from "./LuxInputButton.vue"
</script>

<docs lang="md">
```
<lux-input-button type="button" variation="icon-prepend" size="small" icon="search" hideLabel>Search</lux-input-button>
<lux-input-button variation="solid" size="small">Apply Changes</lux-input-button>
<lux-input-button type="button" variation="solid">Apply Changes</lux-input-button>
<lux-input-button type="button" variation="solid" size="large" disabled>Apply Changes</lux-input-button>
<lux-input-button type="submit" variation="solid" block>Submit</lux-input-button>
<lux-input-button type="button" variation="outline">Manage Files</lux-input-button>
<lux-input-button type="button" variation="text">Manage Files</lux-input-button>
```
</docs>
