import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';
import { ExampleComponent } from './components/example/example.component';

import en_US from '../i18n/en-US';
import zh_ZH from '../i18n/zh-tw';
import zh_CN from '../i18n/zh-cn';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ExampleComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'angular-translate';

  constructor(private translate: TranslateService) {
    translate.setTranslation('en', en_US);
    translate.setTranslation('zh-tw', zh_ZH);
    translate.setTranslation('zh-cn', zh_CN);

    translate.setFallbackLang('en');
    translate.use('en');
  }
}
