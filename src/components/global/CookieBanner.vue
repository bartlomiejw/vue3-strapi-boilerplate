<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';

const { locale, t } = useI18n();
const router = useRouter();

const showBar = ref(false);
const showModal = ref(false);

const cookieName = 'cookie-consent';
const cookieExpiryDays = 365;

onMounted(() => {
    const consent = getCookie(cookieName);
    if (!consent) {
        showBar.value = true;
    }
});

function getCookie(name: string): string | null {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()?.split(';').shift() || null;
    return null;
}

function setCookie(name: string, value: string, days: number) {
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    const expires = `expires=${date.toUTCString()}`;
    document.cookie = `${name}=${value};${expires};path=/`;
}

function acceptCookies() {
    setCookie(cookieName, 'accepted', cookieExpiryDays);
    showBar.value = false;
    showModal.value = false;
}

function acceptNecessaryOnly() {
    setCookie(cookieName, 'necessary', cookieExpiryDays);
    showBar.value = false;
    showModal.value = false;
}

function openModal() {
    showModal.value = true;
}

function closeModal() {
    showModal.value = false;
}
</script>

<template>
    <div>
        <!-- Cookie Bar -->
        <Teleport to="body">
            <div
                v-if="showBar && !showModal"
                class="cookieControl__Bar fixed bottom-0 left-0 right-0 z-[9999] mx-auto mb-5 border border-gray-200 bg-gray-50 p-3 text-center text-sm dark:border-gray-700 dark:bg-gray-800 sm:bottom-6 sm:left-16 sm:right-16 sm:max-w-xxl sm:rounded-md"
            >
            <div class="cookieControl__BarContainer">
                <h3 class="text-gray-600 dark:text-gray-400">{{ t('cookies.bar.title') }}</h3>
                <p class="text-gray-600 dark:text-gray-400">{{ t('cookies.bar.description') }}</p>
                <div class="cookieControl__BarButtons mt-4 flex gap-2">
                    <button
                        class="rounded-lg border border-gray-200 bg-blue-700 px-4 py-2 text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-700"
                        @click="acceptCookies"
                    >
                        {{ t('cookies.bar.accept', 'Accept') }}
                    </button>
                    <button
                        class="rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 text-gray-900 hover:bg-gray-100 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700"
                        @click="openModal"
                    >
                        {{ t('cookies.bar.customize', 'Customize') }}
                    </button>
                </div>
            </div>
            </div>
        </Teleport>

        <!-- Cookie Modal -->
        <Teleport to="body">
            <div
                v-if="showModal"
                class="cookieControl__Modal fixed inset-0 z-[10000] flex items-center overflow-y-auto px-4 py-6 backdrop-blur-[.125em]"
                style="background: rgba(0, 0, 0, 0.25);"
                @click.self="closeModal"
            >
            <div class="cookieControl__ModalContent relative mb-6 transform rounded-lg border border-gray-200 bg-gray-50 shadow-xl transition-all dark:border-gray-700 dark:bg-gray-800 sm:mx-auto sm:w-full md:max-w-3xl">
                <button
                    class="cookieControl__ModalClose absolute right-6 top-6 z-10 rounded-lg border border-red-500 bg-red-500 px-5 py-2.5 text-sm font-medium text-white transition duration-150 ease-in-out hover:bg-red-600 focus:z-10 focus:outline-none focus:ring-4 focus:ring-red-200 dark:bg-red-500 dark:hover:bg-red-600 dark:focus:ring-red-400 rtl:left-6 rtl:right-auto"
                    @click="closeModal"
                >
                    ×
                </button>
                <div class="cookieControl__ModalContentInner max-h-[90vh] overflow-y-scroll px-7 py-3 md:max-h-[80vh]">
                    <h3 class="mt-3 text-2xl font-medium text-gray-600 dark:text-gray-400">{{ t('cookies.modal.title') }}</h3>
                    <p class="mb-5 mt-6 border-b border-gray-200 pb-5 text-sm text-gray-600 dark:border-gray-700 dark:text-gray-400">
                        {{ t('cookies.modal.description') }}
                        <RouterLink to="/privacy-policy" class="border-b border-gray-400 font-bold hover:border-gray-700">
                            {{ t('cookies.modal.privacy-policy') }}
                        </RouterLink>
                    </p>
                    <ul>
                        <li class="relative my-3 rounded-md border border-gray-200 bg-gray-100 p-5 dark:border-gray-700 dark:bg-gray-700">
                            <div class="cookieControl__ModalCookieName text-gray-600 dark:text-gray-400">
                                <h3 class="text-sm font-medium">{{ t('cookies.necessary.title') }}</h3>
                                <p class="mt-2 text-sm">{{ t('cookies.necessary.description') }}</p>
                            </div>
                        </li>
                    </ul>
                    <div class="cookieControl__ModalButtons mt-6 flex gap-2">
                        <button
                            class="rounded-lg border border-gray-200 bg-blue-700 px-4 py-2 text-white hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                            @click="acceptCookies"
                        >
                            {{ t('cookies.modal.accept', 'Accept All') }}
                        </button>
                        <button
                            class="rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 text-gray-900 hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-700"
                            @click="acceptNecessaryOnly"
                        >
                            {{ t('cookies.modal.acceptNecessary', 'Accept Necessary Only') }}
                        </button>
                    </div>
                </div>
            </div>
            </div>
        </Teleport>
    </div>
</template>

<style scoped>
.cookieControl__Bar,
.cookieControl__BarContainer,
.cookieControl__ModalContent {
    @apply border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800;
}
</style>

