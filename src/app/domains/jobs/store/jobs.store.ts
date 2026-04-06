import { Injectable, computed, signal } from '@angular/core';
import { Job } from '../models/job.model';

@Injectable({ providedIn: 'root' })
export class JobsStore {
  private readonly _jobs = signal<Job[]>([]);
  private readonly _selectedJob = signal<Job | null>(null);
  private readonly _loading = signal(false);
  private readonly _error = signal<string | null>(null);

  readonly jobs = this._jobs.asReadonly();
  readonly selectedJob = this._selectedJob.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();

  readonly openJobs = computed(() => this._jobs().filter(j => j.status === 'open'));

  readonly nearbyJobs = computed(() =>
    this._jobs().filter(j => j.distanceM !== undefined && j.distanceM <= 500),
  );

  readonly urgentJobs = computed(() =>
    this._jobs().filter(j => j.urgency === 'urgent' && j.status === 'open'),
  );

  setJobs(jobs: Job[]): void {
    this._jobs.set(jobs);
  }

  selectJob(job: Job | null): void {
    this._selectedJob.set(job);
  }

  addJob(job: Job): void {
    this._jobs.update(jobs => [job, ...jobs]);
  }

  updateJob(updated: Job): void {
    this._jobs.update(jobs => jobs.map(j => (j.id === updated.id ? updated : j)));
  }

  setLoading(loading: boolean): void {
    this._loading.set(loading);
  }

  setError(error: string | null): void {
    this._error.set(error);
  }
}
