import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { WorkersService } from '../../services/workers.service';
import { RatingStars } from '../../../../shared/components/rating-stars/rating-stars';
import { DistanceBadge } from '../../../../shared/components/distance-badge/distance-badge';
import { SkillChip } from '../../../../shared/components/skill-chip/skill-chip';
import { UserAvatar } from '../../../../shared/components/user-avatar/user-avatar';

@Component({
  selector: 'app-worker-list',
  imports: [
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    RatingStars,
    DistanceBadge,
    SkillChip,
    UserAvatar,
  ],
  templateUrl: './worker-list.html',
  styleUrl: './worker-list.scss',
})
export class WorkerList implements OnInit {
  protected readonly workersService = inject(WorkersService);

  ngOnInit(): void {
    this.workersService.loadWorkers();
  }
}
