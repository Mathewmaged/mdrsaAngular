import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { SERVER_URL } from '../environments/environment.development';


@Injectable({
  providedIn: 'root'
})
export class BranchService {

  constructor(private http: HttpClient) { }
  getAllBranches() {
    return this.http.get<any>(SERVER_URL + 'Branch/GetAll');
  }
  addBranch(studentClass: any) {
    return this.http.post<any>(SERVER_URL + 'Branch/AddBranch', studentClass);
  }
  getBranch(id: any) {
    return this.http.get<any>(SERVER_URL + 'Branch/GetBranch/' + id);
  }
  updateBranch(student: any) {
    return this.http.put<any>(SERVER_URL + 'Branch/EditBranch', student);
  }
  deleteBranch(branchId: any) {
    return this.http.delete<any>(SERVER_URL + 'Branch/Delete/' + branchId);
  }
}