import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LogsRoutingModule } from './logs-routing.module';
import { ButtonModule, CardModule, FormModule, GridModule, ModalModule, TableModule, ToastModule } from '@coreui/angular';
import { NgxPaginationModule } from 'ngx-pagination';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { IconModule } from '@coreui/icons-angular';


@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    LogsRoutingModule,
    ButtonModule,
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
  ]
})
export class LogsModule { }
