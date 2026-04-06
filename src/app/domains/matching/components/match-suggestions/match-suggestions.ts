import { Component, OnInit, input, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatchingService } from '../../services/matching.service';
import { Match } from '../../models/match.model';
import { RatingStars } from '../../../../shared/components/rating-stars/rating-stars';
import { DistanceBadge } from '../../../../shared/components/distance-badge/distance-badge';
import { UserAvatar } from '../../../../shared/components/user-avatar/user-avatar';

@Component({
  selector: 'app-match-suggestions',
  imports: [
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    RatingStars,
    DistanceBadge,
    UserAvatar,
  ],
  templateUrl: './match-suggestions.html',
  styleUrl: './match-suggestions.scss',
})
export class MatchSuggestions implements OnInit {
  readonly jobId = input.required<string>();

  protected readonly matches = signal<Match[]>([]);
  protected readonly loading = signal(false);

  private readonly matchingService = inject(MatchingService);

  async ngOnInit(): Promise<void> {
    this.loading.set(true);
    try {
      const results = await this.matchingService.getMatchesForJob(this.jobId());
      this.matches.set(results);
    } finally {
      this.loading.set(false);
    }
  }
}
