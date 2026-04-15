import { Injectable, computed, effect, linkedSignal, signal } from '@angular/core';
import { ALL_INGREDIENTS, Ingredient } from '../models/ingredient.model';

@Injectable({ providedIn: 'root' })
export class BeverageService {

  // Writable signals to hold the stae fo beverage
  readonly selectedIngredients = signal<Ingredient[]>([]);
  readonly targetTemperatureCelsius = signal<number>(68);
  readonly beverageName = signal<string>('');
  readonly orderAttemptCount = signal<number>(0);

  // linkedSignalbresets special notes every time ingredients change to annoy user.
  readonly specialNotes = linkedSignal<Ingredient[], string>({
    source: this.selectedIngredients,
    computation: () => ''
  });

  // derived values thats auto-updated 
  readonly pretentiousnessScore = computed(() =>
    this.selectedIngredients().reduce(
      (total, ingredient) => total + ingredient.pretentiousnessLevel,
      0
    )
  );

  /* Complexity is a made-up metric that combines number of ingredients and target temperature. Higher is more complex. */
  readonly complexityScore = computed(() => 
    this.selectedIngredients().length * 7 + this.targetTemperatureCelsius() / 10
  );

  /* True when the user has ≥3 ingredients AND fewer than 99 failed attempts*/
  readonly isOrderable = computed(() =>
    this.selectedIngredients().length >= 3 &&
    this.orderAttemptCount() < 99
  );

  readonly allAvailableIngredients = ALL_INGREDIENTS;

  constructor() {
    // Side-effect to randomly shuffles selected ingredients every 2s 5s.
    // The user spent time arranging them just right. Too bad.
    effect(() => {
      const currentIngredients = this.selectedIngredients();
      if (currentIngredients.length > 1) {
        setTimeout(() => {
          this.selectedIngredients.update(list =>
            [...list].sort(() => Math.random() - 0.5)
          );
        }, Math.random() * 3000 + 2000);
      }
    });
  }

  addIngredient(ingredient: Ingredient): void {
    const alreadySelected = this.selectedIngredients().some(i => i.id === ingredient.id);
    if (!alreadySelected) {
      this.selectedIngredients.update(list => [...list, ingredient]);
    }
  }

  removeIngredient(ingredientId: string): void {
    this.selectedIngredients.update(list =>
      list.filter(ingredient => ingredient.id !== ingredientId)
    );
  }

  updateBeverageName(name: string): void {
    this.beverageName.set(name);
  }

  updateTemperature(temperatureCelsius: number): void {
    this.targetTemperatureCelsius.set(temperatureCelsius);
  }

  updateSpecialNotes(notes: string): void {
    this.specialNotes.set(notes);
  }

  incrementOrderAttemptCount(): void {
    this.orderAttemptCount.update(count => count + 1);
  }

  resetOrder(): void {
    this.selectedIngredients.set([]);
    this.targetTemperatureCelsius.set(68);
    this.beverageName.set('');
    this.orderAttemptCount.set(0);
  }
}
