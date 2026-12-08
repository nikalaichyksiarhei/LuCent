<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const iconUrl = `${import.meta.env.BASE_URL}assets/img/AppIconDark.png`
</script>

<template>
  <footer>
    <div class="container">
      <div class="footer-content">
        <div class="footer-brand" style="max-width: 300px;">
          <RouterLink to="/" class="logo" style="margin-bottom: 20px; display: inline-flex;">
            <img :src="iconUrl" alt="LuCent App Icon" class="logo-icon" />
            LuCent
          </RouterLink>
          <p style="color: var(--text-secondary); font-size: 0.9rem;">
            {{ t('footer.tagline') }}
          </p>
        </div>

        <div class="footer-links">
          <h4>{{ t('footer.legals') }}</h4>
          <ul>
            <li><RouterLink to="/privacy">{{ t('footer.privacy') }}</RouterLink></li>
            <li><RouterLink to="/terms">{{ t('footer.terms') }}</RouterLink></li>
          </ul>
        </div>

        <div class="footer-links">
          <h4>{{ t('footer.support') }}</h4>
          <ul>
            <li><RouterLink to="/contact">{{ t('footer.contact') }}</RouterLink></li>
            <li><a href="mailto:nikalaichyksiarhei@gmail.com">nikalaichyksiarhei@gmail.com</a></li>
            <li><a href="https://nikalaichyksiarhei.github.io/">{{ t('footer.allApps') }}</a></li>
          </ul>
        </div>
      </div>

      <div class="copyright">
        &copy; 2026 LuCent. {{ t('footer.rights') }}
      </div>
    </div>
  </footer>
</template>
