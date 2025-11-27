/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_SENTRY_DSN?: string;
    readonly VITE_SENTRY_ENVIRONMENT?: string;
    readonly VITE_GQL_HOST?: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}

