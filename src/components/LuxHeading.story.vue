<template>
  <Story title="LuxHeading" :layout="{ type: 'grid' }">
    <Variant title="h1">
      <lux-heading level="h1" hidden>The quick brown fox</lux-heading>
    </Variant>
    <Variant title="h2">
      <lux-heading level="h2" size="h1">The quick brown fox</lux-heading>
    </Variant>
    <Variant title="h3">
      <lux-heading level="h3" size="h3">The quick brown fox</lux-heading>
    </Variant>
    <Variant title="h4">
      <lux-heading level="h4" size="h5">The quick brown fox</lux-heading>
    </Variant>
    <Variant title="do">
      <div class="do">
        <div class="do-dont-example">
          <lux-heading level="h1">This is an h1</lux-heading>
          <lux-heading level="h2" size="h2">This is an h2</lux-heading>
        </div>
        <p>
          Nest headings appropriately by level. You can pick the desired font size with the size
          prop.
        </p>
      </div>
    </Variant>
    <Variant title="dont">
      <div class="dont">
        <div class="do-dont-example">
          <lux-heading level="h2" size="h2">This is an h2</lux-heading>
          <lux-heading level="h1">This is an h1</lux-heading>
        </div>
        <p>
          If you nest headings out of order or skip levels, the lack of organization of content on
          the page will confuse users.
        </p>
      </div>
    </Variant>
  </Story>
</template>

<script setup>
import "../assets/styles/reset.css"
import "../assets/styles/stack.css"
import "../assets/styles/variables.css"
import LuxHeading from "./LuxHeading.vue"
</script>

<docs lang="md">
```
<lux-heading level="h1" hidden>The quick brown fox</lux-heading>
<lux-heading level="h2" size="h1">The quick brown fox</lux-heading>
<lux-heading level="h3" size="h3">The quick brown fox</lux-heading>
<lux-heading level="h4" size="h5">The quick brown fox</lux-heading>
<div class="do">
      <div class="do-dont-example">
        <lux-heading level="h1">This is an h1</lux-heading>
        <lux-heading level="h2" size="h2">This is an h2</lux-heading>
      </div>
      <p>Nest headings appropriately by level. You can pick the desired font size with the size prop.</p>
    </div>
<div class="dont">
      <div class="do-dont-example">
        <lux-heading level="h2" size="h2">This is an h2</lux-heading>
        <lux-heading level="h1">This is an h1</lux-heading>
      </div>
      <p>If you nest headings out of order or skip levels, the lack of organization of content on the page will confuse users.</p>
    </div>
```
</docs>
