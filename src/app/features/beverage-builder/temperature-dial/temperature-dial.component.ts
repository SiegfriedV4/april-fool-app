import {
  ChangeDetectionStrategy,
  Component,
  model,
} from '@angular/core';

/** Temperature dial — uses model() for two-way signal binding between parent
 *  and child. The parent reads the same signal, the child writes it.
 *  Demonstrates: model(), two-way binding, standalone component. */
@Component({
  selector: 'app-temperature-dial',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './temperature-dial.component.html',
  styleUrl: './temperature-dial.component.scss',
})
export class TemperatureDialComponent {
  /** model() — two-way writable signal. Parent binds with [(temperatureCelsius)]. */
  readonly temperatureCelsius = model.required<number>();

  onSliderInput(domEvent: Event): void {
    const inputElement = domEvent.target as HTMLInputElement;
    this.temperatureCelsius.set(Number(inputElement.value));
  }
}
