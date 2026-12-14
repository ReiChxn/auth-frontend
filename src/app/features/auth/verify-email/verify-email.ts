import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-verify-email',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './verify-email.html',
  styleUrl: './verify-email.css',
})
export class VerifyEmail implements OnInit {

  private route = inject(ActivatedRoute);
  private authService = inject(AuthService);

  loading = signal(true);
  success = signal(false);
  message = signal('');
  hasToken = signal(false);

  resendLoading = signal(false);
  resendSuccess = signal(false);
  resendMessage = signal('');

  ngOnInit(): void {
    const token = this.route.snapshot.queryParamMap.get('token');

    if (!token) {
      this.loading.set(false);
      return;
    }

    this.hasToken.set(true);

    this.authService.verifyEmail(token).subscribe({
      next: (response) => {
        this.success.set(true);
        this.message.set(response.message);
        this.loading.set(false);
      },
      error: (error) => {
        this.success.set(false);
        this.message.set(
          error.error?.error?.message ||
          'Email verification failed.'
        );
        this.loading.set(false);
      }
    });
  }

  resendVerification(event: Event, email: string): void {
    event.preventDefault();

    if (this.resendLoading()) {
      return;
    }

    this.resendLoading.set(true);
    this.resendMessage.set('');
    this.resendSuccess.set(false);

    this.authService.resendVerification(email.trim()).subscribe({
      next: () => {
        this.resendSuccess.set(true);
        this.resendMessage.set(
          'Verification email requested successfully. Please check your inbox.'
        );
        this.resendLoading.set(false);
      },
      error: (error) => {
        this.resendSuccess.set(false);
        this.resendMessage.set(
          error.error?.error?.message ||
          'Failed to resend verification email.'
        );
        this.resendLoading.set(false);
      }
    });
  }
}