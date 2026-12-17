<template>
  <Story title="Icons/LuxIconCreativeCommons" :layout="{ type: 'grid' }">
    <Variant title="creative-commons">
      <lux-icon-base width="30" height="30" icon-name="creative-commons">
        <lux-icon-creative-commons></lux-icon-creative-commons>
      </lux-icon-base>
    </Variant>
  </Story>
</template>

<script setup>
import "../../assets/styles/reset.css"
import "../../assets/styles/stack.css"
import "../../assets/styles/variables.css"
import LuxIconCreativeCommons from "./LuxIconCreativeCommons.vue"
import LuxIconBase from "./LuxIconBase.vue"
</script>

<docs lang="md">
```
<lux-icon-base width="30" height="30" icon-name="creative-commons" >
      <lux-icon-creative-commons></lux-icon-creative-commons>
    </lux-icon-base>
```
</docs>
