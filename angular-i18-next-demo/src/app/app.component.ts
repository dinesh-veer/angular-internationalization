import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { I18NextPipe } from 'angular-i18next';
import { HeaderComponent } from './header/header.component';

/**
 * Root component of the Angular i18next demo application.
 *
 * Demonstrates:
 * - Standalone component architecture
 * - Integration of the `<header-language>` language switcher
 * - Use of the `i18next` pipe for template translation
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, I18NextPipe],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  /** Application title identifier. */
  title = 'angular-i18-next-demo';
}
