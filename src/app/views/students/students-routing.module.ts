import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddStudentComponent} from '../students/add-student/add-student.component'
import { AllStudentsComponent} from '../students/all-students/all-students.component'
import { StudentAttendanceComponent} from '../students/student-attendance/student-attendance.component'
import { StudentDetailsComponent} from '../students/student-details/student-details.component'
import { PayComponent } from '../students/pay/pay.component'
import { EditStudentComponent } from '../../views/students/edit-student/edit-student.component'
import { StudentSavedKoraanComponent } from './student-saved-koraan/student-saved-koraan.component';
const routes: Routes = [
  {
    path: 'addStudent',
    component: AddStudentComponent,
    data: {
      title: 'اضافة طالب'
    }
  },
  {
    path: 'allStudents',
    component: AllStudentsComponent,
    data: {
      title: 'جميع الطلاب'
    }
  },
  {
    path: 'attendance',
    component: StudentAttendanceComponent,
    data: {
      title: 'تسجيل حضور الطلاب'
    }
  },
  {
    path: 'studentDetails/:id',
    component: StudentDetailsComponent,
    data: {
      title: 'تفاصيل الطالب'
    }
  },
  {
    path: 'editStudent/:id',
    component: EditStudentComponent,
    data: {
      title: 'تعديل الطالب'
    }
  },
  {
    path: 'Pay/:id/:name',
    component: PayComponent,
    data: {
      title: 'الدفع'
    }
  },
  {
    path: 'SavedKoraan/:id/:name',
    component: StudentSavedKoraanComponent,
    data: {
      title: 'الدفع'
    }
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class StudentsRoutingModule { }
