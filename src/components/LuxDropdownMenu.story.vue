<template>
  <Story title="LuxDropdownMenu" :layout="{ type: 'grid' }">
    <Variant title="links">
      <lux-dropdown-menu
        type="links"
        button-label="Select Options"
        :menu-items="[
          { name: 'Vegetable' },
          { name: 'Fruit', children: [{ name: 'Apple' }, { name: 'Pear' }] },
        ]"
      >
      </lux-dropdown-menu>
    </Variant>
  </Story>
</template>

<script setup>
import "../assets/styles/reset.css"
import "../assets/styles/stack.css"
import "../assets/styles/variables.css"
import LuxDropdownMenu from "./LuxDropdownMenu.vue"
</script>

<docs lang="md">
```
<lux-dropdown-menu type="links" button-label="Select Options" :menu-items="[
      {name: 'Vegetable'},
      {name: 'Fruit', children: [
        {name: 'Apple'},
        {name: 'Pear'},
      ]},
    ]">
    </lux-dropdown-menu>
```
</docs>
