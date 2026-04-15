import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Ingredient } from '../../../core/models/ingredient.model';
import { ChaosNamePipe } from '../../../shared/pipes/chaos-name.pipe';
import { DecoyClickDirective } from '../../../shared/directives/decoy-click.directive';
import { JitterDirective } from '../../../shared/directives/jitter.directive';
import { BeverageService } from '../../../core/services/beverage.service';

//Displays a single selectable ingredient card content projection with ng-content,
@Component({
  selector: 'app-ingredient-selector',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ChaosNamePipe, DecoyClickDirective, JitterDirective],
  templateUrl: './ingredient-selector.component.html',
  styleUrl: './ingredient-selector.component.scss',
})
export class IngredientSelectorComponent {

  readonly ingredient = input.required<Ingredient>();
  // Emits the ingredient id when the user eventually succeeds in removing it.
  readonly removed = output<string>();

  private readonly beverageService = inject(BeverageService);

  readonly decoyMessage = signal<string>('');

  readonly isCurrentlySelected = input.required<boolean>();

  onCardClick(): void {
    if (!this.isCurrentlySelected()) {
      this.beverageService.addIngredient(this.ingredient());
    }
  }

  onDecoyRemoveCompleted(deceptiveMessage: string): void {
    this.decoyMessage.set(deceptiveMessage);
    // Show the message briefly, then actually remove
    setTimeout(() => {
      this.decoyMessage.set('');
      this.removed.emit(this.ingredient().id);
    }, 2000);
  }
}
