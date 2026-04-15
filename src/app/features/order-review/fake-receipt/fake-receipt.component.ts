import {
  ChangeDetectionStrategy,
  Component,
  contentChild,
  ElementRef,
  inject,
  input,
} from '@angular/core';
import { DatePipe } from '@angular/common';
import { BeverageOrder } from '../../../core/models/beverage.model';
import { ShuffleIngredientPipe } from '../../../shared/pipes/shuffle-ingredient.pipe';
import { OrderService } from '../../../core/services/order.service';

//Fake receipt card  uses ng-content for content projection.
@Component({
  selector: 'app-fake-receipt',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ShuffleIngredientPipe, DatePipe],
  templateUrl: './fake-receipt.component.html',
  styleUrl: './fake-receipt.component.scss',
})
export class FakeReceiptComponent {
  readonly beverageOrder = input.required<BeverageOrder>();

  protected readonly orderService = inject(OrderService);

  // contentChild() signal queries a named template ref in projected content. 
  protected readonly projectedFooterSlot = contentChild<ElementRef>('footerSlot');
}
