# Vue 3 Strapi App

Projekt oparty na Vue 3 z Vite, Strapi, PrimeVue i Sentry.

## Funkcjonalności

- ✅ Vue 3 z Composition API
- ✅ Vite jako build tool
- ✅ Vue Router dla routingu
- ✅ Vue i18n dla internacjonalizacji
- ✅ Pinia dla state management
- ✅ PrimeVue z presetami Lara
- ✅ Tailwind CSS
- ✅ Dark mode (color mode)
- ✅ Cookie banner
- ✅ Sentry dla error tracking
- ✅ TypeScript
- ✅ ESLint i Prettier
- ✅ Google Fonts (Jost)
- ✅ Iconify dla ikon

## Instalacja

```bash
npm install
```

## Uruchomienie

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

## Struktura projektu

```
src/
├── assets/          # Pliki statyczne (CSS, SCSS, obrazy)
├── components/      # Komponenty Vue
│   └── global/     # Komponenty globalne
├── composables/     # Composables Vue
├── i18n/           # Konfiguracja i18n
├── layouts/        # Layouty
├── locales/        # Pliki tłumaczeń
├── plugins/        # Pluginy Vue
├── router/         # Konfiguracja Vue Router
└── views/          # Widoki (strony)
```

## Zmienne środowiskowe

Utwórz plik `.env` w katalogu głównym:

```env
VITE_SENTRY_DSN=your-sentry-dsn
VITE_SENTRY_ENVIRONMENT=development
VITE_GQL_HOST=your-graphql-host
```

## Wspierane języki

- English (en)
- French (fr)
- Arabic (ar)
- Polish (pl)

## Licencja

MIT
