import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeaderComponent } from './header.component';
import { I18NEXT_SERVICE, ITranslationService } from 'angular-i18next';
import { provideMockI18Next } from '../../testing/i18next-testing';

describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;
  let translationService: ITranslationService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderComponent],
      providers: [
        provideMockI18Next()
      ]
    }).compileComponents();

    translationService = TestBed.inject(I18NEXT_SERVICE);
    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the header component', () => {
    expect(component).toBeTruthy();
  });

  it('should have default languages', () => {
    expect(component.languages).toEqual(['en', 'el']);
  });

  it('should render language select options with translated names', () => {
    const select = fixture.nativeElement.querySelector('select');
    expect(select).toBeTruthy();
    const options = fixture.nativeElement.querySelectorAll('option');
    expect(options.length).toBe(2);
    expect(options[0].value).toBe('en');
    expect(options[1].value).toBe('el');
  });

  it('should change language and trigger reload when changeLanguage is called', async () => {
    const reloadSpy = vi.spyOn(component, 'reloadPage').mockImplementation(() => {});

    await component.changeLanguage('el');

    expect(component.language).toBe('el');
    expect(translationService.changeLanguage).toHaveBeenCalledWith('el');
    expect(reloadSpy).toHaveBeenCalled();
  });

  it('should handle onLanguageSelect event', () => {
    vi.spyOn(component, 'reloadPage').mockImplementation(() => {});
    const changeSpy = vi.spyOn(component, 'changeLanguage');
    const select = fixture.nativeElement.querySelector('select');
    select.value = 'el';
    select.dispatchEvent(new Event('change'));

    expect(changeSpy).toHaveBeenCalledWith('el');
  });

  it('should not reload if same language is selected', () => {
    const reloadSpy = vi.spyOn(component, 'reloadPage').mockImplementation(() => {});

    component.changeLanguage('en');

    expect(reloadSpy).not.toHaveBeenCalled();
  });
});
