import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../services/auth.service';
import { AuthStore } from '../../store/auth.store';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  protected phoneNumber = '';

  protected readonly authService = inject(AuthService);
  protected readonly authStore = inject(AuthStore);
  private readonly router = inject(Router);

  async onSubmit(): Promise<void> {
    await this.authService.login(this.phoneNumber);
    if (!this.authStore.error()) {
      this.router.navigate(['/jobs']);
    }
  }
}
