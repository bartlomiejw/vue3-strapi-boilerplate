import { computed } from 'vue';
import { useDark, useToggle } from '@vueuse/core';

export function useColorMode() {
    const isDark = useDark({
        selector: 'html',
        attribute: 'class',
        valueDark: 'dark',
        valueLight: ''
    });

    const toggle = useToggle(isDark);

    const preference = computed({
        get: () => {
            const stored = localStorage.getItem('color-mode');
            if (stored === 'dark' || stored === 'light') {
                return stored;
            }
            return 'system';
        },
        set: (value: 'system' | 'light' | 'dark') => {
            localStorage.setItem('color-mode', value);
            if (value === 'system') {
                const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                isDark.value = prefersDark;
            } else {
                isDark.value = value === 'dark';
            }
        }
    });

    return {
        preference,
        isDark,
        toggle
    };
}

export function initColorMode() {
    const stored = localStorage.getItem('color-mode');
    if (stored === 'dark' || stored === 'light') {
        const html = document.documentElement;
        if (stored === 'dark') {
            html.classList.add('dark');
        } else {
            html.classList.remove('dark');
        }
    } else {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const html = document.documentElement;
        if (prefersDark) {
            html.classList.add('dark');
        } else {
            html.classList.remove('dark');
        }
    }
}

