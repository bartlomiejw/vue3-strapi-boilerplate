<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { useHead } from '@vueuse/head';
import { computed } from 'vue';
import CookieBanner from './components/global/CookieBanner.vue';
import { useRouter } from 'vue-router';

const { locale, t } = useI18n();
const router = useRouter();

const dir = computed(() => {
    return t('locale.dir') as 'ltr' | 'rtl' | 'auto';
});

useHead({
    htmlAttrs: {
        lang: locale,
        dir: dir
    },
    titleTemplate: (title) => {
        return title ? `${title} - ${t('site.name')}` : `${t('site.name')}`;
    }
});
</script>

<template>
    <RouterView />
    <CookieBanner />
</template>

