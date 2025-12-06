import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { SERVER_URL } from '../environments/environment';
import { AdsModel } from './../Models/ads-model';

@Injectable({
  providedIn: 'root'
})
export class AdsService {


  constructor(private http: HttpClient) { }

  addAd(formData: FormData) {
    return this.http.post(SERVER_URL + 'Ads/AddAds', formData);
  }
  getAllAdds() {
    return this.http.get<any>(SERVER_URL + 'Ads/GetAll');
  }
  getTodayAds() {
    return this.http.get<AdsModel[]>(SERVER_URL + 'Ads/listAds');
  }

  getAdById(id: number) {
    return this.http.get<AdsModel>(SERVER_URL +'Ads/Getad/'+ id);
  }

  // Update an existing ad (with files)
  updateAd(id: number, formData: FormData) {
    return this.http.put(SERVER_URL + 'Ads/'+id, formData);
  }
}
