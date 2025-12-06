import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ExpensesLogsComponent } from './expenses-logs/expenses-logs.component';
import { StudentLogsComponent } from './student-logs/student-logs.component';
import { StudentMonthlyScriptionLogsComponent } from './student-monthly-scription-logs/student-monthly-scription-logs.component';
const routes: Routes = [
  {
    path: 'expenseLogs',
    component: ExpensesLogsComponent,
    data: {
      title: 'سجلات المصاريف'
    }
  },
   {
    path: 'studentLogs',
    component: StudentLogsComponent,
    data: {
      title: 'سجلات الطلاب'
    }
  },
  {
    path: 'monthlySubscriptionLogs',
    component: StudentMonthlyScriptionLogsComponent,
    data: {
      title: 'سجلات الطلاب'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],



  exports: [RouterModule]
})
export class LogsRoutingModule { }
