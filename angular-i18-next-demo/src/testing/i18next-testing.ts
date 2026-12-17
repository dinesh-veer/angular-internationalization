import { Provider } from '@angular/core';
import {
  I18NEXT_SERVICE,
  I18NEXT_NAMESPACE,
  I18NEXT_SCOPE,
  I18NextPipe,
  I18NextCapPipe,
  I18NextFormatPipe,
  defaultInterpolationFormat
} from 'angular-i18next';
import { BehaviorSubject, Subject } from 'rxjs';
import { vi } from 'vitest';

/**
 * Mock implementation of `ITranslationService` tailored for Vitest unit tests.
 *
 * Provides realistic canned translation responses for testing UI rendering
 * without making HTTP requests to asset files.
 */
export class MockI18NextService {
  /** Active language mock. */
  language = 'en';

  /** Supported languages mock. */
  languages: readonly string[] = ['en', 'el'];

  /** Initialization state flag. */
  isInitialized = true;

  /** Translation events subjects. */
  events = {
    initialized: new BehaviorSubject<any>(true),
    loaded: new BehaviorSubject<boolean>(true),
    failedLoading: new Subject<any>(),
    missingKey: new Subject<any>(),
    added: new Subject<any>(),
    removed: new Subject<any>(),
    languageChanged: new BehaviorSubject<string | null>('en')
  };

  /** Translation spy returning preconfigured translations for keys. */
  t: any = vi.fn((key: string | string[], options?: any): any => {
    if (Array.isArray(key)) {
      return key[0] || '';
    }
    if (key === 'message') {
      return 'Welcome to PhraseApp i18next';
    }
    if (key === '_languages.en') {
      return 'English';
    }
    if (key === '_languages.el') {
      return 'Greek';
    }
    return key;
  });

  /** Interpolation formatting spy. */
  format: any = vi.fn((value: any, format?: string, lng?: string) =>
    defaultInterpolationFormat(value, format, lng)
  );

  /** Language change spy updating state and emitting events. */
  changeLanguage: any = vi.fn(async (lang: string) => {
    this.language = lang;
    this.events.languageChanged.next(lang);
    return this.t;
  });

  use: any = vi.fn().mockReturnThis();
  init: any = vi.fn().mockResolvedValue({ err: null, t: this.t });
  exists: any = vi.fn().mockReturnValue(true);
}

/**
 * Helper function returning Angular test providers for components using `angular-i18next`.
 *
 * Configures the mock service, empty namespace/scope tokens, and translation pipes.
 */
export function provideMockI18Next(): Provider[] {
  return [
    {
      provide: I18NEXT_SERVICE,
      useClass: MockI18NextService
    },
    {
      provide: I18NEXT_NAMESPACE,
      useValue: ''
    },
    {
      provide: I18NEXT_SCOPE,
      useValue: ''
    },
    I18NextPipe,
    I18NextCapPipe,
    I18NextFormatPipe
  ];
}
