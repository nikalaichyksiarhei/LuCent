<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { saveLocale } from '@/i18n'

const { t, locale } = useI18n()

const iconUrl = `${import.meta.env.BASE_URL}assets/img/AppIconDark.png`
const currentLangLabel = computed(() => (locale.value === 'en' ? 'RU' : 'EN'))

const toggleLanguage = () => {
  const next = locale.value === 'en' ? 'ru' : 'en'
  locale.value = saveLocale(next)
}
</script>

<template>
  <header class="site-header">
    <div class="nav-inner">
      <RouterLink to="/" class="brand">
        <img :src="iconUrl" alt="LuCent App Icon" />
        <span>LuCent</span>
      </RouterLink>

      <nav class="nav-links" aria-label="Navigation">
        <RouterLink to="/">{{ t('nav.overview') }}</RouterLink>
        <RouterLink to="/privacy">{{ t('nav.privacy') }}</RouterLink>
        <RouterLink to="/contact">{{ t('nav.support') }}</RouterLink>
        <a href="https://nikalaichyksiarhei.github.io/">{{ t('nav.allApps') }}</a>
        <button
          id="langToggle"
          type="button"
          class="lang-btn"
          :aria-label="t('nav.switchLanguage')"
          @click="toggleLanguage"
        >
          {{ currentLangLabel }}
        </button>
      </nav>
    </div>
  </header>
</template>
