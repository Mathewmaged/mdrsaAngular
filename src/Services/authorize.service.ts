import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { SERVER_URL } from '../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class AuthorizeService {

  constructor(private http: HttpClient) { }
  getAllRoles(){
    return this.http.get<any>(SERVER_URL+'Role/GetAll');
  }
  addUser(user: any){
    return this.http.post<any>(SERVER_URL+'User/AddUser',user);
  }
  login(user: any){
    return this.http.post<any>(SERVER_URL+'User/Login',user);
  }
  getAllUsers(){
    return this.http.get<any>(SERVER_URL+'User/GetAll');
  }
  getAllUsersWithFilter(roleId:any){
    return this.http.get<any>(SERVER_URL+'User/GetAllWithFilter/'+ roleId);
  }
  getAllUsersWithFilterBranch(branchId:any){
    return this.http.get<any>(SERVER_URL+'User/GetAllWithFilterBranch/'+ branchId);
  }
  getUserById(id:any){
    return this.http.get<any>(SERVER_URL+'User/GetUser/'+id);
  }
  getUserDetails(id:any){
    return this.http.get<any>(SERVER_URL+'User/getUserDetails/'+id);
  }
  updateUser(user: any){
    return this.http.put<any>(SERVER_URL+'User/EditUser',user);
  }
  addUserAttend(user: any){
    return this.http.post<any>(SERVER_URL+'User/AddUserAttendance',user);
  }
  updateUserAttend(user: any){
    return this.http.put<any>(SERVER_URL+'User/updateUserAttend',user);
  }
  addUserAttendNote(user: any){
    return this.http.post<any>(SERVER_URL+'User/addUserAttendNote',user);
  }
  deleteUserAttend(userId: number) {
  return this.http.delete(SERVER_URL+'User/DeleteUserAttendance/'+userId);
}
  GetAttendUserReport(){
    return this.http.get<any>(SERVER_URL+'User/GetAttendUserReport')
  }
  GetAttendUserReportWithDate(date:any){
    return this.http.get<any>(SERVER_URL+'User/GetAttendUserReport/'+date)
  }
  FilterUserAttendance(user: any){
    return this.http.post<any>(SERVER_URL+'User/FilterUserAttendance',user);
  }
  deleteUser(userId:any){
    return this.http.delete<any>(SERVER_URL+'User/Delete/'+userId);
  }
}
