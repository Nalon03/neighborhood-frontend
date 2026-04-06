import { User } from '../../auth/models/user.model';
import { Rating } from '../../ratings/models/rating.model';
import { WorkerSkill } from '../../workers/models/worker.model';

export interface CustomerProfile extends User {
  totalJobsPosted: number;
  /** Total amount spent in GHS */
  totalSpentGhs: number;
  recentReviews: Rating[];
}

export interface WorkerPublicProfile {
  id: string;
  name: string;
  photoUrl: string | null;
  skills: WorkerSkill[];
  rating: number;
  reviewCount: number;
  completionRate: number;
  neighborhood: string;
  isAvailable: boolean;
  recentReviews: Rating[];
}

export type UserProfile = CustomerProfile | WorkerPublicProfile;
