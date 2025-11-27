<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { useHead } from '@vueuse/head';
import { Icon } from '@iconify/vue';

const { t } = useI18n();

useHead({
    title: t('pages.index.meta.title'),
    meta: [{ name: 'description', content: t('pages.index.meta.description') }]
});
</script>

<template>
    <div class="mb-10 mt-5 flex justify-center">
        <section class="w-full max-w-3xl">
            <div class="relative overflow-hidden border-b border-gray-200 pb-5 text-center dark:border-gray-600">
                <div class="container relative">
                    <div class="flex justify-center">
                        <Icon icon="logos:vue" class="mr-6" :width="80" />
                        <Icon icon="line-md:plus" class="mr-6" :width="48" />
                        <Icon icon="logos:strapi-icon" class="mr-6" :width="64" />
                        <Icon icon="line-md:plus" class="mr-6" :width="48" />
                        <Icon icon="prime:prime" class="mr-6" :width="80" />
                        <Icon icon="line-md:plus" class="mr-6" :width="48" />
                        <Icon icon="vscode-icons:file-type-sentry" :width="48" />
                    </div>
                    <div class="relative flex flex-col justify-center gap-y-4 sm:h-40 sm:gap-y-5">
                        <p class="mb-[-1em] font-semibold text-slate-500 dark:text-slate-400">
                            {{ t('pages.index.hero.subtitle') }}
                        </p>
                        <h1 class="text-4xl">
                            {{ t('pages.index.hero.title') }}
                        </h1>
                        <div class="sm:text-md font-body text-slate-500 dark:text-slate-400">
                            {{ t('pages.index.hero.description') }}
                        </div>
                    </div>
                </div>
            </div>

            <ul class="mt-8 grid sm:grid-cols-2 lg:ml-12 lg:grid-cols-3 rtl:lg:ml-0 rtl:lg:mr-12">
                <li class="flex py-2">
                    <Icon icon="heroicons:check-circle" class="me-2 text-3xl text-green-500 dark:text-green-300" />{{ t('pages.index.features.googleFonts') }}
                </li>
                <li class="flex py-2">
                    <Icon icon="heroicons:check-circle" class="me-2 text-3xl text-green-500 dark:text-green-300" />{{ t('pages.index.features.TailwindCSS') }}
                </li>
                <li class="flex py-2">
                    <Icon icon="heroicons:check-circle" class="me-2 text-3xl text-green-500 dark:text-green-300" />{{ t('pages.index.features.Prettier') }}
                </li>
                <li class="flex py-2">
                    <Icon icon="heroicons:check-circle" class="me-2 text-3xl text-green-500 dark:text-green-300" />{{ t('pages.index.features.cookies') }}
                </li>
                <li class="flex py-2">
                    <Icon icon="heroicons:check-circle" class="me-2 text-3xl text-green-500 dark:text-green-300" />{{ t('pages.index.features.eslint') }}
                </li>
                <li class="flex py-2">
                    <Icon icon="heroicons:check-circle" class="me-2 text-3xl text-green-500 dark:text-green-300" />{{ t('pages.index.features.darkMode') }}
                </li>
                <li class="flex py-2">
                    <Icon icon="heroicons:check-circle" class="me-2 text-3xl text-green-500 dark:text-green-300" />{{ t('pages.index.features.i18n') }}
                </li>
                <li class="flex py-2">
                    <Icon icon="heroicons:check-circle" class="me-2 text-3xl text-green-500 dark:text-green-300" />{{ t('pages.index.features.Iconify') }}
                </li>
                <li class="flex py-2">
                    <Icon icon="heroicons:check-circle" class="me-2 text-3xl text-green-500 dark:text-green-300" />{{ t('pages.index.features.Typescript') }}
                </li>
                <li class="flex py-2">
                    <Icon icon="heroicons:check-circle" class="me-2 text-3xl text-green-500 dark:text-green-300" />{{ t('pages.index.features.postcss') }}
                </li>
                <li class="flex py-2">
                    <Icon icon="heroicons:check-circle" class="me-2 text-3xl text-green-500 dark:text-green-300" />{{ t('pages.index.features.deviceDetect') }}
                </li>
                <li class="flex py-2">
                    <Icon icon="heroicons:check-circle" class="shape-geometric-precision me-2 text-3xl text-green-500 dark:text-green-300" />{{ t('pages.index.features.Pinia') }}
                </li>
                <li class="flex py-2">
                    <Icon icon="heroicons:check-circle" class="shape-geometric-precision me-2 text-3xl text-green-500 dark:text-green-300" />{{ t('pages.index.features.imageOptim') }}
                </li>
                <li class="flex py-2">
                    <Icon icon="heroicons:check-circle" class="shape-geometric-precision me-2 text-3xl text-green-500 dark:text-green-300" />{{ t('pages.index.features.lightHouse') }}
                </li>
                <li class="flex py-2">
                    <Icon icon="heroicons:check-circle" class="shape-geometric-precision me-2 text-3xl text-green-500 dark:text-green-300" />{{ t('pages.index.features.Strapi') }}
                </li>
                <li class="flex py-2">
                    <Icon icon="heroicons:check-circle" class="shape-geometric-precision me-2 text-3xl text-green-500 dark:text-green-300" />{{ t('pages.index.features.GraphQL') }}
                </li>
                <li class="flex py-2">
                    <Icon icon="heroicons:check-circle" class="shape-geometric-precision me-2 text-3xl text-green-500 dark:text-green-300" />{{ t('pages.index.features.PrimeVue') }}
                </li>
                <li class="flex py-2">
                    <Icon icon="heroicons:check-circle" class="shape-geometric-precision me-2 text-3xl text-green-500 dark:text-green-300" />{{ t('pages.index.features.Husky') }}
                </li>
                <li class="flex py-2">
                    <Icon icon="heroicons:check-circle" class="shape-geometric-precision me-2 text-3xl text-green-500 dark:text-green-300" />{{ t('pages.index.features.Sentry') }}
                </li>
            </ul>
        </section>
    </div>
</template>

