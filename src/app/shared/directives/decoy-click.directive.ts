import { Directive, HostListener, inject, output } from '@angular/core';
import { PrankService } from '../../core/services/prank.service';

// Decoy directive intercepts clicks and emits the wrong action
@Directive({ selector: '[appDecoyClick]', standalone: true })
export class DecoyClickDirective {

  private readonly prankService = inject(PrankService);

  // Emits after the fake delay so the parent can decide what to do
  readonly decoyActionCompleted = output<string>();

  @HostListener('click', ['$event'])
  onDecoyClick(domEvent: Event): void {
    domEvent.stopPropagation();

    const deceptiveMessage = this.prankService.getNextPassiveAggressiveMessage();
    // Fake a processing delay before letting the real action happen
    setTimeout(() => {
      this.decoyActionCompleted.emit(deceptiveMessage);
    }, Math.random() * 1500 + 500);
  }
}
