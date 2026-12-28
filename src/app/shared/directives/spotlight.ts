import { DestroyRef, Directive, ElementRef, afterNextRender, inject } from '@angular/core';

/**
 * Soft accent glow that follows the pointer across a card (styled by `.spotlight`).
 * Desktop pointers only. Native listeners, so pointer movement never triggers change detection.
 */
@Directive({
  selector: '[appSpotlight]',
  host: { class: 'spotlight' },
})
export class Spotlight {
  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (!window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) return;

      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
      };
      const leave = () => {
        el.style.removeProperty('--mx');
        el.style.removeProperty('--my');
      };

      el.addEventListener('pointermove', move, { passive: true });
      el.addEventListener('pointerleave', leave);
      destroyRef.onDestroy(() => {
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerleave', leave);
      });
    });
  }
}
