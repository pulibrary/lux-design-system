<template>
  <Story title="LuxMediaImage" :layout="{ type: 'grid' }">
    <Variant title="https://picsum.photos/400/300/?random">
      <lux-media-image
        src="https://picsum.photos/400/300/?random"
        height="medium"
      ></lux-media-image>
    </Variant>
  </Story>
</template>

<script setup>
import "../assets/styles/reset.css"
import "../assets/styles/stack.css"
import "../assets/styles/variables.css"
import LuxMediaImage from "./LuxMediaImage.vue"
</script>

<docs lang="md">
```
<lux-media-image src="https://picsum.photos/400/300/?random" height="medium"></lux-media-image>
```
</docs>
