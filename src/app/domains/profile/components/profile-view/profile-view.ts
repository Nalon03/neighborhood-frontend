import { Component, OnInit, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { ProfileService } from '../../services/profile.service';
import { AuthService } from '../../../auth/services/auth.service';
import { AuthStore } from '../../../auth/store/auth.store';
import { UserAvatar } from '../../../../shared/components/user-avatar/user-avatar';

@Component({
  selector: 'app-profile-view',
  imports: [
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    UserAvatar,
  ],
  templateUrl: './profile-view.html',
  styleUrl: './profile-view.scss',
})
export class ProfileView implements OnInit {
  protected readonly authStore = inject(AuthStore);
  protected readonly authService = inject(AuthService);
  protected readonly profileService = inject(ProfileService);

  ngOnInit(): void {
    this.profileService.getMyProfile();
  }

  logout(): void {
    this.authService.logout();
  }
}
