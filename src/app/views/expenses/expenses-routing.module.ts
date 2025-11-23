import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddExpensesComponent } from './add-expenses/add-expenses.component';
import { ListExpensesComponent } from './list-expenses/list-expenses.component';
import { EditExpensesComponent } from './edit-expenses/edit-expenses.component';
const routes: Routes = [
  {
    path: 'addExpenses',
    component: AddExpensesComponent,
    data: {
      title: 'اضافة المصروفات'
    }
  },
  {
    path: 'editExpenses/:id',
    component: EditExpensesComponent,
    data: {
      title: 'تعديل المصروفات'
    }
  },
  {
    path: 'listExpenses',
    component: ListExpensesComponent,
    data: {
      title: 'عرض المصروفات'
    }
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],


exports: [RouterModule]
})
export class ExpensesRoutingModule { }
