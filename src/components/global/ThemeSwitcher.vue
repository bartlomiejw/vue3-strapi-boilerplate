<script lang="ts" setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { useColorMode } from '@/composables/useColorMode';
import { Icon } from '@iconify/vue';
import Dropdown from 'primevue/dropdown';

const themes = ['system', 'light', 'dark'];
const { t } = useI18n();
const { preference } = useColorMode();

const handleChange = (value: string) => {
    preference.value = value as 'system' | 'light' | 'dark';
};
</script>

<template>
    <form>
        <Dropdown
            id="themes"
            :model-value="preference"
            :options="themes"
            aria-label="themes"
            optionLabel="name"
            class="border-1 border-l-3 mx-1 inline-block border-gray-900 bg-inherit text-sm"
            @update:model-value="handleChange"
        >
            <template #value="slotProps">
                <div v-if="slotProps.value" class="flex items-center">
                    <Icon icon="gg:dark-mode" :width="24" class="mr-2" />
                    <div>{{ t('themes.' + slotProps.value) }}</div>
                </div>
                <span v-else>
                    {{ slotProps.placeholder }}
                </span>
            </template>
            <template #option="option">
                <div :aria-label="t('themes.' + option.option)">
                    {{ t('themes.' + option.option) }}
                </div>
            </template>
        </Dropdown>
    </form>
</template>

