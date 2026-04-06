export type JobCategory =
  | 'laundry'
  | 'cleaning'
  | 'errands'
  | 'carrying'
  | 'repairs'
  | 'cooking'
  | 'other';

export type JobStatus = 'open' | 'assigned' | 'in-progress' | 'completed' | 'cancelled';

export type JobUrgency = 'normal' | 'urgent';

export interface GeoLocation {
  lat: number;
  lng: number;
  address?: string;
}

export interface Job {
  id: string;
  title: string;
  description: string;
  category: JobCategory;
  customerId: string;
  /** Price in Ghana Cedis (GHS) */
  price: number;
  status: JobStatus;
  urgency: JobUrgency;
  location: GeoLocation;
  postedAt: Date;
  scheduledFor?: Date;
  completedAt?: Date;
  assignedWorkerId?: string;
  /** Distance from current user — populated client-side */
  distanceM?: number;
}

export interface CreateJobRequest {
  title: string;
  description: string;
  category: JobCategory;
  price: number;
  urgency: JobUrgency;
  location: GeoLocation;
  scheduledFor?: Date;
}
