import { TestBed } from '@angular/core/testing';
import { Router, provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { PROJECTS } from './core/data/projects.data';

describe('Portfolio', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes, withComponentInputBinding())] });
  });

  it('renders the hero on the home page', async () => {
    const harness = await RouterTestingHarness.create('/');
    const el = harness.routeNativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('Naidu Tamarana');
    expect(el.querySelectorAll('app-project-card').length).toBe(PROJECTS.length);
  });

  it('offers the resume PDF as a download in the hero and contact section', async () => {
    const harness = await RouterTestingHarness.create('/');
    const links = (harness.routeNativeElement as HTMLElement).querySelectorAll<HTMLAnchorElement>('a[download]');
    expect(links.length).toBe(2);
    for (const link of links) {
      expect(link.getAttribute('href')).toBe('Naidu_Tamarana_Resume.pdf');
      expect(link.getAttribute('download')).toBe('Naidu_Tamarana_Resume.pdf');
    }
  });

  it('switches between the API and client code samples', async () => {
    const harness = await RouterTestingHarness.create('/');
    const el = harness.routeNativeElement as HTMLElement;
    const tabs = el.querySelectorAll<HTMLButtonElement>('.code-tab');
    expect(tabs.length).toBe(2);
    expect(el.querySelector('.code.is-active')?.textContent).toContain('public class VisitsController');

    tabs[1].click();
    harness.detectChanges();
    expect(el.querySelector('.code.is-active')?.textContent).toContain("app.factory('PatientService'");
    expect(tabs[1].getAttribute('aria-pressed')).toBe('true');
    expect(tabs[0].getAttribute('aria-pressed')).toBe('false');
  });

  it('renders a project case study', async () => {
    const harness = await RouterTestingHarness.create('/projects/bill-pay');
    const el = harness.routeNativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('Bill Pay');
  });

  it('redirects the old ophthalmology case study URL to the new one', async () => {
    const harness = await RouterTestingHarness.create('/projects/ehr-emr-asc-modernization');
    expect(TestBed.inject(Router).url).toBe('/projects/ophthalmology-platform');
    const el = harness.routeNativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('Ophthalmology');
  });

  it('has unique slugs and complete demo data', () => {
    expect(new Set(PROJECTS.map((p) => p.slug)).size).toBe(PROJECTS.length);
    for (const p of PROJECTS.filter((x) => x.demo)) {
      expect(p.demo!.url).toMatch(/^prototypes\/.+\.html$/);
      expect(p.demo!.screens.length).toBeGreaterThan(0);
    }
  });
});
