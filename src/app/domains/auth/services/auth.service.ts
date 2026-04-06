import { Injectable, inject } from '@angular/core';
import { AuthStore } from '../store/auth.store';
import { UserRole } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly store = inject(AuthStore);

  readonly user = this.store.user;
  readonly isLoggedIn = this.store.isLoggedIn;

  async login(_phoneNumber: string): Promise<void> {
    this.store.setLoading(true);
    this.store.setError(null);
    try {
      // TODO: integrate Supabase phone OTP auth
      throw new Error('Not implemented');
    } catch (err) {
      this.store.setError((err as Error).message);
    } finally {
      this.store.setLoading(false);
    }
  }

  async verifyOtp(_phoneNumber: string, _otp: string): Promise<void> {
    this.store.setLoading(true);
    this.store.setError(null);
    try {
      // TODO: verify OTP via Supabase and set user in store
      throw new Error('Not implemented');
    } catch (err) {
      this.store.setError((err as Error).message);
    } finally {
      this.store.setLoading(false);
    }
  }

  async register(_phoneNumber: string, _name: string, _role: UserRole): Promise<void> {
    this.store.setLoading(true);
    this.store.setError(null);
    try {
      // TODO: create user profile in Supabase
      throw new Error('Not implemented');
    } catch (err) {
      this.store.setError((err as Error).message);
    } finally {
      this.store.setLoading(false);
    }
  }

  logout(): void {
    localStorage.removeItem('auth_token');
    this.store.logout();
  }
}
