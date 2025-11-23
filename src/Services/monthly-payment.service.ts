import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { SERVER_URL } from '../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class MonthlyPaymentService {

  constructor(private http: HttpClient) { }
  AddMonthlyPayment(studentClass: any){
    return this.http.post<any>(SERVER_URL+'MonthlyPayment/AddMonthlyPayment',studentClass);
  }
}
