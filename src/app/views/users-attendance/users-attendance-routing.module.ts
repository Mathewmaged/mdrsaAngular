import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddUserAttendanceComponent } from './add-user-attendance/add-user-attendance.component';
import { UserAttendanceListComponent } from './user-attendance-list/user-attendance-list.component';
const routes: Routes = [
  {
    path: 'addUserAttendance',
    component: AddUserAttendanceComponent,
    data: {
      title: 'تسجيل حضور الموظفين'
    }
  },
  {
    path: 'UserAttendanceList',
    component: UserAttendanceListComponent,
    data: {
      title: 'كشف حضور الموظفين'
    }
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],


exports: [RouterModule]
})
export class UsersAttendanceRoutingModule { }
