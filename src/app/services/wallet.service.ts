import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WalletService {
  private walletApiUrl = 'http://localhost:8089/api/v1/add-money';
  private apiUrl = 'http://localhost:8089/api/v1/transactions';

  constructor(private http: HttpClient) { }

  addMoney(amount: number): Observable<any> {
    const params = new HttpParams().set('amount', amount.toString());
    return this.http.post(this.walletApiUrl, null, { params });
  }

  getTransactions(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  addTransaction(transaction: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, transaction);
  }
}
