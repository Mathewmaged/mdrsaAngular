import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { SERVER_URL } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MonthlySubscriptionService {

  constructor(private http: HttpClient) { }
  AddStudentMonthlySubscriptionDTO(report: any){
    return this.http.post<any>(SERVER_URL+'StudentMonthlySubscription/AddStudentMonthlySubscriptionDTO',report);
  }
  GetListStudentMonthlySubscriptionDTO(report: any){
    return this.http.post<any>(SERVER_URL+'StudentMonthlySubscription/GetListStudentMonthlySubscriptionDTO',report);
  }
  StudentMonthlySubscriptionDetails(id:any){
    return this.http.get<any>(SERVER_URL+'StudentMonthlySubscription/StudentMonthlySubscriptionDetails/'+ id);
  }
  UpdateStudentMonthlySubscriptionDTO(report:any){
    return this.http.post<any>(SERVER_URL+'StudentMonthlySubscription/UpdateStudentMonthlySubscriptionDTO',report);
  }
  getAllStudentSubscriptionByBranch(searchModel:any){
    return this.http.post<any>(SERVER_URL+'StudentMonthlySubscription/getAllStudentSubscriptionByBranch',searchModel);
  }
  getreset(searchModel:any){
    return this.http.post(SERVER_URL+'StudentMonthlySubscription/fill',searchModel,{
      responseType: 'blob',
      observe: 'response'
    });
  }
  deleteMonthlySubscription(branchId: any) {
    console.log(SERVER_URL + 'StudentMonthlySubscription/Delete/' + branchId+"/" + localStorage.getItem('userId'));
    
    return this.http.delete<any>(SERVER_URL + 'StudentMonthlySubscription/Delete/' + branchId+"/" + localStorage.getItem('userId'));
  }
}
