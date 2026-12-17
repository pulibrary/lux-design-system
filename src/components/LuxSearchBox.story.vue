<template>
  <Story title="LuxSearchBox" :layout="{ type: 'grid' }">
    <Variant title="Example 1">
      <div>
        <lux-search-box corners="square">
          <lux-input-text
            id="foo"
            name="value"
            label="Search"
            :hide-label="true"
            placeholder="Find all the things"
            size="large"
          ></lux-input-text>
          <lux-input-button
            type="button"
            variation="icon"
            size="medium"
            icon="search"
          ></lux-input-button>
        </lux-search-box>
      </div>
    </Variant>
    <Variant title="Example 2">
      <div>
        <!-- rounded is the default -->
        <lux-search-box corners="rounded"> </lux-search-box>
      </div>
    </Variant>
  </Story>
</template>

<script setup>
import "../assets/styles/reset.css"
import "../assets/styles/stack.css"
import "../assets/styles/variables.css"
import LuxSearchBox from "./LuxSearchBox.vue"
import LuxInputButton from "./LuxInputButton.vue"
import LuxInputText from "./LuxInputText.vue"
</script>

<docs lang="md">
```
<div>
    <lux-search-box corners="square">
        <lux-input-text id="foo" name="value" label="Search" :hide-label="true" placeholder="Find all the things" size="large"></lux-input-text>
        <lux-input-button type="button" variation="icon" size="medium" icon="search"></lux-input-button>
    </lux-search-box>
    </div>
<div>
      <!-- rounded is the default -->
      <lux-search-box corners="rounded">
      </lux-search-box>
    </div>
```
</docs>
