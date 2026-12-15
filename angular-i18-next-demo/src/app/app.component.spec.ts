import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app.component';
import { provideMockI18Next } from '../testing/i18next-testing';

describe('AppComponent', () => {
  let fixture: ComponentFixture<AppComponent>;
  let component: AppComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [
        provideRouter([]),
        provideMockI18Next()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the app', () => {
    expect(component).toBeTruthy();
  });

  it(`should have as title 'angular-i18-next-demo'`, () => {
    expect(component.title).toEqual('angular-i18-next-demo');
  });

  it('should render header language component', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('header-language')).toBeTruthy();
  });

  it('should render translated message heading', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const h1 = compiled.querySelector('h1');
    expect(h1).toBeTruthy();
    expect(h1?.textContent).toContain('Welcome to PhraseApp i18next!');
  });

  it('should render documentation links', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const links = compiled.querySelectorAll('ul li a');
    expect(links.length).toBe(3);
    expect(links[0].getAttribute('href')).toBe('https://angular.dev/overview');
    expect(links[1].getAttribute('href')).toBe('https://angular.dev/tools/cli');
    expect(links[2].getAttribute('href')).toBe('https://blog.angular.dev/');
  });
});
