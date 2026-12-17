<template>
  <Story title="LuxInputRadio" :layout="{ type: 'grid' }">
    <Variant title="foo">
      <lux-input-radio
        id="foo"
        vertical
        groupLabel="Where is my mind?"
        :options="[
          { name: 'radio-group-name', value: 'In the clouds', id: 'radio-opt1', required: true },
          { name: 'radio-group-name', value: 'I don\'t know', id: 'radio-opt2', disabled: true },
        ]"
      >
      </lux-input-radio>
    </Variant>
  </Story>
</template>

<script setup>
import "../assets/styles/reset.css"
import "../assets/styles/stack.css"
import "../assets/styles/variables.css"
import LuxInputRadio from "./LuxInputRadio.vue"
</script>

<docs lang="md">
```
<lux-input-radio
      id="foo"
      vertical groupLabel="Where is my mind?"
      :options="[
        {name: 'radio-group-name', value: 'In the clouds', id: 'radio-opt1', required: true},
        {name: 'radio-group-name', value: 'I don\'t know', id: 'radio-opt2', disabled: true}
      ]">
    </lux-input-radio>
```
</docs>
