import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PROFILE } from '../../../../core/data/profile.data';
import { DEMO_PROJECTS, PROJECTS } from '../../../../core/data/projects.data';
import { Stat } from '../../../../core/models/portfolio.models';
import { Icon } from '../../../../shared/components/icon/icon';
import { CountUp } from '../../../../shared/directives/count-up';
import { Reveal } from '../../../../shared/directives/reveal';

/** What the typewriter cycles through after "building …". Screen readers always hear the first one. */
const PHRASES = ['healthcare products', 'ASP.NET Core APIs', 'Angular front ends', 'patient-facing apps', 'clinical workflows'];

@Component({
  selector: 'app-hero',
  imports: [RouterLink, Icon, Reveal, CountUp],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.html',
})
export class Hero {
  protected readonly profile = PROFILE;
  protected readonly photoFailed = signal(false);

  protected readonly stack = ['Angular', 'AngularJS', 'TypeScript', 'ASP.NET Core Web API', 'C#', 'REST APIs'];

  protected readonly stats: Stat[] = [
    { value: PROFILE.experience, label: 'Professional experience' },
    { value: PROFILE.company, label: 'Current company' },
    { value: String(PROJECTS.length), label: 'Healthcare projects' },
    { value: String(DEMO_PROJECTS.length), label: 'Live prototypes' },
  ];

  protected readonly phrase = PHRASES[0];
  protected readonly typed = signal(PHRASES[0]);
  private timer?: ReturnType<typeof setTimeout>;

  constructor() {
    afterNextRender(() => {
      // Animate only when the browser reports no reduced-motion preference.
      if (window.matchMedia?.('(prefers-reduced-motion: no-preference)').matches) {
        this.type(0, PHRASES[0].length, false);
      }
    });
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  /** Typewriter: hold a phrase, delete it, then type the next one. */
  private type(index: number, length: number, deleting: boolean): void {
    const phrase = PHRASES[index];
    this.typed.set(phrase.slice(0, length));

    if (!deleting && length === phrase.length) {
      this.timer = setTimeout(() => this.type(index, length - 1, true), 2200);
    } else if (deleting && length === 0) {
      this.timer = setTimeout(() => this.type((index + 1) % PHRASES.length, 1, false), 350);
    } else {
      this.timer = setTimeout(() => this.type(index, length + (deleting ? -1 : 1), deleting), deleting ? 35 : 75);
    }
  }
}
