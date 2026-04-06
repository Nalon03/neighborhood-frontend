import { User } from '../../auth/models/user.model';
import { JobCategory } from '../../jobs/models/job.model';

export type WorkerSkill = JobCategory;

export const WORKER_SKILL_LABELS: Record<WorkerSkill, string> = {
  laundry: 'Laundry',
  cleaning: 'Cleaning',
  errands: 'Errands',
  carrying: 'Carrying',
  repairs: 'Repairs',
  cooking: 'Cooking',
  other: 'Other',
};

export interface Worker extends User {
  skills: WorkerSkill[];
  /** Average star rating (0–5) */
  rating: number;
  reviewCount: number;
  isAvailable: boolean;
  /** Job completion rate (0–1) */
  completionRate: number;
  /** Distance from current user — populated client-side, in metres */
  distanceM?: number;
  /** Phase 2: AI-derived reliability score (0–100) */
  trustScore?: number;
}
