import { ApplicationConfig, APP_INITIALIZER, LOCALE_ID } from '@angular/core';
import { provideRouter } from '@angular/router';
import {
  provideI18Next,
  withTitle,
  I18NextModule,
  ITranslationService,
  I18NEXT_SERVICE,
  defaultInterpolationFormat
} from 'angular-i18next';
import i18nextHttpBackend from 'i18next-http-backend';
import i18nextLanguageDetector from 'i18next-browser-languagedetector';
import { routes } from './app.routes';

/**
 * Initializes i18next prior to application startup via Angular's APP_INITIALIZER.
 *
 * Configures:
 * - `i18next-http-backend`: Dynamically loads locale JSON bundles from `assets/locale/{{lng}}.{{ns}}.json`.
 * - `i18next-browser-languagedetector`: Detects language preferences from query params and cookies.
 * - Supported languages: 'en' (English), 'el' (Greek).
 *
 * @param i18next The injected ITranslationService instance.
 * @returns A factory function returning a Promise that resolves when i18next has initialized.
 */
export function appInit(i18next: ITranslationService) {
  return () =>
    i18next
      .use(i18nextHttpBackend)
      .use(i18nextLanguageDetector)
      .init({
        supportedLngs: ['en', 'el'],
        fallbackLng: 'en',
        debug: false,
        returnEmptyString: false,
        ns: ['translation'],
        defaultNS: 'translation',
        interpolation: {
          format: I18NextModule.interpolationFormat(defaultInterpolationFormat)
        },
        backend: {
          loadPath: 'assets/locale/{{lng}}.{{ns}}.json',
        },
        detection: {
          order: ['querystring', 'cookie'],
          lookupCookie: 'lang',
          lookupQuerystring: 'lng',
          caches: ['localStorage', 'cookie'],
          cookieMinutes: 10080, // 7 days
        }
      });
}

/**
 * Factory for LOCALE_ID that synchronizes Angular's LOCALE_ID with the active i18next language.
 *
 * @param i18next The injected ITranslationService instance.
 * @returns The active language code or fallback 'en'.
 */
export function localeIdFactory(i18next: ITranslationService): string {
  return i18next.language || 'en';
}

/**
 * Application-wide configuration and providers for the standalone application.
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideI18Next(withTitle()),
    {
      provide: APP_INITIALIZER,
      useFactory: appInit,
      deps: [I18NEXT_SERVICE],
      multi: true
    },
    {
      provide: LOCALE_ID,
      deps: [I18NEXT_SERVICE],
      useFactory: localeIdFactory
    }
  ]
};
