import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { OrderService } from '../../core/services/order.service';
import { FakeReceiptComponent } from './fake-receipt/fake-receipt.component';
import { ProgressBarComponent } from './progress-bar/progress-bar.component';
import { RunAwayDirective } from '../../shared/directives/run-away.directive';

// Order review screen
@Component({
  selector: 'app-order-review',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FakeReceiptComponent, ProgressBarComponent, RunAwayDirective],
  templateUrl: './order-review.component.html',
  styleUrl: './order-review.component.scss',
})
export class OrderReviewComponent {
  protected readonly orderService = inject(OrderService);
  private   readonly router       = inject(Router);

  protected readonly isConfirming = signal<boolean>(false);

  protected onConfirmOrder(): void {
    this.isConfirming.set(true);
    this.orderService.confirmOrder();
    // Navigate to confirmation after a deliberately long processing delay
    setTimeout(() => {
      this.router.navigate(['/confirmed']);
    }, 6000);
  }

  protected onGoBack(): void {
    this.router.navigate(['/brew']);
  }
}
