import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { SERVER_URL } from '../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class LkpService {

  constructor(private http: HttpClient) { }
  getAllMonths(){
    return this.http.get<any>(SERVER_URL+'Lkp/GetMonths');
  }
  getAllYears(){
    return this.http.get<any>(SERVER_URL+'Lkp/GetYears');
  }
  getAllSocialStatus(){
    return this.http.get<any>(SERVER_URL+'Lkp/GetSocialStatus');
  }
  getAllGetKoraanParts(){
    return this.http.get<any>(SERVER_URL+'Lkp/GetKoraanParts');
  }
}
