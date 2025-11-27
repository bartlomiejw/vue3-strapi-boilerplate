<script lang="ts" setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { Icon } from '@iconify/vue';
import Dropdown from 'primevue/dropdown';

const { locale, t } = useI18n();

// Available locales
const availableLocales = ['en', 'fr', 'ar', 'pl'];

// Get available locales as simple array (excluding current)
const localeOptions = computed(() => {
    return availableLocales.filter((i) => i !== locale.value);
});

const currentLocaleLabel = computed(() => {
    return t(`locale.${locale.value}`);
});

const handleChange = (value: string) => {
    locale.value = value;
};
</script>

<template>
    <form>
        <Dropdown
            :model-value="locale"
            :options="localeOptions"
            aria-label="language"
            class="bg-red w-full md:w-[14rem]"
            @update:model-value="handleChange"
        >
            <template #value="slotProps">
                <div v-if="slotProps.value" class="flex items-center">
                    <Icon icon="prime:language" :width="24" class="mr-2" />
                    <div>{{ t(`locale.${slotProps.value}`) }}</div>
                </div>
                <span v-else>
                    {{ slotProps.placeholder }}
                </span>
            </template>
            <template #option="option">
                {{ t(`locale.${option.option}`) }}
            </template>
        </Dropdown>
    </form>
</template>

