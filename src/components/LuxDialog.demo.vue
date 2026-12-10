<script setup>
import { ref, useTemplateRef } from "vue"

const myDialogRef = useTemplateRef("dialog")
const position = ref("centered")
function updatePosition(newValue) {
  position.value = newValue
}
</script>

<template>
  <div>
    <lux-input-button @buttonClicked="myDialogRef.open()">Open</lux-input-button>
    <lux-input-button @buttonClicked="myDialogRef.close()">Close</lux-input-button>
    <lux-dialog ref="dialog" :position="position"> Welcome to my dialog! </lux-dialog>
    <lux-input-radio
      @change="updatePosition($event)"
      id="position"
      vertical
      groupLabel="Modal position"
      :options="[
        {
          name: 'position',
          value: 'centered',
          id: 'position-centered',
          checked: true,
        },
        {
          name: 'position',
          value: 'inline',
          id: 'position-inline',
        },
      ]"
    />
  </div>
</template>
