import { Ingredient } from './ingredient.model';

export interface BeverageOrder {
  readonly id: string;
  readonly name: string;
  readonly ingredients: readonly Ingredient[];
  readonly temperature: number;
  readonly specialNotes: string;
  readonly placedAt: Date;
}

export interface FakeOrderStatus {
  readonly label: string;
  readonly isFinallyDone: boolean;
}

export const FAKE_ORDER_STATUSES: readonly FakeOrderStatus[] = [
  { label: 'Grinding beans...',                    isFinallyDone: false },
  { label: 'Re-grinding beans (first grind wrong)', isFinallyDone: false },
  { label: 'Sourcing your oat milk from a farm...', isFinallyDone: false },
  { label: 'Arguing with the lavender about foam...',isFinallyDone: false },
  { label: 'Measuring temperature to 0.001°C...',  isFinallyDone: false },
  { label: 'Almost there... re-measuring...',       isFinallyDone: false },
  { label: 'Your order is ready!',                  isFinallyDone: true  },
];

/** Completely different beverage shown on the confirmation screen. */
export const WRONG_CONFIRMATION_BEVERAGES: readonly string[] = [
  'One Lukewarm Tap Water',
  'A Plain Black Coffee (no customisations)',
  'Ice Water with Ice Removed',
  'Decaf Decaf (doubly decaffeinated)',
  'Grande Nothing Frappuccino',
  'Unseasoned Oat Slurry',
];
