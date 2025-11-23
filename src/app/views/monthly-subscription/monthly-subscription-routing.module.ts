import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddMonthlySubscriptionComponent } from './add-monthly-subscription/add-monthly-subscription.component';
import { MonthlySubscriptionListComponent } from './monthly-subscription-list/monthly-subscription-list.component';
import { MonthlySubscriptionDetailsComponent } from './monthly-subscription-details/monthly-subscription-details.component';
import { UpdateMonthlySubscriptionComponent } from './update-monthly-subscription/update-monthly-subscription.component';
import { MonthlySubscriptionTotalComponent } from './monthly-subscription-total/monthly-subscription-total.component';
const routes: Routes = [
  {
    path: 'addSubscriptions',
    component: AddMonthlySubscriptionComponent,
    data: {
      title: 'اضافة اشتراكات'
    }
  },
  {
    path: 'listSubscriptions',
    component: MonthlySubscriptionListComponent,
    data: {
      title: 'عرض الاشتراكات'
    }
  },
  {
    path: 'listTotalSubscriptions',
    component: MonthlySubscriptionTotalComponent,
    data: {
      title: 'عرض اجمالي الاشتراكات'
    }
  },
  {
    path: 'MonthlySubscriptionDetailsComponent/:id',
    component: MonthlySubscriptionDetailsComponent,
    data: {
      title: 'تفاصيل الاشتراكات'
    }
  },
  {
    path: 'MonthlySubscriptionUpdateComponent/:id',
    component: UpdateMonthlySubscriptionComponent ,
    data: {
      title: 'تعديل الاشتراكات'
    }
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  



exports: [RouterModule]
})
export class MonthlySubscriptionRoutingModule { }
