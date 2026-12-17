<template>
  <Story title="LuxAutocompleteInput" :layout="{ type: 'grid' }">
    <Variant title="Fruit">
      <lux-autocomplete-input
        label="Fruit"
        default-value="Banana"
        :items="[
          'Apple',
          'Banana',
          'Orange',
          'Mango',
          'Pear',
          'Peach',
          'Grape',
          'Tangerine',
          'Pineapple',
        ]"
      />
    </Variant>
    <Variant title="Fruit with IDs">
      <lux-autocomplete-input
        label="Fruit with IDs"
        default-value="Banana"
        :items="[
          { id: 1, label: 'Apple' },
          { id: 2, label: 'Banana' },
          { id: 3, label: 'Mango' },
          { id: 4, label: 'Pineapple' },
        ]"
      />
    </Variant>
  </Story>
</template>

<script setup>
import "../assets/styles/reset.css"
import "../assets/styles/stack.css"
import "../assets/styles/variables.css"
import LuxAutocompleteInput from "./LuxAutocompleteInput.vue"
</script>

<docs lang="md">
```
<lux-autocomplete-input label="Fruit" default-value="Banana" :items="[ 'Apple', 'Banana', 'Orange', 'Mango', 'Pear', 'Peach', 'Grape', 'Tangerine', 'Pineapple']" />
<lux-autocomplete-input label="Fruit with IDs" default-value="Banana" :items="[ {id: 1, label: 'Apple'}, {id: 2, label: 'Banana'}, {id: 3, label: 'Mango'}, {id: 4, label: 'Pineapple'}]" />
```
</docs>
