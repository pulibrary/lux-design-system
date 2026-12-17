<template>
  <Story title="LuxMenuBar" :layout="{ type: 'grid' }">
    <Variant title="main-menu">
      <lux-menu-bar
        type="main-menu"
        active="Dashboard"
        :menu-items="[
          { name: 'Dashboard', component: 'Dashboard', href: '/example/' },
          { name: 'Posts', component: 'Posts', href: '/example/' },
          {
            name: 'Requests',
            component: 'Requests',
            href: '/example/',
            children: [
              { name: 'New Travel Request', component: 'New Travel Request', href: '/example/' },
              { name: 'New Leave Request', component: 'New Leave Request', href: '/example/' },
            ],
          },
          {
            name: 'Users',
            component: 'Users',
            href: '/example/',
            children: [
              {
                name: 'External Site',
                component: 'External Site',
                href: 'http://princeton.edu',
                target: '_blank',
              },
              { name: 'Settings', component: 'Settings', href: '/example/' },
              { name: 'Logout', component: 'Logout', href: '/example/' },
            ],
          },
        ]"
      />
    </Variant>
    <Variant title="links">
      <lux-menu-bar
        type="links"
        active="Dashboard"
        :menu-items="[{ name: 'Logout', component: 'Logout', href: '/logout' }]"
        theme="light"
      />
    </Variant>
  </Story>
</template>

<script setup>
import "../assets/styles/reset.css"
import "../assets/styles/stack.css"
import "../assets/styles/variables.css"
import LuxMenuBar from "./LuxMenuBar.vue"
</script>

<docs lang="md">
```
<lux-menu-bar type="main-menu" active="Dashboard" :menu-items="[
      {name: 'Dashboard', component: 'Dashboard', href: '/example/'},
      {name: 'Posts', component: 'Posts', href: '/example/'},
      {name: 'Requests', component: 'Requests', href: '/example/', children: [
        {name: 'New Travel Request', component: 'New Travel Request', href: '/example/'},
        {name: 'New Leave Request', component: 'New Leave Request', href: '/example/'}
      ]},
      {name: 'Users', component: 'Users', href: '/example/', children: [
        {name: 'External Site', component: 'External Site', href: 'http://princeton.edu', target: '_blank'},
        {name: 'Settings', component: 'Settings', href: '/example/'},
        {name: 'Logout', component: 'Logout', href: '/example/'}
      ]}
    ]"/>
<lux-menu-bar type="links" active="Dashboard" :menu-items="[
      {name: 'Logout', component: 'Logout', href: '/logout'}]" theme="light"/>
```
</docs>
