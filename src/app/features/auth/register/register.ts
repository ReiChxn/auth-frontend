
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);

  successMessage: string | null = null;
  passwordMismatch = false;

  registerForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    password: [
      '',
      [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern(/^(?=.*[A-Za-z])(?=.*\d)/),
      ],
    ],
    confirmPassword: ['', Validators.required],
    age: this.fb.control<number | null>(null, [
      Validators.min(13),
      Validators.max(120),
    ]),
  });

  isLoading = this.authService.isLoading;
  error = this.authService.error;

  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    const { name, email, password, confirmPassword, age } =
      this.registerForm.getRawValue();

    this.passwordMismatch = password !== confirmPassword;

    if (this.passwordMismatch) {
      return;
    }

    this.authService.clearError();

    this.authService.register({
      name,
      email,
      password,
      age: age ?? undefined,
    }).subscribe({
      next: (response) => {
        this.successMessage = response.message;
        this.registerForm.reset();
      },
      error: (error) => {
        console.error('Registration failed:', error);
      },
    });
  }

  get f() {
    return this.registerForm.controls;
  }
}
