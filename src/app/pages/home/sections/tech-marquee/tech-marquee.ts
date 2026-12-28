import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TECH_STACK } from '../../../../core/data/profile.data';

/** Endlessly scrolling ribbon of technologies. Pauses on hover; a static, wrapped list for reduced motion. */
@Component({
  selector: 'app-tech-marquee',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="marquee">
      <div class="marquee__track">
        <ul class="marquee__list" aria-label="Technologies I work with">
          @for (t of tech; track t) {
            <li>{{ t }}</li>
          }
        </ul>
        <!-- An identical second copy makes the loop seamless; screen readers skip it. -->
        <ul class="marquee__list" aria-hidden="true">
          @for (t of tech; track t) {
            <li>{{ t }}</li>
          }
        </ul>
      </div>
    </div>
  `,
})
export class TechMarquee {
  protected readonly tech = TECH_STACK;
}
