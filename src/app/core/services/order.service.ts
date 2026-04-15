import { Injectable, computed, inject, signal } from '@angular/core';
import { BeverageService } from './beverage.service';
import { PrankService } from './prank.service';
import { BeverageOrder } from '../models/beverage.model';

type OrderFlowState = 'idle' | 'submitting' | 'review' | 'confirmed' | 'failed';

@Injectable({ providedIn: 'root' })
export class OrderService {

  private readonly beverageService = inject(BeverageService);
  private readonly prankService    = inject(PrankService);

  // Order flow 
  readonly currentOrderFlowState = signal<OrderFlowState>('idle');
  readonly lastSubmittedOrder    = signal<BeverageOrder | null>(null);
  readonly errorMessage          = signal<string>('');

  // The temperature shown on the receipt is a lie
  readonly receiptTemperatureCelsius = computed(() => {
    const actualTemperature = this.beverageService.targetTemperatureCelsius();
    return this.prankService.getLiedAboutTemperature(actualTemperature);
  });

  //The wrong beverage name shown at confirmation. Frozen at submission time.
  readonly wrongBeverageNameForConfirmation = signal<string>('');

  submitOrder(): void {
    this.beverageService.incrementOrderAttemptCount();
    this.currentOrderFlowState.set('submitting');

    const submittedOrder: BeverageOrder = {
      id: crypto.randomUUID(),
      name: this.beverageService.beverageName() || 'Unnamed Abomination',
      ingredients: [...this.beverageService.selectedIngredients()],
      temperature: this.beverageService.targetTemperatureCelsius(),
      specialNotes: this.beverageService.specialNotes(),
      placedAt: new Date(),
    };

    this.lastSubmittedOrder.set(submittedOrder);
    this.wrongBeverageNameForConfirmation.set(
      this.prankService.getWrongConfirmationBeverageName()
    );
    this.currentOrderFlowState.set('review');
  }

  confirmOrder(): void {
    this.prankService.startProgressBar();
    this.currentOrderFlowState.set('confirmed');
  }

  failOrder(reason: string): void {
    this.errorMessage.set(reason);
    this.currentOrderFlowState.set('failed');
  }

  resetToIdle(): void {
    this.currentOrderFlowState.set('idle');
    this.errorMessage.set('');
  }
}
