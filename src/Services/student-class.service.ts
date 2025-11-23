import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { SERVER_URL } from '../environments/environment.development'
@Injectable({
  providedIn: 'root'
})
export class StudentClassService {

  constructor(private http: HttpClient) { }
  addClass(studentClass: any){
    return this.http.post<any>(SERVER_URL+'StudentClass/AddStudentClass',studentClass);
  }
  getAllClasses(){
    return this.http.get<any>(SERVER_URL+'StudentClass/GetAll');
  }
  getAllClassesByBranchId(branchId: number){
    return this.http.get<any>(SERVER_URL+'StudentClass/GetAllByBranchId/'+ branchId);
  }
  getAllStudentCategory(){
    return this.http.get<any>(SERVER_URL+'StudentClass/GetStudentCategory');
  }
  getStudentClassById(id: any){
    return this.http.get<any>(SERVER_URL+'StudentClass/GetStudentClassById/'+ id);
  }
  updateStudentClass(student: any){
    return this.http.put<any>(SERVER_URL+'StudentClass/EditStudentClass',student);
  }
  deleteClass(id:any){
    return this.http.delete<any>(SERVER_URL+'StudentClass/Delete/'+id);
  }
}
