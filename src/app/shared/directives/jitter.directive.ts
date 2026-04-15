import {
  Directive,
  ElementRef,
  HostListener,
  OnDestroy,
  Renderer2,
  inject,
} from '@angular/core';

// Jitter directive shakes the host element randomly while the user hovers
@Directive({
  selector: '[appJitter]',
  standalone: true,
  host: { 'style': 'display: inline-block;' }
})
export class JitterDirective implements OnDestroy {

  private readonly hostElement = inject(ElementRef<HTMLElement>);
  private readonly renderer    = inject(Renderer2);

  private jitterIntervalId: ReturnType<typeof setInterval> | null = null;

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.startJitter();
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.stopJitter();
  }

  private startJitter(): void {
    this.jitterIntervalId = setInterval(() => {
      const smallHorizontalShift = (Math.random() - 0.5) * 8;
      const smallVerticalShift   = (Math.random() - 0.5) * 8;
      this.renderer.setStyle(
        this.hostElement.nativeElement,
        'transform',
        `translate(${smallHorizontalShift}px, ${smallVerticalShift}px)`
      );
    }, 60);
  }

  private stopJitter(): void {
    if (this.jitterIntervalId !== null) {
      clearInterval(this.jitterIntervalId);
      this.jitterIntervalId = null;
    }
    this.renderer.removeStyle(this.hostElement.nativeElement, 'transform');
  }

  ngOnDestroy(): void {
    this.stopJitter();
  }
}
