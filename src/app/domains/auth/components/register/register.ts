import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { AuthService } from '../../services/auth.service';
import { AuthStore } from '../../store/auth.store';
import { UserRole } from '../../models/user.model';

@Component({
  selector: 'app-register',
  imports: [
    FormsModule,
    RouterLink,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatButtonToggleModule,
  ],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  protected name = '';
  protected phoneNumber = '';
  protected role: UserRole = 'customer';

  protected readonly authService = inject(AuthService);
  protected readonly authStore = inject(AuthStore);
  private readonly router = inject(Router);

  async onSubmit(): Promise<void> {
    await this.authService.register(this.phoneNumber, this.name, this.role);
    if (!this.authStore.error()) {
      this.router.navigate(['/jobs']);
    }
  }
}
