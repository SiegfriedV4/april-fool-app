import {
  Directive,
  ElementRef,
  HostListener,
  OnDestroy,
  Renderer2,
  inject,
} from '@angular/core';

// Attribute directive makes any element physically flee the cursor on hover.
// After 5 escapes the button temporarily vanishes when clicked.

@Directive({ selector: '[appRunAway]', standalone: true })
export class RunAwayDirective implements OnDestroy {

  private readonly hostElement = inject(ElementRef<HTMLElement>);
  private readonly renderer    = inject(Renderer2);

  private escapeCount = 0;

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.escapeCount++;
    const horizontalJump = (Math.random() - 0.5) * 500;
    const verticalJump   = (Math.random() - 0.5) * 350;
    this.renderer.setStyle(
      this.hostElement.nativeElement,
      'transform',
      `translate(${horizontalJump}px, ${verticalJump}px)`
    );
    this.renderer.setStyle(
      this.hostElement.nativeElement,
      'transition',
      'transform 0.15s ease-out'
    );
  }

  @HostListener('click')
  onClick(): void {
    // After 5 escapes, clicking makes the button vanish briefly then reappear
    if (this.escapeCount >= 5) {
      this.renderer.setStyle(this.hostElement.nativeElement, 'opacity', '0');
      this.renderer.setStyle(this.hostElement.nativeElement, 'transform', 'translate(0,0)');
      setTimeout(() => {
        this.renderer.removeStyle(this.hostElement.nativeElement, 'opacity');
      }, 900);
    }
  }

  ngOnDestroy(): void {
    this.renderer.removeStyle(this.hostElement.nativeElement, 'transform');
    this.renderer.removeStyle(this.hostElement.nativeElement, 'transition');
  }
}
