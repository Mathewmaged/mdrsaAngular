import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { SERVER_URL } from '../environments/environment.development'
@Injectable({
  providedIn: 'root'
})
export class StudentService {

  constructor(private http: HttpClient) { }
  addStudent(studentClass: any){
    return this.http.post<any>(SERVER_URL+'Student/AddStudent',studentClass);
  }
  getAllStudentForAttendance(teacherId: any){
    return this.http.get<any>(SERVER_URL+'Student/getAllStudentForAttendance/'+ teacherId);
  }
  getAllStudent(studentFilter: any){
    return this.http.post<any>(SERVER_URL+'Student/getStudentWithFiltter',studentFilter);
  }
  getStudentDetails(id: any,month:any,year:any){
    return this.http.get<any>(SERVER_URL+'Student/getStudentDetails/'+ id+"/"+month+"/"+year);
  }
  getStudentById(id: any){
    return this.http.get<any>(SERVER_URL+'Student/GetStudentById/'+ id);
  }
  updateStudent(student: any,userId: any){
    return this.http.put<any>(SERVER_URL+'Student/EditStudent/'+ userId,student);
  }
  getAllStudentWithBranchId(branchId: any){
    return this.http.get<any>(SERVER_URL+'Student/getAllStudentWithBranchId/'+ branchId);
  }
  getAllStudentWithClasshId(classId: any){
    return this.http.get<any>(SERVER_URL+'Student/getAllStudentWithClasshId/'+ classId);
  }
  getAllStudentAndInactiveWithBranchId(branchId: any){
    return this.http.get<any>(SERVER_URL+'Student/getAllStudentAndInactiveWithBranchId/'+ branchId);
  }
  deleteUser(studentId:any){
    return this.http.delete<any>(SERVER_URL+'Student/Delete/'+studentId);
  }
}
