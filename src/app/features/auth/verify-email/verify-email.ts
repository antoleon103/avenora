
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-verify-email',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './verify-email.html',
  styleUrl: './verify-email.scss',
})
export class VerifyEmail implements OnInit {
  email = '';
  otp = '';
  errorMessage = '';
  successMessage = '';
  resendCountdown = 30;
  canResend = false;
  verified = false;

  private countdownInterval?: ReturnType<typeof setInterval>;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.email = this.route.snapshot.queryParamMap.get('email') || '';

    if (!this.email) {
      const pending = localStorage.getItem('avenora_pending_registration');

      if (pending) {
        this.email = JSON.parse(pending).email || '';
      }
    }

    if (!this.email) {
      this.router.navigate(['/register']);
      return;
    }

    this.startCountdown();
  }

  startCountdown(): void {
    this.canResend = false;
    this.resendCountdown = 30;

    clearInterval(this.countdownInterval);

    this.countdownInterval = setInterval(() => {
      if (this.resendCountdown > 0) {
        this.resendCountdown--;
      } else {
        this.canResend = true;
        clearInterval(this.countdownInterval);
      }
    }, 1000);
  }

  verifyCode(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (!/^\d{6}$/.test(this.otp)) {
      this.errorMessage = 'Please enter the complete 6-digit code.';
      return;
    }

    if (this.otp !== '123456') {
      this.errorMessage = 'That code is not correct. Please try again.';
      return;
    }

    const pending = localStorage.getItem('avenora_pending_registration');

    if (pending) {
      const registration = JSON.parse(pending);

      localStorage.setItem(
        'avenora_demo_parent',
        JSON.stringify({
          ...registration,
          emailVerified: true,
        }),
      );

      localStorage.removeItem('avenora_pending_registration');
    }

    this.verified = true;
    this.successMessage = 'Your email has been verified successfully!';
    clearInterval(this.countdownInterval);
  }

  resendCode(): void {
    if (!this.canResend) return;

    this.otp = '';
    this.errorMessage = '';
    this.successMessage = 'A new demo code is ready. Use 123456 to continue.';
    this.startCountdown();
  }

  continueToLogin(): void {
    this.router.navigate(['/login']);
  }

  ngOnDestroy(): void {
    clearInterval(this.countdownInterval);
  }
}
