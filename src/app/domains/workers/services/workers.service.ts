import { Injectable, inject } from '@angular/core';
import { WorkersStore } from '../store/workers.store';

@Injectable({ providedIn: 'root' })
export class WorkersService {
  private readonly store = inject(WorkersStore);

  readonly workers = this.store.workers;
  readonly availableWorkers = this.store.availableWorkers;
  readonly nearbyWorkers = this.store.nearbyWorkers;
  readonly topRatedWorkers = this.store.topRatedWorkers;
  readonly loading = this.store.loading;

  async loadWorkers(): Promise<void> {
    this.store.setLoading(true);
    this.store.setError(null);
    try {
      // TODO: fetch from Supabase, calculate distanceM client-side
    } finally {
      this.store.setLoading(false);
    }
  }

  async toggleAvailability(_workerId: string, _available: boolean): Promise<void> {
    this.store.setLoading(true);
    try {
      // TODO: update worker availability in Supabase
    } finally {
      this.store.setLoading(false);
    }
  }
}
