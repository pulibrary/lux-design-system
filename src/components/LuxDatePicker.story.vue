<template>
  <Story title="LuxDatePicker" :layout="{ type: 'grid' }">
    <Variant title="dateRange">
      <lux-date-picker
        id="dateRange"
        name="daterange"
        label="Date Range"
        helper="Please enter both start and end dates."
        mode="range"
        :disabled-dates="[
          { start: null, end: new Date(2019, 5, 1) },
          { start: new Date(), end: null },
        ]"
        placeholder="01/10/2020"
      />
    </Variant>
    <Variant title="today">
      <lux-date-picker
        id="today"
        name="today"
        label="Today's Date"
        mode="single"
        :holidays="['2020-02-20', '2020-02-21']"
        :defaultDate="new Date()"
      />
    </Variant>
  </Story>
</template>

<script setup>
import "../assets/styles/reset.css"
import "../assets/styles/stack.css"
import "../assets/styles/variables.css"
import "v-calendar/style.css"
import LuxDatePicker from "./LuxDatePicker.vue"
</script>

<docs lang="md">
```
<lux-date-picker id="dateRange" name="daterange" label="Date Range" helper="Please enter both start and end dates." mode="range" :disabled-dates="[{ start: null, end: new Date(2019, 5, 1)}, { start: new Date(), end: null }]"  placeholder="01/10/2020" />
<lux-date-picker id="today" name="today" label="Today's Date" mode="single" :holidays="['2020-02-20','2020-02-21']" :defaultDate="new Date()" />
```
</docs>
