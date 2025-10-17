import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { AuthService } from '../../../../services/auth.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss']
})
export class ProfilePage implements OnInit {
  profileForm!: FormGroup;
  userProfile: any;
  errorMessage!: string;

  constructor(private authService: AuthService, private httpClient: HttpClient) { }

  ngOnInit(): void {
    this.loadProfile();
    this.profileForm = new FormGroup({
      nom: new FormControl(''),
      email: new FormControl(''),
      number: new FormControl('')
    });
  }

  loadProfile(): void {
    this.authService.getProfile().subscribe(
      (user) => {
        this.userProfile = user;
        console.log('User profile:', user);
        this.profileForm.patchValue({
          nom: user.nom,
          email: user.email,
          number: user.number
        });
      },
      (error) => {
        console.error('Error fetching profile:', error);
        this.errorMessage = 'Failed to load user profile.';
      }
    );
  }

  updateProfile(): void {
    if (!this.userProfile) {
      console.error('User profile is not defined');
      return;
    }
  
    const userId = this.userProfile.id;
    const updateUrl = `http://localhost:8089/api/v1/update/${userId}`;
  
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
  
    const userToUpdate = {
      nom: this.profileForm.value.nom,
      email: this.profileForm.value.email,
      number: this.profileForm.value.number
    };
  
    this.httpClient.put(updateUrl, userToUpdate, { headers: headers })
      .subscribe(
        (response) => {
          console.log('User updated successfully:', response);
          // update the local user profile
          this.userProfile = response;
        },
        (error) => {
          console.error('Error updating user:', error);
          this.errorMessage = 'Failed to update user profile.';
        }
      );
  }
}