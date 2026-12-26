import { appInit, localeIdFactory, appConfig } from './app.config';
import { ITranslationService } from 'angular-i18next';

describe('AppConfig & Initializers', () => {
  it('should define appConfig providers', () => {
    expect(appConfig.providers).toBeDefined();
    expect(appConfig.providers.length).toBeGreaterThan(0);
  });

  it('should return correct language from localeIdFactory', () => {
    const mockService = { language: 'el' } as ITranslationService;
    expect(localeIdFactory(mockService)).toBe('el');
  });

  it('should fallback to en when language is not set in localeIdFactory', () => {
    const mockService = { language: '' } as ITranslationService;
    expect(localeIdFactory(mockService)).toBe('en');
  });

  it('should initialize i18next service during appInit', async () => {
    const initSpy = vi.fn().mockResolvedValue({});
    const useSpy = vi.fn().mockReturnThis();

    const mockI18next = {
      use: useSpy,
      init: initSpy
    } as unknown as ITranslationService;

    const initFn = appInit(mockI18next);
    await initFn();

    expect(useSpy).toHaveBeenCalledTimes(2);
    expect(initSpy).toHaveBeenCalledWith(expect.objectContaining({
      supportedLngs: ['en', 'el'],
      fallbackLng: 'en',
      defaultNS: 'translation'
    }));
  });
});
