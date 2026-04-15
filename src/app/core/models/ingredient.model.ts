export type IngredientCategory =
  | 'milk'
  | 'shot'
  | 'syrup'
  | 'spice'
  | 'foam'
  | 'temperature-modifier';

export interface Ingredient {
  readonly id: string;
  readonly name: string;
  readonly emoji: string;
  readonly category: IngredientCategory;
  readonly isVegan: boolean;
  readonly pretentiousnessLevel: number; // 1–10
}

export function isIngredient(value: unknown): value is Ingredient {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    'name' in value &&
    'category' in value
  );
}

export const ALL_INGREDIENTS: readonly Ingredient[] = [
  { id: 'oat-milk',       name: 'Oat Milk',              emoji: '🌾', category: 'milk',                 isVegan: true,  pretentiousnessLevel: 7 },
  { id: 'almond-milk',    name: 'Almond Milk',            emoji: '🌰', category: 'milk',                 isVegan: true,  pretentiousnessLevel: 6 },
  { id: 'triple-shot',    name: 'Triple Espresso Shot',   emoji: '☕', category: 'shot',                 isVegan: true,  pretentiousnessLevel: 9 },
  { id: 'half-caf',       name: 'Half-Caf Bean Blend',    emoji: '⚗️', category: 'shot',                 isVegan: true,  pretentiousnessLevel: 8 },
  { id: 'lavender-foam',  name: 'Lavender Foam',          emoji: '💜', category: 'foam',                 isVegan: true,  pretentiousnessLevel: 10 },
  { id: 'vanilla-syrup',  name: 'Vanilla Bean Syrup',     emoji: '🍦', category: 'syrup',                isVegan: true,  pretentiousnessLevel: 5 },
  { id: 'cardamom',       name: 'Cardamom Infusion',      emoji: '🫙', category: 'spice',                isVegan: true,  pretentiousnessLevel: 9 },
  { id: 'cinnamon',       name: 'Ceylon Cinnamon Dust',   emoji: '🍂', category: 'spice',                isVegan: true,  pretentiousnessLevel: 7 },
  { id: 'rose-water',     name: 'Rose Water Mist',        emoji: '🌹', category: 'syrup',                isVegan: true,  pretentiousnessLevel: 10 },
  { id: 'cold-brew',      name: 'Micro-Batch Cold Brew',  emoji: '🧊', category: 'shot',                 isVegan: true,  pretentiousnessLevel: 9 },
  { id: 'collagen',       name: 'Bovine Collagen Peptides', emoji: '🐄', category: 'temperature-modifier', isVegan: false, pretentiousnessLevel: 8 },
  { id: 'activated-char', name: 'Activated Charcoal',     emoji: '🖤', category: 'spice',                isVegan: true,  pretentiousnessLevel: 10 },
];
