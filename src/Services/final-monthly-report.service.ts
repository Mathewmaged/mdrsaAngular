import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { SERVER_URL } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class FinalMonthlyReportService {

  constructor(private http: HttpClient) { }
  AddFinalReport(studentClass: any, componentName: string) {
    return this.http.post<any>(SERVER_URL + componentName + '/AddReport', studentClass);
  }
  getAllMonthlyReport(searchModel: any, componentName: string) {
    return this.http.post<any>(SERVER_URL + componentName + '/getAllMonthlyReport', searchModel);
  }
  getMonthlyReportDetails(id: any, componentName: string) {
    return this.http.get<any>(SERVER_URL + componentName + '/MonthlyReportDetails/' + id);
  }
  downnloadPDF(componentName: string, id: any) {
    return this.http.post(SERVER_URL + componentName + '/generate-pdf/' + id, {}, {
      responseType: 'blob',
      observe: 'response'
    });
  }
  deleteReport(componentName: string, id: any) {
    return this.http.delete<any>(SERVER_URL + componentName + '/Delete/' + id);
  }
}
