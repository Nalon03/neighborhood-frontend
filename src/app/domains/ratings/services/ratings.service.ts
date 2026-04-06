import { Injectable } from '@angular/core';
import { CreateRatingRequest, Rating } from '../models/rating.model';

@Injectable({ providedIn: 'root' })
export class RatingsService {
  async submitRating(request: CreateRatingRequest): Promise<void> {
    // TODO: insert into Supabase ratings table
    //       Trigger: recalculate worker.rating average in DB
  }

  async getRatingsForWorker(workerId: string): Promise<Rating[]> {
    // TODO: fetch from Supabase where ratedUserId = workerId
    return [];
  }
}
