import * as Sentry from '@sentry/vue';
import type { App } from 'vue';
import type { Router } from 'vue-router';

export function setupSentry(app: App, router: Router) {
    const sentryDsn = import.meta.env.VITE_SENTRY_DSN;
    const sentryEnvironment = import.meta.env.VITE_SENTRY_ENVIRONMENT;

    if (!sentryDsn) {
        return;
    }

    Sentry.init({
        app,
        dsn: sentryDsn,
        environment: sentryEnvironment,
        integrations: [
            new Sentry.BrowserTracing({
                routingInstrumentation: Sentry.vueRouterInstrumentation(router)
            }),
            new Sentry.Replay()
        ],
        tracesSampleRate: 0.2,
        tracePropagationTargets: ['localhost', 'https://your-server.com'],
        replaysSessionSampleRate: 1.0,
        replaysOnErrorSampleRate: 1.0
    });
}

