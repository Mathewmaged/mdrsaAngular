import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MonthlySubscriptionRoutingModule } from './monthly-subscription-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule, CardModule, FormModule, GridModule, ModalModule, TableModule, ToastModule } from '@coreui/angular';
import { NgxPaginationModule } from 'ngx-pagination';
import { AddMonthlySubscriptionComponent } from './add-monthly-subscription/add-monthly-subscription.component';
import { MonthlySubscriptionListComponent } from './monthly-subscription-list/monthly-subscription-list.component';
import { IconModule } from '@coreui/icons-angular';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { MonthlySubscriptionDetailsComponent } from './monthly-subscription-details/monthly-subscription-details.component';
import { UpdateMonthlySubscriptionComponent } from './update-monthly-subscription/update-monthly-subscription.component';
import { MonthlySubscriptionTotalComponent } from './monthly-subscription-total/monthly-subscription-total.component';


@NgModule({
  declarations: [
    AddMonthlySubscriptionComponent,
    MonthlySubscriptionListComponent,
    MonthlySubscriptionDetailsComponent,
    UpdateMonthlySubscriptionComponent,
    MonthlySubscriptionTotalComponent
  ],
  imports: [
    CommonModule,
    MonthlySubscriptionRoutingModule,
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
export class MonthlySubscriptionModule { }
