import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateService, TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslatePipe],
  templateUrl: './example.component.html',
  styleUrls: ['./example.component.scss']
})
export class ExampleComponent {
  param = { value: 'Robby' };
  optsDefault = 'en';
  opts = [
    {
      value: 'en',
      translate: 'lang.en',
    },
    {
      value: 'zh-tw',
      translate: 'lang.zh-tw',
    },
    {
      value: 'zh-cn',
      translate: 'lang.zh-cn',
    }
  ];

  constructor(private translate: TranslateService) { }

  changeLocale(e: any) {
    const val = e?.target?.value || this.optsDefault;
    const lang = val.includes(' ') ? val.split(' ')[1] : val;
    this.translate.use(lang);
  }
}
