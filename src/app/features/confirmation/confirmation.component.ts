import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { OrderService } from '../../core/services/order.service';
import { BeverageService } from '../../core/services/beverage.service';
import { EscapeButtonComponent } from './escape-button/escape-button.component';
import { ProgressBarComponent } from '../order-review/progress-bar/progress-bar.component';

// The final screen. Shows the wrong beverage. Spins. Lies.
@Component({
  selector: 'app-confirmation',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [EscapeButtonComponent, ProgressBarComponent],
  templateUrl: './confirmation.component.html',
  styleUrl: './confirmation.component.scss',
})
export class ConfirmationComponent implements OnInit {

  protected readonly orderService    = inject(OrderService);
  private   readonly beverageService = inject(BeverageService);
  private   readonly router          = inject(Router);

  protected readonly countdownSeconds = signal<number>(30);

  ngOnInit(): void {
    this.startCountdown();
  }

  protected onOrderAgain(): void {
    this.beverageService.resetOrder();
    this.orderService.resetToIdle();
    this.router.navigate(['/brew']);
  }

  private startCountdown(): void {
    const tick = () => {
      this.countdownSeconds.update(seconds => {
        if (seconds <= 1) {
          // Reset cruelly just as the user thinks their order is coming
          setTimeout(tick, 1000);
          return 30;
        }
        setTimeout(tick, 1000);
        return seconds - 1;
      });
    };
    setTimeout(tick, 1000);
  }
}
