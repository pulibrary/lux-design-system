<template>
  <Story title="Icons/LuxIconBase" :layout="{ type: 'grid' }">
    <Variant title="file">
      <lux-icon-base width="30" height="30" icon-name="file">
        <lux-icon-file></lux-icon-file>
      </lux-icon-base>
    </Variant>
    <Variant title="You can also surround the icon in a circle of th…">
      <lux-icon-base
        width="40"
        height="40"
        icon-name="person"
        icon-color="white"
        circle-color="var(--color-rich-black)"
      >
        <lux-icon-person></lux-icon-person>
      </lux-icon-base>
    </Variant>
  </Story>
</template>

<script setup>
import "../../assets/styles/reset.css"
import "../../assets/styles/stack.css"
import "../../assets/styles/variables.css"
import LuxIconBase from "./LuxIconBase.vue"
import LuxIconFile from "./LuxIconFile.vue"
import LuxIconPerson from "./LuxIconPerson.vue"
</script>

<docs lang="md">
```
<lux-icon-base width="30" height="30" icon-name="file">
      <lux-icon-file></lux-icon-file>
    </lux-icon-base>
<lux-icon-base width="40" height="40" icon-name="person" icon-color="white" circle-color="var(--color-rich-black)">
      <lux-icon-person></lux-icon-person>
    </lux-icon-base>
```
</docs>
