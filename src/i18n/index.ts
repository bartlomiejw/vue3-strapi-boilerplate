import { createI18n } from 'vue-i18n';
import en from '../locales/en-US.json';
import fr from '../locales/fr-FR.json';
import ar from '../locales/ar-AR.json';
import pl from '../locales/pl-PL.json';

const messages = {
    en,
    fr,
    ar,
    pl
};

const i18n = createI18n({
    legacy: false,
    locale: 'en',
    fallbackLocale: 'en',
    messages,
    globalInjection: true
});

export default i18n;

