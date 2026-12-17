<template>
  <Story title="LuxInputSelect" :layout="{ type: 'grid' }">
    <Variant title="Select...">
      <lux-input-select
        label="Select..."
        id="myChoice"
        name="myChoice"
        value="bar"
        :options="[
          { label: 'opt 1', value: 'foo' },
          { label: 'opt 2', value: 'bar' },
        ]"
      ></lux-input-select>
    </Variant>
  </Story>
</template>

<script setup>
import "../assets/styles/reset.css"
import "../assets/styles/stack.css"
import "../assets/styles/variables.css"
import LuxInputSelect from "./LuxInputSelect.vue"
</script>

<docs lang="md">
```
<lux-input-select label="Select..." id="myChoice" name="myChoice" value="bar" :options="[{label: 'opt 1', value: 'foo'}, {label: 'opt 2', value: 'bar'}]"></lux-input-select>
```
</docs>
