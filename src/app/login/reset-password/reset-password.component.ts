// reset-password.component.ts
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';  // Adjust path as needed
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.scss'],
})
export class ResetPasswordComponent {
  form: FormGroup;
  token: string;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.form = this.fb.group({
      newPassword: ['', [Validators.required, Validators.minLength(8)]],
    });

    // Retrieve the token from the URL
    this.token = this.route.snapshot.queryParamMap.get('token')!;
  }

  resetPassword() {
    if (this.form.valid) {
      const newPassword = this.form.get('newPassword')?.value;
      this.authService.resetPassword(this.token, newPassword).subscribe(() => {
        // Handle successful password reset (e.g., navigate to login page)
        this.router.navigate(['/login']);
      }, error => {
        // Handle error (e.g., show an error message)
        console.error('Error resetting password', error);
      });
    }
  }
}
