<template>
  <Story title="LuxInputMultiselect" :layout="{ type: 'grid' }">
    <Variant title="Please choose a fruit">
      <lux-input-multiselect
        :items="[
          { id: 1, label: 'Apple' },
          { id: 2, label: 'Banana' },
          { id: 3, label: 'Banana split' },
          { id: 4, label: 'Mango' },
        ]"
        placeholder="Please choose a fruit"
        label="Your first fruit"
        selected-items-label="Selected fruits"
        none-selected-label="No fruits selected"
      />
    </Variant>
    <Variant title="Please choose your query">
      <lux-input-multiselect
        placeholder="Please choose your query"
        label="Your query"
        selected-items-label="Selected Queries"
        :asyncLoadItemsFunction="
          query => {
            if (query === '') return []
            else return [{ id: 'abc', label: query }]
          }
        "
        none-selected-label="No query selected"
      />
    </Variant>
    <Variant title="Your second fruit">
      <lux-input-multiselect
        :items="[
          { id: 1, label: 'Apple' },
          { id: 2, label: 'Banana' },
          { id: 3, label: 'Banana split' },
          { id: 4, label: 'Mango' },
        ]"
        label="Your second fruit"
        :hide-label="true"
      >
        <template #item="{ itemProps }">
          <lux-text-style style="display: flex">
            <lux-badge>{{ itemProps.id }}</lux-badge>
            <span style="background-color: red; color: white" v-if="itemProps.id === 1"
              >Apples are delicious! Good choice!</span
            >
            <span v-else>{{ itemProps.label }}</span>
          </lux-text-style>
        </template>
      </lux-input-multiselect>
    </Variant>
  </Story>
</template>

<script setup>
import "../assets/styles/reset.css"
import "../assets/styles/stack.css"
import "../assets/styles/variables.css"
import LuxInputMultiselect from "./LuxInputMultiselect.vue"
import LuxBadge from "./LuxBadge.vue"
import LuxTextStyle from "./LuxTextStyle.vue"
</script>

<docs lang="md">
```
<lux-input-multiselect :items="[
          { id: 1, label: 'Apple' },
          { id: 2, label: 'Banana' },
          { id: 3, label: 'Banana split' },
          { id: 4, label: 'Mango' },
        ]"
        placeholder="Please choose a fruit"
        label="Your first fruit"
        selected-items-label="Selected fruits"
        none-selected-label="No fruits selected" />
<lux-input-multiselect
        placeholder="Please choose your query"
        label="Your query"
        selected-items-label="Selected Queries"
        :asyncLoadItemsFunction="query => {if (query === '') return []; else return [{id: 'abc', label: query}]}"
        none-selected-label="No query selected" />
<lux-input-multiselect :items="[
          { id: 1, label: 'Apple' },
          { id: 2, label: 'Banana' },
          { id: 3, label: 'Banana split' },
          { id: 4, label: 'Mango' },
        ]"
        label="Your second fruit"
        :hide-label="true">
      <template #item="{itemProps}">
        <lux-text-style style="display: flex">
          <lux-badge>{{itemProps.id}}</lux-badge>
          <span style="background-color:red;color:white;" v-if="itemProps.id === 1">Apples are delicious!  Good choice!</span>
          <span v-else>{{itemProps.label}}</span>
        </lux-text-style>
      </template>
    </lux-input-multiselect>
```
</docs>
