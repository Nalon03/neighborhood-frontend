import { Component, inject, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { RatingsService } from '../../services/ratings.service';
import { StarRating } from '../../models/rating.model';

@Component({
  selector: 'app-rate-worker',
  imports: [FormsModule, MatButtonModule, MatInputModule, MatFormFieldModule],
  templateUrl: './rate-worker.html',
  styleUrl: './rate-worker.scss',
})
export class RateWorker {
  readonly jobId = input.required<string>();
  readonly workerId = input.required<string>();
  readonly submitted = output<void>();

  protected selectedStars: StarRating = 5;
  protected comment = '';
  protected loading = false;

  protected readonly starValues: StarRating[] = [1, 2, 3, 4, 5];
  private readonly ratingsService = inject(RatingsService);

  async onSubmit(): Promise<void> {
    this.loading = true;
    await this.ratingsService.submitRating({
      jobId: this.jobId(),
      ratedUserId: this.workerId(),
      stars: this.selectedStars,
      comment: this.comment.trim() || undefined,
    });
    this.loading = false;
    this.submitted.emit();
  }
}
