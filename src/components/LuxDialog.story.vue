<template>
  <Story title="LuxDialog" :layout="{ type: 'grid' }">
    <Variant title="Open Close Welcome to my dialog!">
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
            { name: 'position', value: 'centered', id: 'position-centered', checked: true },
            { name: 'position', value: 'inline', id: 'position-inline' },
          ]"
        >
        </lux-input-radio>
      </div>
    </Variant>
  </Story>
</template>

<script setup>
import "../assets/styles/reset.css"
import "../assets/styles/stack.css"
import "../assets/styles/variables.css"
import LuxDialog from "./LuxDialog.vue"
import LuxInputButton from "./LuxInputButton.vue"
import LuxInputRadio from "./LuxInputRadio.vue"
import { ref, useTemplateRef } from "vue"
const myDialogRef = useTemplateRef("dialog")
const position = ref("centered")
function updatePosition(newValue) {
  position.value = newValue
}
</script>

<docs lang="md">
```
<template>
      <div>
        <lux-input-button @buttonClicked="myDialogRef.open()">Open</lux-input-button>
        <lux-input-button @buttonClicked="myDialogRef.close()">Close</lux-input-button>

        <lux-dialog ref="dialog" :position="position">
          Welcome to my dialog!
        </lux-dialog>

                <lux-input-radio @change="updatePosition($event)"
            id="position"
            vertical groupLabel="Modal position"
            :options="[
                {name: 'position', value: 'centered', id: 'position-centered', checked: true},
                {name: 'position', value: 'inline', id: 'position-inline'}
            ]">
            </lux-input-radio>
      </div>
    </template>
```
</docs>
