<template>
  <Story title="LuxLibraryHeader" :layout="{ type: 'grid' }">
    <Variant title="Leave and Travel Requests">
      <lux-library-header
        app-name="Leave and Travel Requests"
        abbr-name="LTR"
        app-url="https://catalog.princeton.edu"
        theme="dark"
      >
        <lux-menu-bar
          type="main-menu"
          :menu-items="[
            { name: 'Help', component: 'Help', href: '/help/' },
            { name: 'Feedback', component: 'Feedback', href: '/feedback/' },
            {
              name: 'Your Account',
              component: 'Account',
              href: '/account/',
              children: [{ name: 'Logout', component: 'Logout', href: '/account/' }],
            },
          ]"
        ></lux-menu-bar>
      </lux-library-header>
    </Variant>
    <Variant title="do">
      <div class="do">
        <div class="do-dont-example">
          <lux-library-header></lux-library-header>
          <noscript>Place fallback header here.</noscript>
        </div>
        <p>
          Make sure users with JavaScript disabled can see important parts of the page by using
          &lt;noscript&gt; tags.
        </p>
      </div>
    </Variant>
    <Variant title="dont">
      <div class="dont">
        <div class="do-dont-example">
          <lux-spacer></lux-spacer>
          <p>? ? ?</p>
          <lux-spacer></lux-spacer>
        </div>
        <p>
          JavaScript-disabled browsers won't see any branding and may be missing important
          functionality.
        </p>
      </div>
    </Variant>
  </Story>
</template>

<script setup>
import "../assets/styles/reset.css"
import "../assets/styles/stack.css"
import "../assets/styles/variables.css"
import LuxLibraryHeader from "./LuxLibraryHeader.vue"
import LuxMenuBar from "./LuxMenuBar.vue"
import LuxSpacer from "./LuxSpacer.vue"
</script>

<docs lang="md">
```
<lux-library-header app-name="Leave and Travel Requests" abbr-name="LTR" app-url="https://catalog.princeton.edu" theme="dark">
        <lux-menu-bar type="main-menu" :menu-items="[
            {name: 'Help', component: 'Help', href: '/help/'},
            {name: 'Feedback', component: 'Feedback', href: '/feedback/'},
            {name: 'Your Account', component: 'Account', href: '/account/', children: [
              {name: 'Logout', component: 'Logout', href: '/account/'}
            ]}
          ]"
        ></lux-menu-bar>
      </lux-library-header>
<div class="do">
        <div class="do-dont-example">
          <lux-library-header></lux-library-header>
          <noscript>Place fallback header here.</noscript>
        </div>
        <p>Make sure users with JavaScript disabled can see important parts of the page by using &lt;noscript&gt; tags.</p>
      </div>
<div class="dont">
        <div class="do-dont-example">
          <lux-spacer></lux-spacer>
          <p>? ? ? </p>
          <lux-spacer></lux-spacer>
        </div>
        <p>JavaScript-disabled browsers won't see any branding and may be missing important functionality.</p>
      </div>
```
</docs>
