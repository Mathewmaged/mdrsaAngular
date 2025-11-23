import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { SERVER_URL } from '../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class AttendanceService {

  constructor(private http: HttpClient) { }
  addStudentRate(studentClass: any){
    return this.http.post<any>(SERVER_URL+'Attendance/AddStudentRate',studentClass);
  }
  addAttendance(studentClass: any){
    return this.http.post<any>(SERVER_URL+'Attendance/AddStudentAttendance',studentClass);
  }
  getAllStudentForAttendance(teacherId: any,rateNum:any,month:any,year:any){
    return this.http.get<any>(SERVER_URL+'Attendance/GetStudentRateCount/'+ teacherId+"/"+rateNum+"/"+month+"/"+year);
  }
  deleteUser(studentId:any){
    return this.http.delete<any>(SERVER_URL+'Attendance/Delete/'+studentId);
  }
}
