import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PaymentMethodService {

  private apiUrl = `http://localhost:8089/api/v1/payment-methods`;

  constructor(private http: HttpClient) { }

  getPaymentMethods(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  addPaymentMethod(paymentMethod: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, paymentMethod);
  }
}
