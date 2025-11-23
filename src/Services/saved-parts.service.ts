import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { SERVER_URL } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SavedPartsService {

  constructor(private http: HttpClient) { }
  AddTeacherSavedPart(studentClass: any){
    return this.http.post<any>(SERVER_URL+'StudentSavedParts/AddTeacherSavedPart',studentClass);
  }
  getWattingList(branchId:any){
    return this.http.get<any>(SERVER_URL+'StudentSavedParts/getWaittingList',{params:{branchId}});
  }
  updateSavedPart(student: any){
    return this.http.put<any>(SERVER_URL+'StudentSavedParts/EditSavedPart',student);
  }
}
