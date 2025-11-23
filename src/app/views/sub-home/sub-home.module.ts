import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SubHomeBranchComponent } from './sub-home-branch/sub-home-branch.component';
import { SubHomeRoutingModule } from './sub-home-routing.module';
import { SubHomeHeadComponent } from './sub-home-head/sub-home-head.component';
import { SubHomeClassComponent } from './sub-home-class/sub-home-class.component';
import { SubHomeMonthlySubscriptionComponent } from './sub-home-monthly-subscription/sub-home-monthly-subscription.component';
import { SubHomeDailyComponent } from './sub-home-daily/sub-home-daily.component';
import { SubHomeUserComponent } from './sub-home-user/sub-home-user.component';
import { SubHomeUserAttendanceComponent } from './sub-home-user-attendance/sub-home-user-attendance.component';
import { SubHomeStudentAttendanceComponent } from './sub-home-student-attendance/sub-home-student-attendance.component';
import { SubHomeFinalReportComponent } from './sub-home-final-report/sub-home-final-report.component';

@NgModule({
  declarations: [
    SubHomeBranchComponent,
    SubHomeHeadComponent,
    SubHomeClassComponent,
    SubHomeMonthlySubscriptionComponent,
    SubHomeDailyComponent,
    SubHomeUserComponent,
    SubHomeUserAttendanceComponent,
    SubHomeStudentAttendanceComponent,
    SubHomeFinalReportComponent
  ],
  imports: [
  
  CommonModule,
    SubHomeRoutingModule
  ]
})
export class SubHomeModule { }
