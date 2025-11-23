import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { SERVER_URL } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ReportService {

  constructor(private http: HttpClient) { }
  AddNewStudentReport(studentClass: any){
    return this.http.post<any>(SERVER_URL+'Report/AddNewStudentReport',studentClass);
  }
  getAllNewStudentReport(searchModel: any){
    return this.http.post<any>(SERVER_URL+'Report/getAllNewStudentReport',searchModel);
  }
  getNewStudentSheetDetails(id: any){
    return this.http.get<any>(SERVER_URL+'Report/NewStudentSheetDetails/'+id);
  }
  AddAbrubtionStudentReport(studentClass: any){
    return this.http.post<any>(SERVER_URL+'AbrubtionReport/AddAbrubtionStudentReport',studentClass);
  }
  getAllAbrubtionStudentReport(searchModel: any){
    return this.http.post<any>(SERVER_URL+'AbrubtionReport/getAllAbrubtionStudentReport',searchModel);
  }
  getAbrubtionStudentSheetDetails(id: any){
    return this.http.get<any>(SERVER_URL+'AbrubtionReport/AbrubtionStudentSheetDetails/'+id);
  }
  AddEnddedParttReport(studentClass: any){
    return this.http.post<any>(SERVER_URL+'EnddedReport/addEnddedPartsReport',studentClass);
  }
  getAllEnddedParttReport(searchModel: any){
    return this.http.post<any>(SERVER_URL+'EnddedReport/getAllEnddedPartstReport',searchModel);
  }
  getEnddedParttSheetDetails(id: any){
    return this.http.get<any>(SERVER_URL+'EnddedReport/enddedPartsSheetDetails/'+id);
  }
  getSavedPartReport(searchModel: any){
    return this.http.post<any>(SERVER_URL+'StudentSavedParts/getListWithFilterSavedPartReport',searchModel);
  }
  AddMonthlyReport(studentClass: any){
    return this.http.post<any>(SERVER_URL+'MonthlyReport/AddMonthlyReport',studentClass);
  }
  getAllMonthlyReport(searchModel: any){
    return this.http.post<any>(SERVER_URL+'MonthlyReport/getAllMonthlyReport',searchModel);
  }
  getMonthlyReportDetails(id: any){
    return this.http.get<any>(SERVER_URL+'MonthlyReport/MonthlyReportDetails/'+id);
  }
  AddMonthlyEvaluationReport(studentClass: any){
    return this.http.post<any>(SERVER_URL+'MonthlyEvaluation/AddMonthlyReport',studentClass);
  }
  getAllMonthlyEvaluationReport(searchModel: any){
    return this.http.post<any>(SERVER_URL+'MonthlyEvaluation/getAllMonthlyReport',searchModel);
  }
  getMonthlyEvaluationReportDetails(id: any){
    return this.http.get<any>(SERVER_URL+'MonthlyEvaluation/MonthlyReportDetails/'+id);
  }
  AddMonthlyEvaluationTeacherReport(studentClass: any){
    return this.http.post<any>(SERVER_URL+'MonthlyEvaluation/AddMonthlyTeacherReport',studentClass);
  }
  deleteAbrubtion(id:any){
    return this.http.delete<any>(SERVER_URL+'AbrubtionReport/Delete/'+id);
  }
  deleteReport(id:any){
    return this.http.delete<any>(SERVER_URL+'Report/Delete/'+id);
  }
  deleteEnddedReport(id:any){
    return this.http.delete<any>(SERVER_URL+'EnddedReport/Delete/'+id);
  }
  deleteMonthlyReport(id:any){
    return this.http.delete<any>(SERVER_URL+'MonthlyReport/Delete/'+id);
  }
  deleteMonthlyEvaluation(id:any){
    return this.http.delete<any>(SERVER_URL+'MonthlyEvaluation/Delete/'+id);
  }
}
