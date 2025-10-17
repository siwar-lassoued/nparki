import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class RegisterService {

  private apiUrl = 'http://localhost:8089/api/v1/register'; // adjust the URL to your Spring Boot API

  constructor(private http: HttpClient) { }

  registerUser(user: any) {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    return this.http.post(this.apiUrl, user, { headers: headers });
  }

}