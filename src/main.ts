import { createApp } from 'vue';
import { createPinia } from 'pinia';
import { createHead } from '@vueuse/head';
import App from './App.vue';
import router from './router';
import i18n from './i18n';
import PrimeVue from 'primevue/config';
import Ripple from 'primevue/ripple';
import Lara from '../presets/lara';
import 'primeicons/primeicons.css';
import './assets/scss/theme.scss';
import './assets/css/tailwind.css';
import { setupSentry } from './plugins/sentry';
import { initColorMode } from './composables/useColorMode';

// Initialize color mode before app creation
initColorMode();

const app = createApp(App);
const head = createHead();

// Head
app.use(head);

// Pinia
const pinia = createPinia();
app.use(pinia);

// Router
app.use(router);

// i18n
app.use(i18n);

// PrimeVue
app.use(PrimeVue, {
    unstyled: true,
    pt: Lara
});

// Register PrimeVue directives
app.directive('ripple', Ripple);

// Sentry
setupSentry(app, router);

app.mount('#app');

