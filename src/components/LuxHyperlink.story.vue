<template>
  <Story title="LuxHyperlink" :layout="{ type: 'grid' }">
    <Variant title="Foo">
      <lux-hyperlink href="#">Foo</lux-hyperlink>
    </Variant>
    <Variant title="button solid">
      <lux-hyperlink href="#" variation="button solid">Bar</lux-hyperlink>
    </Variant>
    <Variant title="button solid (1)">
      <lux-hyperlink href="#" variation="button solid" size="large">Bar</lux-hyperlink>
    </Variant>
    <Variant title="button outline">
      <lux-hyperlink href="#" variation="button outline">Bar</lux-hyperlink>
    </Variant>
    <Variant title="true">
      <lux-hyperlink href="#" :newTab="true">I open in a new tab</lux-hyperlink>
    </Variant>
    <Variant title="true (1)">
      <lux-hyperlink href="#" :underline="true">
        I am underlined and have an arrow
        <lux-icon-base width="14" height="14">
          <lux-icon-arrow-right></lux-icon-arrow-right>
        </lux-icon-base>
      </lux-hyperlink>
    </Variant>
  </Story>
</template>

<script setup>
import "../assets/styles/reset.css"
import "../assets/styles/stack.css"
import "../assets/styles/variables.css"
import LuxHyperlink from "./LuxHyperlink.vue"
import LuxIconArrowRight from "./icons/LuxIconArrowRight.vue"
import LuxIconBase from "./icons/LuxIconBase.vue"
</script>

<docs lang="md">
```
<lux-hyperlink href="#">Foo</lux-hyperlink>
<lux-hyperlink href="#" variation="button solid">Bar</lux-hyperlink>
<lux-hyperlink href="#" variation="button solid" size="large">Bar</lux-hyperlink>
<lux-hyperlink href="#" variation="button outline">Bar</lux-hyperlink>
<lux-hyperlink href="#" :newTab="true">I open in a new tab</lux-hyperlink>
<lux-hyperlink href="#" :underline="true">
        I am underlined and have an arrow
        <lux-icon-base width="14" height="14">
          <lux-icon-arrow-right></lux-icon-arrow-right>
        </lux-icon-base>
      </lux-hyperlink>
```
</docs>
