<template>
  <Story title="LuxCard" :layout="{ type: 'grid' }">
    <Variant title="Card without sections">
      <lux-card id="a">
        <lux-media-image
          src="https://picsum.photos/600/300/?random"
          height="medium"
          cover
        ></lux-media-image>
        <lux-heading level="h2">Title</lux-heading>
        <lux-text-style variation="default"
          >Design isn't just about the look and feel. Design is how it works.</lux-text-style
        >
      </lux-card>
    </Variant>
    <Variant title="Card with sections">
      <lux-card id="b" size="full-width">
        <lux-card-media>
          <lux-icon-base width="50" height="50" icon-hide="true">
            <lux-icon-globe></lux-icon-globe>
          </lux-icon-base>
        </lux-card-media>
        <lux-card-header>
          <!-- Hyperlink is the text screen readers would read, we don't want to wrap the entire card -->
          <lux-heading level="h2" size="h3"
            ><lux-hyperlink href="#">Code4Lib - Trip ID 1234</lux-hyperlink></lux-heading
          >
          <lux-text-style>Jan 9, 2019 to Jan 16, 2019</lux-text-style>
        </lux-card-header>
        <lux-card-content>
          <lux-tag
            type="tag"
            :tag-items="[{ name: 'Pending', color: 'yellow', style: 'pill' }]"
            horizontal="end"
            size="small"
          />
          <lux-text-style type="span" variation="small"
            >Last Updated on Dec 15, 2018</lux-text-style
          >
        </lux-card-content>
      </lux-card>
    </Variant>
  </Story>
</template>

<script setup>
import "../assets/styles/reset.css"
import "../assets/styles/stack.css"
import "../assets/styles/variables.css"
import LuxCard from "./LuxCard.vue"
import LuxCardContent from "./_LuxCardContent.vue"
import LuxCardHeader from "./_LuxCardHeader.vue"
import LuxCardMedia from "./_LuxCardMedia.vue"
import LuxHeading from "./LuxHeading.vue"
import LuxHyperlink from "./LuxHyperlink.vue"
import LuxIconBase from "./icons/LuxIconBase.vue"
import LuxIconGlobe from "./icons/LuxIconGlobe.vue"
import LuxMediaImage from "./LuxMediaImage.vue"
import LuxTag from "./LuxTag.vue"
import LuxTextStyle from "./LuxTextStyle.vue"
</script>

<docs lang="md">
```
<lux-card id="a">
        <lux-media-image src="https://picsum.photos/600/300/?random" height="medium" cover></lux-media-image>
        <lux-heading level="h2">Title</lux-heading>
        <lux-text-style variation="default">Design isn't just about the look and feel. Design is how it works.</lux-text-style>
      </lux-card>
<lux-card id="b" size="full-width">
        <lux-card-media>
          <lux-icon-base width="50" height="50" icon-hide="true">
            <lux-icon-globe></lux-icon-globe>
          </lux-icon-base>
        </lux-card-media>
        <lux-card-header>
          <!-- Hyperlink is the text screen readers would read, we don't want to wrap the entire card -->
          <lux-heading level="h2" size="h3"><lux-hyperlink href="#">Code4Lib - Trip ID 1234</lux-hyperlink></lux-heading>
          <lux-text-style>Jan 9, 2019 to Jan 16, 2019</lux-text-style>
        </lux-card-header>
        <lux-card-content>
          <lux-tag type="tag" :tag-items="[
            {name: 'Pending', color: 'yellow', style: 'pill'}
            ]"
            horizontal="end"
            size="small"/>
          <lux-text-style type="span" variation="small">Last Updated on Dec 15, 2018</lux-text-style>
        </lux-card-content>
      </lux-card>
```
</docs>
