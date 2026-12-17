<template>
  <Story title="LuxGridItem" :layout="{ type: 'grid' }">
    <Variant title="Grid items can be used to layout a page usi…">
      <lux-grid-container>
        <lux-grid-item columns="lg-9 sm-6"
          >Grid items can be used to layout a page using a 12 column grid.</lux-grid-item
        >
        <!-- passing "auto" as a value in columns will size the grid item based on width and height of the item with space between each grid item -->
        <lux-grid-item columns="lg-3 sm-6 auto" :offset="true">
          <lux-dropdown-menu
            type="links"
            button-label="Select Options"
            :menu-items="[
              { name: 'Vegetable', component: 'Vegetable', disabled: true },
              { name: 'Fruit', component: 'Fruit' },
              { name: 'Apple', component: 'Apple', parent: 'Fruit' },
              { name: 'Lettuce', component: 'Lettuce', parent: 'Vegetable' },
              { name: 'Carrot', component: 'Carrot', parent: 'Vegetable' },
              { name: 'Pear', component: 'Pear', parent: 'Fruit' },
            ]"
          ></lux-dropdown-menu>
        </lux-grid-item>
      </lux-grid-container>
    </Variant>
    <Variant title="inline styling for demonstration purposes only">
      <lux-grid-container horizontal="center" style="height: 200px">
        <lux-grid-item
          columns="lg-3"
          vertical="start"
          style="border: 1px solid black; padding: 1rem"
          >Grid items can be used to layout a page using a 12 column grid.</lux-grid-item
        >
        <lux-grid-item
          columns="lg-3 auto"
          vertical="center"
          style="border: 1px solid black; padding: 1rem"
          :offset="true"
          >Grid items can be used to layout a page using a 12 column grid.</lux-grid-item
        >
        <lux-grid-item columns="lg-3" vertical="end" style="border: 1px solid black; padding: 1rem"
          >Grid items can be used to layout a page using a 12 column grid.</lux-grid-item
        >
      </lux-grid-container>
    </Variant>
    <Variant title="inline styling for demonstration purposes only (1)">
      <lux-grid-container horizontal="center" style="height: 200px">
        <lux-grid-item
          columns="lg-3"
          order="order-sm-3 order-lg-1"
          vertical="start"
          style="border: 1px solid black; padding: 1rem"
          >First - Grid items can be used to layout a page using a 12 column grid.</lux-grid-item
        >
        <lux-grid-item
          columns="lg-3 auto"
          order="order-sm-2 order-lg-2"
          vertical="center"
          style="border: 1px solid black; padding: 1rem"
          :offset="true"
          >Second - Grid items can be used to layout a page using a 12 column grid.</lux-grid-item
        >
        <lux-grid-item
          columns="lg-3"
          order="order-sm-1 order-lg-3"
          vertical="end"
          style="border: 1px solid black; padding: 1rem"
          >Third - Grid items can be used to layout a page using a 12 column grid.</lux-grid-item
        >
      </lux-grid-container>
    </Variant>
  </Story>
</template>

<script setup>
import "../assets/styles/reset.css"
import "../assets/styles/stack.css"
import "../assets/styles/variables.css"
import LuxGridItem from "./LuxGridItem.vue"
import LuxDropdownMenu from "./LuxDropdownMenu.vue"
import LuxGridContainer from "./LuxGridContainer.vue"
</script>

<docs lang="md">
```
<lux-grid-container>
        <lux-grid-item columns="lg-9 sm-6">Grid items can be used to layout a page using a 12 column grid.</lux-grid-item>
        <!-- passing "auto" as a value in columns will size the grid item based on width and height of the item with space between each grid item -->
        <lux-grid-item columns="lg-3 sm-6 auto" :offset="true">
          <lux-dropdown-menu type="links" button-label="Select Options" :menu-items="[
            {name: 'Vegetable', component: 'Vegetable', disabled: true},
            {name: 'Fruit', component: 'Fruit'},
            {name: 'Apple', component: 'Apple', parent: 'Fruit'},
            {name: 'Lettuce', component: 'Lettuce', parent: 'Vegetable'},
            {name: 'Carrot', component: 'Carrot', parent: 'Vegetable'},
            {name: 'Pear', component: 'Pear', parent: 'Fruit'},
          ]"></lux-dropdown-menu>
        </lux-grid-item>
      </lux-grid-container>
<lux-grid-container horizontal="center" style="height:200px;">
        <lux-grid-item columns="lg-3" vertical="start" style="border: 1px solid black; padding: 1rem;">Grid items can be used to layout a page using a 12 column grid.</lux-grid-item>
        <lux-grid-item columns="lg-3 auto" vertical="center" style="border: 1px solid black; padding: 1rem;" :offset="true">Grid items can be used to layout a page using a 12 column grid.</lux-grid-item>
        <lux-grid-item columns="lg-3" vertical="end" style="border: 1px solid black; padding: 1rem;">Grid items can be used to layout a page using a 12 column grid.</lux-grid-item>
      </lux-grid-container>
<lux-grid-container horizontal="center" style="height:200px;">
        <lux-grid-item columns="lg-3" order="order-sm-3 order-lg-1" vertical="start" style="border: 1px solid black; padding: 1rem;">First - Grid items can be used to layout a page using a 12 column grid.</lux-grid-item>
        <lux-grid-item columns="lg-3 auto" order="order-sm-2 order-lg-2" vertical="center" style="border: 1px solid black; padding: 1rem;" :offset="true">Second - Grid items can be used to layout a page using a 12 column grid.</lux-grid-item>
        <lux-grid-item columns="lg-3" order="order-sm-1 order-lg-3" vertical="end" style="border: 1px solid black; padding: 1rem;">Third - Grid items can be used to layout a page using a 12 column grid.</lux-grid-item>
      </lux-grid-container>
```
</docs>
