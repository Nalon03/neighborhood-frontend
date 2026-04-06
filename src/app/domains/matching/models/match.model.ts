import { Worker } from '../../workers/models/worker.model';

/** Reason codes returned by the Gemini AI matching engine */
export type MatchReason = 'skill' | 'distance' | 'rating' | 'availability' | 'completion-rate';

export interface Match {
  jobId: string;
  worker: Worker;
  /** Relevance score in range 0–1; higher is a better fit */
  score: number;
  reasons: MatchReason[];
}
