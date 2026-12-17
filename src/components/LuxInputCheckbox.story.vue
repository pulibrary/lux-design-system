<template>
  <Story title="LuxInputCheckbox" :layout="{ type: 'grid' }">
    <Variant title="Where is my mind?">
      <lux-input-checkbox
        groupLabel="Where is my mind?"
        :options="[
          { name: 'opt 1', value: 'In the clouds', id: 'checkbox-opt1', required: true },
          { name: 'opt 2', value: 'I don\'t know', id: 'checkbox-opt2', disabled: true },
        ]"
      ></lux-input-checkbox>
    </Variant>
  </Story>
</template>

<script setup>
import "../assets/styles/reset.css"
import "../assets/styles/stack.css"
import "../assets/styles/variables.css"
import LuxInputCheckbox from "./LuxInputCheckbox.vue"
</script>

<docs lang="md">
```
<lux-input-checkbox groupLabel="Where is my mind?" :options="[{name: 'opt 1', value: 'In the clouds', id: 'checkbox-opt1', required: true}, {name: 'opt 2', value: 'I don\'t know', id: 'checkbox-opt2', disabled: true}]"></lux-input-checkbox>
```
</docs>
