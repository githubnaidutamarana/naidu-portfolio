import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CODE_SAMPLES, EXPERTISE } from '../../../../core/data/profile.data';
import { Icon } from '../../../../shared/components/icon/icon';
import { IconName } from '../../../../shared/components/icon/icons';
import { SectionHeading } from '../../../../shared/components/section-heading/section-heading';
import { Reveal } from '../../../../shared/directives/reveal';
import { Spotlight } from '../../../../shared/directives/spotlight';
import { highlight } from '../../../../shared/utils/highlight';

/** Tokenized once — the samples are static. */
const SAMPLES = CODE_SAMPLES.map((s) => ({ ...s, tokens: highlight(s.code) }));

@Component({
  selector: 'app-technical-expertise',
  imports: [Icon, Reveal, SectionHeading, Spotlight],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section" id="expertise">
      <div class="container">
        <app-section-heading
          eyebrow="Technical expertise"
          title="More than UI — the data layer behind every screen"
          lead="My work covers the full path from a component to the API and back: REST APIs I build in ASP.NET Core, the HTTP calls that reach them, and the data binding that puts the response on screen." />

        <div class="card flow" appReveal>
          <div class="flow__panel">
            <p class="flow__label">Request lifecycle</p>
            <ol class="flow__steps">
              @for (s of flow; track s.title) {
                <li class="flow__step">
                  <span class="icon-tile"><app-icon [name]="s.icon" /></span>
                  <strong>{{ s.title }}</strong>
                  <small>{{ s.detail }}</small>
                </li>
              }
            </ol>
          </div>

          <figure class="code-figure" aria-label="Illustrative code: an ASP.NET Core API and the AngularJS client that calls it">
            <figcaption class="code-figure__bar">
              <span class="code-figure__dots" aria-hidden="true"><i></i><i></i><i></i></span>
              <span class="code-tabs" role="group" aria-label="Code sample">
                @for (s of samples; track s.file; let i = $index) {
                  <button type="button" class="code-tab" [class.is-active]="active() === i"
                          [attr.aria-pressed]="active() === i" [title]="s.file" (click)="active.set(i)">
                    <span class="code-tab__dot code-tab__dot--{{ s.lang }}" aria-hidden="true"></span>{{ s.label }}
                  </button>
                }
              </span>
              <span class="code-figure__note">Illustrative</span>
            </figcaption>
            <!-- Both samples share one grid cell, so the window is always as tall as the longer one. -->
            <div class="code-panels">
              @for (s of samples; track s.file; let i = $index) {
                <pre class="code" [class.is-active]="active() === i"><code>@for (t of s.tokens; track $index) {<span [class]="t.type">{{ t.text }}</span>}</code></pre>
              }
            </div>
          </figure>
        </div>

        <div class="expertise-grid">
          @for (e of items; track e.title; let i = $index) {
            <article class="card expertise-card" [appReveal]="i * 60" appSpotlight>
              <span class="icon-tile icon-tile--teal"><app-icon [name]="e.icon" /></span>
              <h3>{{ e.title }}</h3>
              <p>{{ e.description }}</p>
              <ul class="ticks ticks--compact">
                @for (pt of e.points; track pt) {
                  <li>{{ pt }}</li>
                }
              </ul>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class TechnicalExpertise {
  protected readonly items = EXPERTISE;
  protected readonly samples = SAMPLES;
  protected readonly active = signal(0);
  protected readonly flow: { icon: IconName; title: string; detail: string }[] = [
    { icon: 'layout', title: 'Component / view', detail: 'Angular · AngularJS' },
    { icon: 'code', title: 'Service layer', detail: 'HttpClient · $http' },
    { icon: 'server', title: 'ASP.NET Core Web API', detail: 'REST · C# · SQL' },
    { icon: 'database', title: 'Response → UI', detail: 'Data binding · state' },
  ];
}
