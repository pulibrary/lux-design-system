<template>
  <Story title="LuxTag" :layout="{ type: 'grid' }">
    <Variant title="tag">
      <lux-tag
        type="tag"
        :tag-items="[
          { name: 'Cats', href: '/tags/cats', color: 'red', icon: 'denied', style: 'pill' },
          { name: 'Cats', href: '/tags/cats', color: 'yellow', icon: 'alert' },
          { name: 'Cats', href: '/tags/cats', color: 'green', icon: 'approved' },
          { name: 'Cats', href: '/tags/cats', color: 'blue' },
          { name: 'Cats', color: 'blue' },
        ]"
        horizontal="end"
      />
    </Variant>
    <Variant title="filter">
      <lux-tag
        type="filter"
        label="filtered by"
        :tag-items="[
          { name: 'Cats', href: '/tags/cats' },
          { name: 'Dogs', href: '/tags/dogs' },
        ]"
      />
    </Variant>
  </Story>
</template>

<script setup>
import "../assets/styles/reset.css"
import "../assets/styles/stack.css"
import "../assets/styles/variables.css"
import LuxTag from "./LuxTag.vue"
</script>

<docs lang="md">
```
<lux-tag type="tag" :tag-items="[
        {name: 'Cats', href: '/tags/cats', color: 'red', icon: 'denied', style: 'pill'},
        {name: 'Cats', href: '/tags/cats', color: 'yellow', icon: 'alert'},
        {name: 'Cats', href: '/tags/cats', color: 'green', icon: 'approved'},
        {name: 'Cats', href: '/tags/cats', color: 'blue'},
        {name: 'Cats', color: 'blue'}
        ]"
        horizontal="end"/>
<lux-tag type="filter" label="filtered by" :tag-items="[
        {name: 'Cats', href: '/tags/cats'},
        {name: 'Dogs', href: '/tags/dogs'}
        ]"/>
```
</docs>
