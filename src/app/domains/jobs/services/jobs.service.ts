import { Injectable, inject } from '@angular/core';
import { JobsStore } from '../store/jobs.store';
import { CreateJobRequest } from '../models/job.model';

@Injectable({ providedIn: 'root' })
export class JobsService {
  private readonly store = inject(JobsStore);

  readonly jobs = this.store.jobs;
  readonly openJobs = this.store.openJobs;
  readonly nearbyJobs = this.store.nearbyJobs;
  readonly urgentJobs = this.store.urgentJobs;
  readonly loading = this.store.loading;
  readonly error = this.store.error;

  async loadJobs(): Promise<void> {
    this.store.setLoading(true);
    this.store.setError(null);
    try {
      // TODO: fetch from Supabase, calculate distanceM client-side
    } finally {
      this.store.setLoading(false);
    }
  }

  async postJob(_request: CreateJobRequest): Promise<void> {
    this.store.setLoading(true);
    this.store.setError(null);
    try {
      // TODO: insert into Supabase jobs table
    } finally {
      this.store.setLoading(false);
    }
  }

  async assignWorker(_jobId: string, _workerId: string): Promise<void> {
    this.store.setLoading(true);
    try {
      // TODO: update job status → 'assigned' in Supabase
    } finally {
      this.store.setLoading(false);
    }
  }

  async completeJob(_jobId: string): Promise<void> {
    this.store.setLoading(true);
    try {
      // TODO: update job status → 'completed' in Supabase
    } finally {
      this.store.setLoading(false);
    }
  }
}
