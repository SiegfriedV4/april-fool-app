import { Pipe, PipeTransform } from '@angular/core';
import { Ingredient } from '../../core/models/ingredient.model';

/** Pure pipe — transforms an ingredient list by shuffling it.
 *  Pure: only re-evaluates when the reference changes (unlike ChaosNamePipe).
 *  Used on the fake receipt to reorder what the user selected. */
@Pipe({ name: 'shuffleIngredient', standalone: true, pure: true })
export class ShuffleIngredientPipe implements PipeTransform {
  transform(ingredients: readonly Ingredient[]): readonly Ingredient[] {
    return [...ingredients].sort(() => Math.random() - 0.5);
  }
}
