<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';

const { t } = useI18n();
const router = useRouter();
</script>

<template>
    <div class="flex min-h-screen items-center justify-center">
        <div class="text-center">
            <h1 class="text-4xl font-bold">{{ t('error.page-not-found') }}</h1>
            <button
                class="mt-4 rounded-lg border border-slate-200 bg-gray-50 p-4 py-3 text-gray-700 hover:cursor-pointer hover:border-slate-200 hover:bg-slate-200 dark:border-gray-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
                @click="router.go(-1)"
            >
                {{ t('error.return') }}
            </button>
        </div>
    </div>
</template>

