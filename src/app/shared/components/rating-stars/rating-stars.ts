import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-rating-stars',
  templateUrl: './rating-stars.html',
  styleUrl: './rating-stars.scss',
})
export class RatingStars {
  readonly stars = input.required<number>(); // 0–5
  readonly size = input<'sm' | 'md'>('md');

  readonly filled = computed(() => Math.round(Math.min(5, Math.max(0, this.stars()))));
  readonly empty = computed(() => 5 - this.filled());

  readonly filledArr = computed(() => Array(this.filled()).fill(0));
  readonly emptyArr = computed(() => Array(this.empty()).fill(0));
}
