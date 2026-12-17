<template>
  <Story title="LuxDialog" :layout="{ type: 'grid' }">
    <Variant title="Open Close Welcome to my dialog!">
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
              { name: 'position', value: 'centered', id: 'position-centered', checked: true },
              { name: 'position', value: 'inline', id: 'position-inline' },
            ]"
          >
          </lux-input-radio>
        </div>
      </template>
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
