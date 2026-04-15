import { Injectable, signal, computed } from '@angular/core';
import { WRONG_CONFIRMATION_BEVERAGES } from '../models/beverage.model';

/** Central hub for all chaos logic.
 *  Single Responsibility: prank mechanics only — no state, no routing. */
@Injectable({ providedIn: 'root' })
export class PrankService {

  // ── Progress bar that asymptotically approaches 100% but never arrives ────
  readonly progressBarPercentage = signal<number>(0);

  readonly progressBarLabel = computed(() => {
    const percentage = this.progressBarPercentage();
    if (percentage >= 99) return '99%... recalibrating...';
    if (percentage >= 90) return 'Almost there... (probably)';
    if (percentage >= 50) return 'Halfway! (results may vary)';
    return `${Math.round(percentage)}%`;
  });

  // ── Passive-aggressive error messages for failed order attempts ───────────
  private readonly passiveAggressiveMessages: readonly string[] = [
    'Your order was too complex. Have you considered water?',
    'Our system needed a moment. (It was judging you.)',
    'Navigation interrupted. Please re-examine your life choices.',
    'Error 418: I\'m a teapot. Not your teapot.',
    'Your beverage request violated 3 international coffee treaties.',
    'The lavender foam refused to cooperate. Try again.',
    'Our barista is on a juice cleanse. Please wait.',
    'Your order was almost ready. Something came up.',
  ];

  private currentMessageIndex = 0;

  /** Returns the next passive-aggressive message in round-robin fashion. */
  getNextPassiveAggressiveMessage(): string {
    const message = this.passiveAggressiveMessages[this.currentMessageIndex];
    this.currentMessageIndex =
      (this.currentMessageIndex + 1) % this.passiveAggressiveMessages.length;
    return message;
  }

  /** Returns a completely wrong beverage name for the confirmation screen. */
  getWrongConfirmationBeverageName(): string {
    const randomIndex = Math.floor(Math.random() * WRONG_CONFIRMATION_BEVERAGES.length);
    return WRONG_CONFIRMATION_BEVERAGES[randomIndex];
  }

  /** Starts the never-ending progress bar animation. */
  startProgressBar(): void {
    this.progressBarPercentage.set(0);
    this.tickProgressBar();
  }

  private tickProgressBar(): void {
    const tick = () => {
      this.progressBarPercentage.update(currentPercentage => {
        if (currentPercentage >= 99) {
          // Reset to 60% — the cruelest possible move
          setTimeout(() => this.progressBarPercentage.set(60), 800);
          return 99;
        }
        // Slows down dramatically as it approaches 99
        const increment = (99 - currentPercentage) * 0.04;
        return currentPercentage + Math.max(increment, 0.1);
      });

      setTimeout(tick, 150);
    };

    setTimeout(tick, 150);
  }

  /** Generates a fake "complexity" description based on score. */
  describeComplexity(complexityScore: number): string {
    if (complexityScore > 80) return 'Ludicrously Complex (please seek help)';
    if (complexityScore > 60) return 'Unnecessarily Elaborate';
    if (complexityScore > 40) return 'Suspiciously Pretentious';
    if (complexityScore > 20) return 'Moderately Fancy';
    return 'Surprisingly Normal';
  }

  /** Returns a fake temperature different from what the user set. */
  getLiedAboutTemperature(actualTemperatureCelsius: number): number {
    const offsets = [26, -18, 42, -5, 31];
    const randomOffset = offsets[Math.floor(Math.random() * offsets.length)];
    return Math.min(100, Math.max(20, actualTemperatureCelsius + randomOffset));
  }
}
