import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';

import { MediaRoutingModule } from './media-routing.module';
import { AdsComponent } from './ads/ads.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule, TableModule, GridModule, FormModule, CardModule, ToastModule, ModalModule } from '@coreui/angular';
import { IconModule } from '@coreui/icons-angular';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { NgxPaginationModule } from 'ngx-pagination';
import { AddAdsComponent } from './add-ads/add-ads.component';
import { EditAdsComponent } from './edit-ads/edit-ads.component';

@NgModule({
  declarations: [
    AdsComponent,
    AddAdsComponent,
    EditAdsComponent
  ],
  imports: [
    CommonModule,
    MediaRoutingModule,
    ButtonModule,
    DatePipe,
    TableModule,
    NgxPaginationModule,
    GridModule,
    FormsModule,
    ReactiveFormsModule,
    FormModule,
    NgMultiSelectDropDownModule,
    IconModule,
    CardModule,
    ToastModule,
    ModalModule,
  ],
  providers: [DatePipe] 
})
export class MediaModule { }
