import { Injectable } from '@angular/core';
import { WorkerPublicProfile, CustomerProfile } from '../models/profile.model';

@Injectable({ providedIn: 'root' })
export class ProfileService {
  async getWorkerProfile(_workerId: string): Promise<WorkerPublicProfile | null> {
    // TODO: fetch from Supabase — join users + ratings aggregation
    return null;
  }

  async getMyProfile(): Promise<CustomerProfile | WorkerPublicProfile | null> {
    // TODO: fetch own full profile from Supabase
    return null;
  }

  async updateProfile(_data: Partial<{ name: string; photoUrl: string }>): Promise<void> {
    // TODO: update users table in Supabase; re-upload photo to Supabase Storage if needed
  }
}
