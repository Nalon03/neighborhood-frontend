import { Component, OnInit, input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { JobsService } from '../../services/jobs.service';
import { JobsStore } from '../../store/jobs.store';
import { MatchingService } from '../../../matching/services/matching.service';
import { MatchSuggestions } from '../../../matching/components/match-suggestions/match-suggestions';

@Component({
  selector: 'app-job-detail',
  imports: [
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatProgressSpinnerModule,
    MatchSuggestions,
  ],
  templateUrl: './job-detail.html',
  styleUrl: './job-detail.scss',
})
export class JobDetail implements OnInit {
  /** Route param :id bound via withComponentInputBinding() */
  readonly id = input.required<string>();

  protected readonly jobsService = inject(JobsService);
  protected readonly jobsStore = inject(JobsStore);
  protected readonly matchingService = inject(MatchingService);

  ngOnInit(): void {
    // TODO: load job by id if not already in store
  }
}
