import { Pipe, PipeTransform } from '@angular/core';

/** Maps each known ingredient name to a list of absurd synonyms.
 *  Open/Closed principle: add more synonyms without touching transform logic. */
const INGREDIENT_CHAOS_SYNONYMS: Record<string, string[]> = {
  'oat milk':                   ['grain liquid', 'oat water', 'definitely not milk', 'blended cereal tears'],
  'almond milk':                ['nut drippings', 'almond tears', 'tree sweat', 'almond milk'],
  'triple espresso shot':       ['bean juice ×3', 'dark elixir', 'Italian sadness', 'caffeinated despair'],
  'half-caf bean blend':        ['confused coffee', 'commitment-phobic brew', 'half-awake beans'],
  'lavender foam':              ['purple stuff', 'flower fluff', 'garden clippings foam', 'spa water froth'],
  'vanilla bean syrup':         ['sweet stick juice', 'pod drizzle', 'vanilla bean syrup'],
  'cardamom infusion':          ['spicy pod water', 'Scandinavian mystery spice', 'cardamom'],
  'ceylon cinnamon dust':       ['bark powder', 'tree dandruff', 'festive sawdust'],
  'rose water mist':            ['flower puddle', 'petal runoff', 'garden hose water (floral)'],
  'micro-batch cold brew':      ['fancy cold bean water', 'artisanal chilled darkness', 'expensive iced coffee'],
  'bovine collagen peptides':   ['cow glue', 'liquid youth (bovine)', 'mystery protein'],
  'activated charcoal':         ['burnt stuff', 'bbq dust', 'tooth-staining powder'],
};

/** Impure pipe (pure: false) — re-evaluates on EVERY change detection cycle.
 *  This causes ingredient names to flicker between synonyms continuously.
 *  The user will question their sanity. That's the point. */
@Pipe({ name: 'chaosName', standalone: true, pure: false })
export class ChaosNamePipe implements PipeTransform {
  transform(ingredientName: string): string {
    const lowerCaseName = ingredientName.toLowerCase();
    const synonymList   = INGREDIENT_CHAOS_SYNONYMS[lowerCaseName] ?? [ingredientName];
    const randomIndex   = Math.floor(Math.random() * synonymList.length);
    return synonymList[randomIndex];
  }
}
