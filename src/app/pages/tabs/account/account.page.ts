import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-account',
  templateUrl: './account.page.html',
  styleUrls: ['./account.page.scss'],
})
export class AccountPage implements OnInit {
  options: any[] = [];

  constructor(private router: Router,private authService: AuthService) { }
  onlogout() {
    this.authService.logout().subscribe(
      response => {
        console.log(response); // Should log the JSON response
        this.router.navigate(['/login']); // Adjust the path as necessary
      },
      error => {
        console.error('Logout error:', error);
      }
    );
  }
  
  ngOnInit() {
    console.log('profile ngoninit');
    this.options = [
      {title: 'MY PROFILE', icon: 'person-outline', color: 'primary', background: 'primary'},
      {title: 'MY CARS', icon: 'CAR-outline', color: 'primary', background: 'primary'},
    ];
  }

  getRows() {
    const rows = [];
    rows.push([this.options[0], this.options[1]]);
    return rows;
  }

  goNavigate(name: string) {
    console.log(name);
    if (name === "person-outline") {
      this.router.navigate(['/profile']);
    } else if (name === "CAR-outline") {
      this.router.navigate(['/cars']);
    } else {
      console.log("Invalid icon name");
    }
  }

  trackByIndex(index: number, item: any) {
    return index;
  }
}