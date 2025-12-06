import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdsComponent } from './ads/ads.component';
import { EditAdsComponent } from './edit-ads/edit-ads.component';
import { AddAdsComponent } from './add-ads/add-ads.component';
const routes: Routes = [
  {
    path: 'Ads',
    component: AdsComponent,
    data: {
      title: 'الإعلانات'
    },
  },
  {
    path: 'AddAds',
    component: AddAdsComponent,
    data: {
      title: 'إضافة إعلان'
    }
  },
  {
    path: 'EditAds/:id',
    component: EditAdsComponent,
    data: {
      title: 'تعديل إعلان'
    }
  },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MediaRoutingModule { }
