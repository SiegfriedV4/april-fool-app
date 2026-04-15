import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
} from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { PrankService } from '../../../core/services/prank.service';

// Complexity meter — displays a spinning, meaningless score. css keyframes

@Component({
  selector: 'app-complexity-meter',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DecimalPipe],
  templateUrl: './complexity-meter.component.html',
  styleUrl: './complexity-meter.component.scss',
})
export class ComplexityMeterComponent {
  readonly complexityScore = input.required<number>();

  readonly prankService = inject(PrankService);
}
