import { Component, OnInit, input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { WorkersService } from '../../services/workers.service';
import { WorkersStore } from '../../store/workers.store';
import { RatingStars } from '../../../../shared/components/rating-stars/rating-stars';
import { SkillChip } from '../../../../shared/components/skill-chip/skill-chip';
import { UserAvatar } from '../../../../shared/components/user-avatar/user-avatar';

@Component({
  selector: 'app-worker-profile',
  imports: [
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    RatingStars,
    SkillChip,
    UserAvatar,
  ],
  templateUrl: './worker-profile.html',
  styleUrl: './worker-profile.scss',
})
export class WorkerProfile implements OnInit {
  readonly id = input.required<string>();

  protected readonly workersService = inject(WorkersService);
  protected readonly workersStore = inject(WorkersStore);

  ngOnInit(): void {
    // TODO: load worker by id if not in store
  }
}
