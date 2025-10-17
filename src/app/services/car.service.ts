// car.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Car {
  idc: number;
  type: string;
  serial: string;
  brand: string;
  user: any;  // Adjust as needed
}

@Injectable({
  providedIn: 'root'
})
export class CarService {
  private baseUrl = `http://localhost:8089/api/v1/userCars`;

  constructor(private http: HttpClient) { }

  getUserCars(): Observable<Car[]> {
    return this.http.get<Car[]>(this.baseUrl);
  }
}
