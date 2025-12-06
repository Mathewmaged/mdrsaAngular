import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { SERVER_URL } from '../environments/environment';
import { ExpensesLogApiResponse, PaginationRequest } from '../Models/expenses-log.model';
import { Observable } from 'rxjs';
import { StudentLogApiResponse } from '../Models/student-log';
import { MonthlyLogApiResponse, MonthlySubscriptionReportLog } from '../Models/monthlySubscriptionReportLog';

@Injectable({
  providedIn: 'root'
})
export class LogsService {

  constructor(private http: HttpClient) { }
  // getExpensesLogs(){
  //   return this.http.get<any>(SERVER_URL+'Logs/GetExpensesLogs');
  // }
  getExpensesLogs(request: PaginationRequest): Observable<ExpensesLogApiResponse> {
    let params = new HttpParams()
      .set('pageNumber', request.pageNumber.toString())
      .set('pageSize', request.pageSize.toString());

    return this.http.get<ExpensesLogApiResponse>(SERVER_URL + 'Logs/GetExpensesLogs', { params });
  }
  getStudentLogs(request: PaginationRequest): Observable<
    StudentLogApiResponse> {
    let params = new HttpParams()
      .set('pageNumber', request.pageNumber.toString())
      .set('pageSize', request.pageSize.toString());

    return this.http.get<StudentLogApiResponse>(SERVER_URL + 'Logs/GetStudentLogs', { params });
  }
  getMonthlySubscriptionLogs(request: PaginationRequest): Observable<MonthlyLogApiResponse> {
    let params = new HttpParams()
      .set('pageNumber', request.pageNumber.toString())
      .set('pageSize', request.pageSize.toString());

    return this.http.get<MonthlyLogApiResponse>(
      SERVER_URL + 'Logs/GetMonthlySubscriptionLogs',
      { params }
    );
  }

}
