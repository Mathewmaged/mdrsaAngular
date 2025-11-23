import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {StudentclassComponent} from '../classes/studentclass/studentclass.component'
import {StudentclassListComponent} from '../classes/studentclass-list/studentclass-list.component'
import { EditClassStudentComponent } from './edit-class-student/edit-class-student.component';
const routes: Routes = [
  {
    path: 'addClass',
    component: StudentclassComponent,
    data: {
      title: 'اضافة فصل'
    }
  },
  {
    path: 'ClassList',
    component: StudentclassListComponent,
    data: {
      title: 'الفصول'
    }
  },
  {
    path: 'editClass/:id',
    component: EditClassStudentComponent,
    data: {
      title: 'تعديل الفصل'
    }
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
exports: [RouterModule]
})
export class ClassesRoutingModule { }
