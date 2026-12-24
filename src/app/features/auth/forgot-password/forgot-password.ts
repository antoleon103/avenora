
import { Component } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.scss',
})
export class ForgotPassword {
  submitted = false;
  errorMessage = '';

  forgotPasswordForm;

  constructor(private fb: FormBuilder) {
    this.forgotPasswordForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
    });
  }

  get f() {
    return this.forgotPasswordForm.controls;
  }

  onSubmit(): void {
    this.errorMessage = '';

    if (this.forgotPasswordForm.invalid) {
      this.forgotPasswordForm.markAllAsTouched();
      return;
    }

    const email = this.forgotPasswordForm.value.email
      ?.trim()
      .toLowerCase();

    const savedParent = localStorage.getItem('avenora_demo_parent');

    if (!savedParent) {
      this.errorMessage =
        'No parent account found. Please create an account first.';
      return;
    }

    const parent = JSON.parse(savedParent);

    if (
      parent.email.toLowerCase() !== email ||
      !parent.emailVerified
    ) {
      this.errorMessage =
        'We could not find a verified account with that email address.';
      return;
    }

    sessionStorage.setItem('avenora_reset_email', email!);
    this.submitted = true;
  }
}
