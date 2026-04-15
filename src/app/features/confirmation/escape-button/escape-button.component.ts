import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';
import { RunAwayDirective } from '../../../shared/directives/run-away.directive';
import { JitterDirective } from '../../../shared/directives/jitter.directive';

/** Escape button — the final insult. It runs away AND jitters.
 *  Demonstrates: input() signal, output() signal, multiple directives stacked. */
@Component({
  selector: 'app-escape-button',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RunAwayDirective, JitterDirective],
  templateUrl: './escape-button.component.html',
  styleUrl: './escape-button.component.scss',
})
export class EscapeButtonComponent {
  readonly buttonLabel      = input<string>('Order Again');
  readonly orderAgainClicked = output<void>();
}
