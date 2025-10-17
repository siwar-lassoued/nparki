// src/app/pages/login/login.page.ts
import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit{
  username!: string;
  password!: string;
  segmentValue = '1'; // Define segmentValue property

  constructor(private authService: AuthService) {
   // Set an initial value for segmentValue
  }
  ngOnInit() {
  }
  login() {
    this.authService.authenticate(this.username, this.password)
      .subscribe(
        (response: any) => {
          console.log('Authentication successful', response);
          // Handle the response, e.g., store the token, redirect, etc.
        },
        (error: any) => {
          console.error('Authentication failed', error);
        }
      );
  }

  segmentChanged(event: any)
  {
    console.log(event);
    this.segmentValue = event.detail.value;
  }
}
