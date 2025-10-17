import { Component, AfterViewInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { AuthService } from '../../../app/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.component.html',
  styleUrls: ['./sign-in.component.scss'],
})
export class SignInComponent implements AfterViewInit {

  form: FormGroup;
  type = true;
  errorMessage!: string;

  constructor(private authService: AuthService, private router: Router) {
    this.form = new FormGroup({
      email: new FormControl(null, Validators.required),
      password: new FormControl(null, [Validators.required, Validators.minLength(8)])
    });
  }

  ngAfterViewInit() {
    if (!this.form.valid) {
      this.form.markAllAsTouched();
      return;
    }
    this.logins();
  }

  changeType() {
    this.type =!this.type;
  }

  logins() {
    const email = this.form.get('email')?.value;
    const password = this.form.get('password')?.value;
    this.authService.authenticate(email, password)
    .subscribe({
        next: (response: any) => {
          if (response.token) {
            localStorage.setItem('token', response.token);
            this.router.navigate(['/tabs/account']);
          } else {
            this.errorMessage = response.error || 'Authentication failed. Please try again.';
          }
        },
        error: (error: any) => {
          this.errorMessage = error.error?.message || 'An unexpected error occurred.';
        }
      });
  }
}