import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient, HttpHeaders } from '@angular/common/http';


@Component({
  selector: 'app-addcars',
  templateUrl: './addcars.page.html',
  styleUrls: ['./addcars.page.scss'],
})
export class AddcarsPage implements OnInit {
  addCarForm!: FormGroup;

  constructor(private formBuilder: FormBuilder,private http: HttpClient) {}

  ngOnInit() {
    this.addCarForm = this.formBuilder.group({
      serial: ['', Validators.required],
      brand: ['', Validators.required],
      type: ['', Validators.required],
    });
  }

  addCar() {
    const newCar = this.addCarForm.value;
    const url = 'http://localhost:8089/api/v1/createCar';  // URL to your backend API
    
    // Optional: Set up HTTP headers if needed
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      // Add any other headers here if needed
    });
  
    this.http.post(url, newCar, { headers }).subscribe(
      response => {
        console.log('Car added successfully:', response);
        // Optionally, navigate to another page or clear the form
      },
      error => {
        console.error('Error adding car:', error);
        // Optionally, show an error message to the user
      }
    );
  }
}
