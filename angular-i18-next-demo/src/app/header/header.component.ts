import { Component, ViewEncapsulation, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ITranslationService, I18NEXT_SERVICE, I18NextCapPipe } from 'angular-i18next';

/**
 * HeaderComponent handles language selection and switching for the application.
 *
 * It integrates with the `angular-i18next` translation service to observe the current
 * language state, provide available locale options to the user, and switch locales.
 */
@Component({
  selector: 'header-language',
  standalone: true,
  encapsulation: ViewEncapsulation.None,
  imports: [CommonModule, I18NextCapPipe],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  /** Injected i18next translation service instance. */
  private readonly i18NextService = inject<ITranslationService>(I18NEXT_SERVICE);

  /** Current active language code (defaults to 'en'). */
  language = 'en';

  /** Supported language codes available for selection. */
  languages: string[] = ['en', 'el'];

  /**
   * Initializes the active language from the translation service
   * and listens for initialization events.
   */
  ngOnInit(): void {
    if (this.i18NextService.language) {
      this.updateState(this.i18NextService.language);
    }

    this.i18NextService.events?.initialized?.subscribe((e) => {
      if (e && this.i18NextService.language) {
        this.updateState(this.i18NextService.language);
      }
    });
  }

  /**
   * Event handler for the select element change event.
   *
   * @param event The HTML select change event.
   */
  onLanguageSelect(event: Event): void {
    const target = event.target as HTMLSelectElement | null;
    if (target?.value) {
      this.changeLanguage(target.value);
    }
  }

  /**
   * Changes the active language if different from current,
   * updates the local component state, and reloads the window.
   *
   * @param lang Target language code (e.g. 'en', 'el').
   */
  changeLanguage(lang: string): void {
    if (lang && lang !== this.i18NextService.language) {
      this.i18NextService.changeLanguage(lang).then(() => {
        this.updateState(lang);
        this.reloadPage();
      });
    }
  }

  /**
   * Reloads the current page to ensure all dynamic translations and assets are re-evaluated.
   * Abstracted for testability.
   */
  reloadPage(): void {
    if (typeof window !== 'undefined' && window.location) {
      window.location.reload();
    }
  }

  /**
   * Updates the internal language state.
   *
   * @param lang The updated language code.
   */
  private updateState(lang: string): void {
    this.language = lang;
  }
}
