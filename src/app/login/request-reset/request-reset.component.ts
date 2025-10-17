// request-reset.component.ts
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';  // Adjust path as needed
import { Router } from '@angular/router';

@Component({
  selector: 'app-request-reset',
  templateUrl: './request-reset.component.html',
  styleUrls: ['./request-reset.component.scss'],
})
export class RequestResetComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
    });
  }

  requestReset() {
    if (this.form.valid) {
      const email = this.form.get('email')?.value;
      this.authService.requestPasswordReset(email).subscribe(() => {
        // Handle successful password reset request (e.g., navigate to confirmation page)
        this.router.navigate(['/reset-password-confirmation']);
      }, error => {
        // Handle error (e.g., show an error message)
        console.error('Error requesting password reset', error);
      });
    }
  }
}
