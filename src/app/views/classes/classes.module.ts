import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ClassesRoutingModule } from './classes-routing.module';
import {StudentclassComponent} from '../classes/studentclass/studentclass.component'
import {StudentclassListComponent} from '../classes/studentclass-list/studentclass-list.component'
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule, FormModule, GridModule, TableModule } from '@coreui/angular';
import { EditClassStudentComponent } from './edit-class-student/edit-class-student.component';
import { NgxPaginationModule } from 'ngx-pagination';
@NgModule({
  declarations: [
    StudentclassComponent,
    StudentclassListComponent,
    EditClassStudentComponent
  ],
  imports: [

  CommonModule,
    ClassesRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    FormModule,
    GridModule,
    ButtonModule,
    TableModule,
    NgxPaginationModule,
    ButtonModule
  ]
})
export class ClassesModule { }
