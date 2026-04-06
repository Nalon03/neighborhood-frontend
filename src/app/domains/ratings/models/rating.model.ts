export type StarRating = 1 | 2 | 3 | 4 | 5;

export interface Rating {
  id: string;
  jobId: string;
  raterId: string;
  ratedUserId: string;
  stars: StarRating;
  comment?: string;
  createdAt: Date;
}

export interface CreateRatingRequest {
  jobId: string;
  ratedUserId: string;
  stars: StarRating;
  comment?: string;
}
