
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Header } from '../../shared/components/header/header';
import { Footer } from '../../shared/components/footer/footer';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, Header, Footer],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  name = '';
  email = '';
  subject = '';
  message = '';

  submitted = false;

  onSubmit(): void {
    if (
      !this.name.trim() ||
      !this.email.trim() ||
      !this.subject.trim() ||
      !this.message.trim()
    ) {
      return;
    }

    // Form submission will be connected to the backend later.
    this.submitted = true;
  }

  resetForm(): void {
    this.name = '';
    this.email = '';
    this.subject = '';
    this.message = '';
    this.submitted = false;
  }
}
