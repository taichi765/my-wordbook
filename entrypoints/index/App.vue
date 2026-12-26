<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

const items = ref<Array<NavigationMenuItem>>([
  {
    label: "単語",
    icon: "i-lucide-book-text",
    to: "/words",
  },
  {
    label: "Coming soon...",
    to: "/coming-soon",
  },
  {
    label: "小テスト",
    icon: "i-lucide-book-open-check",
    to: "/quiz",
  },
]);
</script>

<script lang="ts" setup></script>
<template>
  <UApp>
    <div class="flex flex-1">
      <USidebar :ui="{ container: 'h-full', inner: 'bg-elevated/25 divide-transparent' }">
        <UNavigationMenu orientation="vertical" :items="items" rail />
      </USideBar>
      <UMain class="p-10">
        <RouterView />
      </UMain>
    </div>
  </UApp>
</template>
