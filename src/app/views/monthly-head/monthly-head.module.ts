import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FinalAbruptionStudentReportComponent } from './final-abruption-student-report/final-abruption-student-report.component';
import { FinalEnddedPartsReportComponent } from './final-endded-parts-report/final-endded-parts-report.component';
import { FinalMonthlyEvaluationComponent } from './final-monthly-evaluation/final-monthly-evaluation.component';
import { FinalMonthlyReportComponent } from './final-monthly-report/final-monthly-report.component';
import { FinalNewStudentReportComponent } from './final-new-student-report/final-new-student-report.component';
import { MonthlyHeadRoutingModule } from './monthly-head-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule, TableModule, GridModule, FormModule, CardModule, ToastModule, ModalModule } from '@coreui/angular';
import { IconModule } from '@coreui/icons-angular';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { NgxPaginationModule } from 'ngx-pagination';
import { AddFinalAbruptionStudentReportComponent } from './add-final-abruption-student-report/add-final-abruption-student-report.component';
import { AddFinalEnddedPartsReportComponent } from './add-final-endded-parts-report/add-final-endded-parts-report.component';
import { AddFinalMonthlyEvaluationComponent } from './add-final-monthly-evaluation/add-final-monthly-evaluation.component';
import { AddFinalMonthlyReportComponent } from './add-final-monthly-report/add-final-monthly-report.component';
import { AddFinalNewStudentReportComponent } from './add-final-new-student-report/add-final-new-student-report.component';
import { DetailsFinalAbruptionStudentReportComponent } from './details-final-abruption-student-report/details-final-abruption-student-report.component';
import { DetailsFinalEnddedPartsReportComponent } from './details-final-endded-parts-report/details-final-endded-parts-report.component';
import { DetailsFinalMonthlyEvaluationComponent } from './details-final-monthly-evaluation/details-final-monthly-evaluation.component';
import { DetailsFinalMonthlyReportComponent } from './details-final-monthly-report/details-final-monthly-report.component';
import { DetailsFinalNewStudentReportComponent } from './details-final-new-student-report/details-final-new-student-report.component';


@NgModule({
  declarations: [
    FinalAbruptionStudentReportComponent,
    FinalEnddedPartsReportComponent,
    FinalMonthlyEvaluationComponent,
    FinalMonthlyReportComponent,
    FinalNewStudentReportComponent,
    AddFinalAbruptionStudentReportComponent,
    AddFinalEnddedPartsReportComponent,
    AddFinalMonthlyEvaluationComponent,
    AddFinalMonthlyReportComponent,
    AddFinalNewStudentReportComponent,
    DetailsFinalAbruptionStudentReportComponent,
    DetailsFinalEnddedPartsReportComponent,
    DetailsFinalMonthlyEvaluationComponent,
    DetailsFinalMonthlyReportComponent,
    DetailsFinalNewStudentReportComponent
  ],
  imports: [
    CommonModule,
    MonthlyHeadRoutingModule,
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
export class MonthlyHeadModule { }
