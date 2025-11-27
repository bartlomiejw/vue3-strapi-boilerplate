<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { useHead } from '@vueuse/head';
import { computed } from 'vue';
import { Icon } from '@iconify/vue';
import Menu from '../components/global/Menu.vue';
import ThemeSwitcher from '../components/global/ThemeSwitcher.vue';
import LanguageSelector from '../components/global/LanguageSelector.vue';

const { locale, t } = useI18n();

const dir = computed(() => {
    return t('locale.dir') as 'ltr' | 'rtl' | 'auto';
});

useHead({
    htmlAttrs: {
        lang: locale,
        dir: dir
    }
});
</script>

<template>
    <div class="min-h-screen bg-slate-100 text-slate-900 dark:bg-slate-900 dark:text-white">
        <div class="container mx-auto max-w-screen-xl px-8">
            <header class="mb-5">
                <nav class="align- flex flex-row items-center justify-between pb-5 pt-10">
                    <RouterLink to="/" aria-label="Home" class="min-w-fit">
                        <Icon 
                            icon="logos:vue" 
                            class="h-11 sm:ml-3 lg:ml-0" 
                            :width="140"
                        />
                    </RouterLink>
                    <div class="flex flex-col space-x-3 space-y-4 sm:flex-row sm:space-y-0 rtl:space-x-reverse">
                        <ThemeSwitcher
                            class="inline-flex rounded-lg border border-gray-200 bg-gray-50 p-2.5 text-sm text-gray-900 dark:border-gray-700 dark:bg-slate-800 dark:text-white"
                        />

                        <LanguageSelector
                            class="inline-flex rounded-lg border border-gray-200 bg-gray-50 p-2.5 text-sm text-gray-900 dark:border-gray-700 dark:bg-slate-800 dark:text-white"
                        />
                    </div>
                </nav>
                <Menu />
            </header>
            <div class="rounded-2xl bg-white px-6 py-8 shadow-xl dark:bg-slate-800">
                <RouterView />
            </div>
            <footer class="dark:text-300 py-20 text-center text-sm text-gray-600 dark:bg-slate-900">
                <p>© {{ new Date().getFullYear() }} - {{ t('site.name') }}</p>
            </footer>
        </div>
    </div>
</template>

<style lang="postcss">
ul .router-link-exact-active {
    @apply border-slate-400 bg-slate-500 text-white hover:border-slate-500 hover:bg-slate-500 dark:border-slate-600 dark:bg-slate-700;
}
</style>

