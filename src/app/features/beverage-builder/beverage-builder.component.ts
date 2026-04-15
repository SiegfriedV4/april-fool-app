import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { BeverageService } from '../../core/services/beverage.service';
import { OrderService } from '../../core/services/order.service';
import { PrankService } from '../../core/services/prank.service';
import { RunAwayDirective } from '../../shared/directives/run-away.directive';
import { TemperatureDialComponent } from './temperature-dial/temperature-dial.component';
import { ComplexityMeterComponent } from './complexity-meter/complexity-meter.component';
import { IngredientSelectorComponent } from './ingredient-selector/ingredient-selector.component';

//  Main beverage builder UI.
@Component({
  selector: 'app-beverage-builder',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    RunAwayDirective,
    TemperatureDialComponent,
    ComplexityMeterComponent,
    IngredientSelectorComponent,
  ],
  templateUrl: './beverage-builder.component.html',
  styleUrl: './beverage-builder.component.scss',
})
export class BeverageBuilderComponent implements OnInit {

  protected readonly beverageService = inject(BeverageService);
  protected readonly orderService    = inject(OrderService);
  protected readonly prankService    = inject(PrankService);
  private   readonly router          = inject(Router);
  private   readonly activatedRoute  = inject(ActivatedRoute);
  private   readonly formBuilder     = inject(FormBuilder);

  /** viewChild() signal replacement for viewChild decorator. */
  protected readonly temperatureDialRef = viewChild(TemperatureDialComponent);
  /** viewChildren() signal all ingredient selector instances. */
  protected readonly ingredientSelectorRefs = viewChildren(IngredientSelectorComponent);

  /** Guard's passive-aggressive error message, passed via query param. */
  protected readonly errorMessage = signal<string>('');

  protected readonly beverageOrderForm = this.formBuilder.group({
    beverageName: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(60)]],
    specialNotes: [''],
  });

  ngOnInit(): void {
    // Read the error message injected by patienceGuard via query param
    const guardErrorMessage = this.activatedRoute.snapshot.queryParamMap.get('error') ?? '';
    this.errorMessage.set(guardErrorMessage);

    // Sync the special notes form field with the linkedSignal in the service.
    // When ingredients change, linkedSignal resets → the form field clears automatically.
    this.beverageOrderForm.get('specialNotes')?.valueChanges.subscribe(value => {
      if (value !== null && value !== undefined) {
        this.beverageService.updateSpecialNotes(value);
      }
    });
  }

  protected onTemperatureChanged(newTemperatureCelsius: number): void {
    this.beverageService.updateTemperature(newTemperatureCelsius);
  }

  protected onSubmitOrder(): void {
    if (this.beverageOrderForm.invalid) return;

    const beverageNameValue = this.beverageOrderForm.get('beverageName')?.value ?? '';
    this.beverageService.updateBeverageName(beverageNameValue);
    this.orderService.submitOrder();
    this.router.navigate(['/review']);
  }

  protected onIngredientRemoved(ingredientId: string): void {
    this.beverageService.removeIngredient(ingredientId);
  }

  protected isIngredientSelected(ingredientId: string): boolean {
    return this.beverageService.selectedIngredients().some(i => i.id === ingredientId);
  }
}
