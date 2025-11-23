import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UsersAttendanceRoutingModule } from './users-attendance-routing.module';
import { ButtonModule, FormModule, GridModule, TableModule } from '@coreui/angular';
import { AddUserAttendanceComponent } from './add-user-attendance/add-user-attendance.component';
import { UserAttendanceListComponent } from './user-attendance-list/user-attendance-list.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    AddUserAttendanceComponent,
    UserAttendanceListComponent
  ],
  imports: [
    CommonModule,
    UsersAttendanceRoutingModule,
    TableModule,
    ButtonModule,
    FormsModule,
    ReactiveFormsModule,
    FormModule,
    GridModule,
  ]
})
export class UsersAttendanceModule { }
