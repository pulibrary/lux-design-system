<template>
  <Story title="LuxInputText" :layout="{ type: 'grid' }">
    <Variant title="foo">
      <lux-input-text
        id="foo"
        name="value"
        label="Input"
        :hide-label="true"
        placeholder="Write your text"
        helper="This is helper text to help the user fill out this field"
        size="large"
        required
      ></lux-input-text>
    </Variant>
    <Variant title="foo (1)">
      <lux-input-text
        id="foo"
        name="value"
        label="Input"
        :hide-label="true"
        placeholder="Write your text"
        helper="This is helper text to help the user fill out this field"
      ></lux-input-text>
    </Variant>
    <Variant title="foo (2)">
      <lux-input-text
        id="foo"
        name="value"
        label="Input"
        :hide-label="true"
        placeholder="Write your text"
        helper="This is helper text to help the user fill out this field"
        size="small"
      ></lux-input-text>
    </Variant>
    <Variant title="bar">
      <lux-input-text
        id="bar"
        name="value"
        label=":hover"
        hover
        placeholder="Write your text"
      ></lux-input-text>
    </Variant>
    <Variant title="use :focused sparingly and only when necessary t…">
      <lux-input-text
        id="foe"
        name="value"
        label="[disabled]"
        disabled
        placeholder="Disabled input"
      ></lux-input-text>
    </Variant>
    <Variant title="foe">
      <lux-input-text id="foe" name="value" label="Textarea" type="textarea"></lux-input-text>
    </Variant>
    <Variant title="with icons">
      <lux-input-text
        id="foo"
        name="value"
        label="Icon"
        placeholder="Write your text"
        icon="alert"
      ></lux-input-text>
    </Variant>
    <Variant title="foo (3)">
      <lux-input-text
        id="foo"
        name="value"
        label="Icon"
        placeholder="Write your text"
        icon="calendar"
      ></lux-input-text>
    </Variant>
  </Story>
</template>

<script setup>
import "../assets/styles/reset.css"
import "../assets/styles/stack.css"
import "../assets/styles/variables.css"
import LuxInputText from "./LuxInputText.vue"
</script>

<docs lang="md">
```
<lux-input-text id="foo" name="value" label="Input" :hide-label="true" placeholder="Write your text" helper="This is helper text to help the user fill out this field" size="large" required></lux-input-text>
<lux-input-text id="foo" name="value" label="Input" :hide-label="true" placeholder="Write your text" helper="This is helper text to help the user fill out this field"></lux-input-text>
<lux-input-text id="foo" name="value" label="Input" :hide-label="true" placeholder="Write your text" helper="This is helper text to help the user fill out this field" size="small"></lux-input-text>
<lux-input-text id="bar" name="value" label=":hover" hover placeholder="Write your text"></lux-input-text>
<lux-input-text id="foe" name="value" label="[disabled]" disabled placeholder="Disabled input"></lux-input-text>
<lux-input-text id="foe" name="value" label="Textarea" type="textarea"></lux-input-text>
<lux-input-text id="foo" name="value" label="Icon" placeholder="Write your text" icon="alert"></lux-input-text>
<lux-input-text id="foo" name="value" label="Icon" placeholder="Write your text" icon="calendar"></lux-input-text>
```
</docs>
