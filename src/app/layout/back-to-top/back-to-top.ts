import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Icon } from '../../shared/components/icon/icon';

/** Floating button that appears once the visitor has scrolled past the first screen. */
@Component({
  selector: 'app-back-to-top',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(window:scroll)': 'onScroll()' },
  template: `
    <button class="to-top" type="button" aria-label="Back to top" [class.is-visible]="visible()"
            [inert]="!visible()" (click)="toTop()">
      <app-icon name="arrow-up" [size]="18" />
    </button>
  `,
})
export class BackToTop {
  protected readonly visible = signal(false);

  protected onScroll(): void {
    this.visible.set(window.scrollY > 600);
  }

  /** No explicit `behavior`: the CSS scroll-behavior applies, which turns smooth scrolling off for reduced motion. */
  protected toTop(): void {
    window.scrollTo({ top: 0 });
  }
}
