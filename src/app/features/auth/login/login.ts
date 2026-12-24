
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  showPassword = false;
  errorMessage = '';

  loginForm;

  constructor(
    private fb: FormBuilder,
    private router: Router,
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      rememberMe: [false],
    });
  }

  get f() {
    return this.loginForm.controls;
  }

  onSubmit(): void {
    this.errorMessage = '';

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { email, password, rememberMe } = this.loginForm.getRawValue();

    const savedParent = localStorage.getItem('avenora_demo_parent');

    if (!savedParent) {
      this.errorMessage = 'No verified parent account found. Please sign up first.';
      return;
    }

    const parent = JSON.parse(savedParent);

    if (
      parent.email.toLowerCase() !== email!.trim().toLowerCase() ||
      !parent.emailVerified
    ) {
      this.errorMessage = 'Account not found or email not verified. Please check your details.';
      return;
    }

    // Demo-only password check.
    // The registration demo deliberately does not store passwords.
    // We'll replace this with backend authentication later.
    const pending = localStorage.getItem('avenora_demo_password');

    if (!pending || pending !== password) {
      this.errorMessage = 'Invalid email or password.';
      return;
    }

    const session = {
      email: parent.email,
      parentName: parent.parentName,
      rememberMe,
      loggedInAt: new Date().toISOString(),
    };

    localStorage.setItem('avenora_demo_session', JSON.stringify(session));

    this.router.navigate(['/parent-dashboard']);
  }
}
