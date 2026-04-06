import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatIconModule } from '@angular/material/icon';
import { JobsService } from '../../services/jobs.service';
import { JobsStore } from '../../store/jobs.store';
import { JobCategory, JobUrgency } from '../../models/job.model';

@Component({
  selector: 'app-job-post',
  imports: [
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatButtonToggleModule,
    MatIconModule,
  ],
  templateUrl: './job-post.html',
  styleUrl: './job-post.scss',
})
export class JobPost {
  protected title = '';
  protected description = '';
  protected category: JobCategory = 'laundry';
  protected price = 50;
  protected urgency: JobUrgency = 'normal';

  protected readonly categories: { value: JobCategory; label: string }[] = [
    { value: 'laundry', label: 'Laundry' },
    { value: 'cleaning', label: 'Cleaning' },
    { value: 'errands', label: 'Errands' },
    { value: 'carrying', label: 'Carrying / Moving' },
    { value: 'repairs', label: 'Repairs' },
    { value: 'cooking', label: 'Cooking' },
    { value: 'other', label: 'Other' },
  ];

  protected readonly jobsService = inject(JobsService);
  protected readonly jobsStore = inject(JobsStore);
  private readonly router = inject(Router);

  async onSubmit(): Promise<void> {
    await this.jobsService.postJob({
      title: this.title,
      description: this.description,
      category: this.category,
      price: this.price,
      urgency: this.urgency,
      location: { lat: 0, lng: 0 }, // TODO: capture from device GPS
    });

    if (!this.jobsStore.error()) {
      this.router.navigate(['/jobs']);
    }
  }
}
