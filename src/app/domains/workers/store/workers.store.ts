import { Injectable, computed, signal } from '@angular/core';
import { Worker } from '../models/worker.model';

@Injectable({ providedIn: 'root' })
export class WorkersStore {
  private readonly _workers = signal<Worker[]>([]);
  private readonly _selectedWorker = signal<Worker | null>(null);
  private readonly _loading = signal(false);
  private readonly _error = signal<string | null>(null);

  readonly workers = this._workers.asReadonly();
  readonly selectedWorker = this._selectedWorker.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();

  readonly availableWorkers = computed(() => this._workers().filter(w => w.isAvailable));

  readonly topRatedWorkers = computed(() =>
    [...this._workers()].sort((a, b) => b.rating - a.rating).slice(0, 5),
  );

  readonly nearbyWorkers = computed(() =>
    this._workers().filter(w => w.distanceM !== undefined && w.distanceM <= 500),
  );

  setWorkers(workers: Worker[]): void {
    this._workers.set(workers);
  }

  selectWorker(worker: Worker | null): void {
    this._selectedWorker.set(worker);
  }

  setLoading(loading: boolean): void {
    this._loading.set(loading);
  }

  setError(error: string | null): void {
    this._error.set(error);
  }
}
