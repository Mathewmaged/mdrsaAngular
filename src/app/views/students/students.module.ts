import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { StudentsRoutingModule } from './students-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule, CardModule, FormModule, GridModule, PaginationModule, TableModule, ToastModule, UtilitiesModule } from '@coreui/angular';
import {AddStudentComponent} from '../students/add-student/add-student.component'
import { AllStudentsComponent } from './all-students/all-students.component';
import { StudentAttendanceComponent } from './student-attendance/student-attendance.component';
import { IconsRoutingModule } from '../icons/icons-routing.module';
import { ThemeRoutingModule } from '../theme/theme-routing.module';
import { StudentDetailsComponent } from './student-details/student-details.component';
import { PayComponent } from './pay/pay.component';
import { EditStudentComponent } from './edit-student/edit-student.component';
import {NgxPaginationModule} from 'ngx-pagination'; 
import { StudentSavedKoraanComponent } from './student-saved-koraan/student-saved-koraan.component';


@NgModule({
  declarations: [
    AddStudentComponent,
    AllStudentsComponent,
    StudentAttendanceComponent,
    StudentDetailsComponent,
    PayComponent,
    EditStudentComponent,
    StudentSavedKoraanComponent
  ],
  imports: [
    CommonModule,
    StudentsRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    FormModule,
    GridModule,
    ButtonModule,
    TableModule,
    PaginationModule,
    CardModule,
    NgxPaginationModule,
    ToastModule,
    
  ]
})
export class StudentsModule { }
