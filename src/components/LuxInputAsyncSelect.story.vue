<template>
  <Story title="LuxInputAsyncSelect" :layout="{ type: 'grid' }">
    <Variant title="Please choose your query">
      <lux-input-async-select
        placeholder="Please choose your query"
        label="Your query"
        :asyncLoadItemsFunction="query => [{ id: 'abc', label: query }]"
        none-selected-label="No query selected"
      />
    </Variant>
  </Story>
</template>

<script setup>
import "../assets/styles/reset.css"
import "../assets/styles/stack.css"
import "../assets/styles/variables.css"
import LuxInputAsyncSelect from "./LuxInputAsyncSelect.vue"
</script>

<docs lang="md">
```
<lux-input-async-select
          placeholder="Please choose your query"
          label="Your query"
          :asyncLoadItemsFunction="query => [{id: 'abc', label: query}]"
          none-selected-label="No query selected" />
```
</docs>
