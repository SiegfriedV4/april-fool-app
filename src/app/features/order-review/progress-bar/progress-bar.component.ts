import {
  ChangeDetectionStrategy,
  Component,
  inject,
} from '@angular/core';
import { PrankService } from '../../../core/services/prank.service';

/** Progress bar that asymptotically reaches 99% then resets to 60%.
 *  Demonstrates: inject(), computed signal, standalone component, animations via CSS. */
@Component({
  selector: 'app-progress-bar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './progress-bar.component.html',
  styleUrl: './progress-bar.component.scss',
})
export class ProgressBarComponent {
  protected readonly prankService = inject(PrankService);
}
