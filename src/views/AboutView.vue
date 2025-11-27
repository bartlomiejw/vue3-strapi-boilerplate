<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { useHead } from '@vueuse/head';

const { t } = useI18n();

useHead({
    title: t('pages.about.meta.title'),
    meta: [{ name: 'description', content: t('pages.about.meta.description') }]
});
</script>

<template>
    <div class="p-5">
        <h1 class="text-4xl">{{ t('pages.about.title') }}</h1>
        <main class="mt-4 text-slate-500 dark:text-slate-400 [&>*]:mb-4">
            <p>
                {{ t('pages.about.p') }}
            </p>
            <p>
                {{ t('pages.about.p') }}
            </p>
            <p>{{ t('pages.about.p') }} {{ t('pages.about.p') }}</p>
            <p>
                {{ t('pages.about.p') }}
            </p>
        </main>
    </div>
</template>

