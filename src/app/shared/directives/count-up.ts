import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';

/**
 * Counts the number inside a stat ("2+ years", "5") up from 0 the first time it scrolls into view.
 * Text without a number is left alone, and nothing animates for visitors who prefer reduced motion.
 */
@Directive({ selector: '[appCountUp]' })
export class CountUp {
  /** The final text, e.g. "2+ years". */
  readonly appCountUp = input.required<string>();

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const text = this.appCountUp();
      const match = /\d+/.exec(text);
      const motionOk = window.matchMedia?.('(prefers-reduced-motion: no-preference)').matches;
      if (!match || !motionOk || typeof IntersectionObserver === 'undefined') return;

      const target = Number(match[0]);
      const show = (n: number) => (el.textContent = text.replace(match[0], String(n)));
      let frame = 0;
      show(0);

      const observer = new IntersectionObserver(
        (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          observer.disconnect();
          const start = performance.now();
          const step = (now: number) => {
            const t = Math.min(1, (now - start) / 1200);
            show(Math.round(target * (1 - (1 - t) ** 3)));
            if (t < 1) frame = requestAnimationFrame(step);
          };
          frame = requestAnimationFrame(step);
        },
        { threshold: 0.6 },
      );
      observer.observe(el);

      destroyRef.onDestroy(() => {
        observer.disconnect();
        cancelAnimationFrame(frame);
      });
    });
  }
}
