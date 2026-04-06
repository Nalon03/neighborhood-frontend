import { Injectable } from '@angular/core';
import { Match } from '../models/match.model';

@Injectable({ providedIn: 'root' })
export class MatchingService {
  /**
   * Returns the top 3 matched workers for a given job.
   * Calls the backend which proxies the Gemini API to keep the API key server-side.
   */
  async getMatchesForJob(_jobId: string): Promise<Match[]> {
    // TODO: POST /api/matching/:jobId → backend calls Gemini API
    return [];
  }
}
