import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SubHomeBranchComponent } from './sub-home-branch/sub-home-branch.component';
import { SubHomeHeadComponent } from './sub-home-head/sub-home-head.component';
import { SubHomeClassComponent } from './sub-home-class/sub-home-class.component';
import { SubHomeMonthlySubscriptionComponent } from './sub-home-monthly-subscription/sub-home-monthly-subscription.component';
import { SubHomeDailyComponent } from './sub-home-daily/sub-home-daily.component';
import { SubHomeUserComponent } from './sub-home-user/sub-home-user.component';
import { SubHomeUserAttendanceComponent } from './sub-home-user-attendance/sub-home-user-attendance.component';
import { SubHomeStudentAttendanceComponent } from './sub-home-student-attendance/sub-home-student-attendance.component';
import { SubHomeFinalReportComponent } from './sub-home-final-report/sub-home-final-report.component';
const routes: Routes = [
   {
      path: 'subHomeBranch',
      component: SubHomeBranchComponent,
      data: {
        title: 'الفروع'
      }
    },
    {
      path: 'subHomeHead',
      component: SubHomeHeadComponent,
      data: {
        title: 'الشؤون'
      }
    },
    {
      path: 'subHomeClass',
      component: SubHomeClassComponent,
      data: {
        title: 'الفصول'
      }
    },
    {
      path: 'subHomeMonthlySubscription',
      component: SubHomeMonthlySubscriptionComponent,
      data: {
        title: 'الاشتراكات الشهرية'
      }
    },
    {
      path: 'subHomeExpenses',
      component: SubHomeDailyComponent,
      data: {
        title: 'مصاريف يومية'
      }
    },
    {
      path: 'subHomeUsers',
      component: SubHomeUserComponent,
      data: {
        title:'المستخدمين'
      }
    },
    {
      path: 'subHomeUserAttendance',
      component: SubHomeUserAttendanceComponent,
      data: {
        title: 'حضور الموظفين'
      }
    },
    {
      path: 'subHomeStudents',
      component: SubHomeStudentAttendanceComponent,
      data: {
        title: 'الطلاب'
      }
    },
    {
      path: 'subHomeFinalReport',
      component: SubHomeFinalReportComponent,
      data: {
        title: 'إدارة الاشراف الشهري'
      }
    },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],




exports: [RouterModule]
})
export class SubHomeRoutingModule { }
