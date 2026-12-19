import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-email-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './email-form.html',
  styleUrl: './email-form.scss'
})
export class EmailFormComponent {

  email = signal('');
  name = '';

  onEmailChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.email.set(value);
  }

  onSubmit(): void {
    console.log('Form submitted:', { email: this.email(), name: this.name });
    this.email.set('');
    this.name = '';
  }
}