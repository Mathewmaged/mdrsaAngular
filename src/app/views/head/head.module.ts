import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HeadRoutingModule } from './head-routing.module';
import { SacedWaitingListComponent } from './saved-waiting-list/saced-waiting-list.component';
import { ButtonModule, CardModule, FormModule, GridModule, ModalModule, TableModule, ToastModule } from '@coreui/angular';
import { NgxPaginationModule } from 'ngx-pagination';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NewStudentSheetComponent } from './new-student-sheet/new-student-sheet.component';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { IconModule } from '@coreui/icons-angular';
import { NewStudentSheetListComponent } from './new-student-sheet-list/new-student-sheet-list.component';
import { NewStudentSheetDetailsComponent } from './new-student-sheet-details/new-student-sheet-details.component';
import { AddAbrubtionStudentSheetComponent } from './add-abrubtion-student-sheet/add-abrubtion-student-sheet.component';
import { AbrubtionStudentSheetListComponent } from './abrubtion-student-sheet-list/abrubtion-student-sheet-list.component';
import { AbrutionStudentSheetDetailsComponent } from './abrution-student-sheet-details/abrution-student-sheet-details.component';
import { AddEnddedPartsSheetComponent } from './add-endded-parts-sheet/add-endded-parts-sheet.component';
import { EnddedReportSheetDetailsComponent } from './endded-report-sheet-details/endded-report-sheet-details.component';
import { EnddedPartSheetListComponent } from './endded-part-sheet-list/endded-part-sheet-list.component';
import { SavedPartSheetListComponent } from './saved-part-sheet-list/saved-part-sheet-list.component';
import { MonthlyReportSheetListComponent } from './monthly-report-sheet-list/monthly-report-sheet-list.component';
import { AddMonthlyReportSheetComponent } from './add-monthly-report-sheet/add-monthly-report-sheet.component';
import { MonthlyReportSheetDetailsComponent } from './monthly-report-sheet-details/monthly-report-sheet-details.component';
import { MonthlyEvaluationReportDetailsComponent } from './monthly-evaluation-report-details/monthly-evaluation-report-details.component';
import { MonthlyEvaluationReportListComponent } from './monthly-evaluation-report-list/monthly-evaluation-report-list.component';
import { AddMonthlyEvaluationReportComponent } from './add-monthly-evaluation-report/add-monthly-evaluation-report.component';
import { AddMonthlyEvaluationTeacherReportComponent } from './add-monthly-evaluation-teacher-report/add-monthly-evaluation-teacher-report.component';
@NgModule({
  declarations: [
    SacedWaitingListComponent,
    NewStudentSheetComponent,
    NewStudentSheetListComponent,
    NewStudentSheetDetailsComponent,
    AddAbrubtionStudentSheetComponent,
    AbrubtionStudentSheetListComponent,
    AbrutionStudentSheetDetailsComponent,
    AddEnddedPartsSheetComponent,
    EnddedReportSheetDetailsComponent,
    EnddedPartSheetListComponent,
    SavedPartSheetListComponent,
    MonthlyReportSheetListComponent,
    AddMonthlyReportSheetComponent,
    MonthlyReportSheetDetailsComponent,
    MonthlyEvaluationReportDetailsComponent,
    MonthlyEvaluationReportListComponent,
    AddMonthlyEvaluationReportComponent,
    AddMonthlyEvaluationTeacherReportComponent

  ],
  imports: [
    CommonModule,
    HeadRoutingModule,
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
export class HeadModule { }
