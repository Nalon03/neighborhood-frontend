export type UserRole = 'customer' | 'worker';

export interface User {
  id: string;
  phoneNumber: string;
  name: string;
  photoUrl: string | null;
  role: UserRole;
  neighborhood: string;
  createdAt: Date;
}
