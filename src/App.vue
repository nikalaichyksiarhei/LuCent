<script setup>
import { watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import SiteHeader from '@/components/SiteHeader.vue'
import SiteFooter from '@/components/SiteFooter.vue'

const route = useRoute()
const { t, locale } = useI18n()

watchEffect(() => {
  const titleKey = route.meta?.titleKey || 'meta.homeTitle'
  document.title = t(titleKey)
  document.documentElement.lang = locale.value
})
</script>

<template>
  <div class="app-shell">
    <div class="hero-bg-glow" aria-hidden="true"></div>
    <SiteHeader />

    <main class="app-main">
      <RouterView v-slot="{ Component }">
        <Transition name="fade" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>

    <SiteFooter />
  </div>
</template>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.18s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
