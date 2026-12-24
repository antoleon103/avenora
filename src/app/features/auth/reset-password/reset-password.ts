
import { Component } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

function passwordsMatch(
  control: AbstractControl,
): ValidationErrors | null {
  const password = control.get('password')?.value;
  const confirmPassword = control.get('confirmPassword')?.value;

  if (!password || !confirmPassword) {
    return null;
  }

  return password === confirmPassword
    ? null
    : { passwordsMismatch: true };
}

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './reset-password.html',
  styleUrl: './reset-password.scss',
})
export class ResetPassword {
  showPassword = false;
  showConfirmPassword = false;
  success = false;
  errorMessage = '';

  resetPasswordForm;

  constructor(
    private fb: FormBuilder,
    private router: Router,
  ) {
    this.resetPasswordForm = this.fb.group(
      {
        password: [
          '',
          [
            Validators.required,
            Validators.minLength(8),
            Validators.pattern(/^(?=.*[A-Za-z])(?=.*\d).+$/),
          ],
        ],
        confirmPassword: ['', Validators.required],
      },
      { validators: passwordsMatch },
    );
  }

  get f() {
    return this.resetPasswordForm.controls;
  }

  onSubmit(): void {
    this.errorMessage = '';

    if (this.resetPasswordForm.invalid) {
      this.resetPasswordForm.markAllAsTouched();
      return;
    }

    const email = sessionStorage.getItem('avenora_reset_email');

    if (!email) {
      this.errorMessage =
        'Your password reset session has expired. Please start again.';
      return;
    }

    const savedParent = localStorage.getItem('avenora_demo_parent');

    if (!savedParent) {
      this.errorMessage = 'Parent account not found.';
      return;
    }

    const parent = JSON.parse(savedParent);

    if (parent.email.toLowerCase() !== email.toLowerCase()) {
      this.errorMessage = 'Account verification failed. Please start again.';
      return;
    }

    const password = this.resetPasswordForm.value.password;

    // Temporary frontend-only demo password update.
    // Replace this with a secure backend API later.
    localStorage.setItem('avenora_demo_password', password!);

    sessionStorage.removeItem('avenora_reset_email');
    this.success = true;
  }
}
