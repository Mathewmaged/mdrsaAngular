import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { SERVER_URL } from '../environments/environment';


@Injectable({
  providedIn: 'root'
})
export class ExpsenseService {

  constructor(private http: HttpClient) { }
  getAllExpesnses(searchModel:any){
    console.log(searchModel);
    
    return this.http.post<any>(SERVER_URL+'Expenses/GetAllWithFilter', searchModel);
  }
  getExpesnses(id: any) {
    return this.http.get<any>(SERVER_URL + 'Expenses/GetExpense/' + id);
  }
  updateExpesnse(student: any) {
    return this.http.put<any>(SERVER_URL + 'Expenses/EditExpense', student);
  }
  addExpesnses(expenseClass: any){
    return this.http.post<any>(SERVER_URL+'Expenses/AddExpense',expenseClass);
  }
}
