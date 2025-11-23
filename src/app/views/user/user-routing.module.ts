import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UsersListComponent } from './users-list/users-list.component'
import { AddUserComponent } from './add-user/add-user.component'
import { EditUserComponent } from './edit-user/edit-user.component';
import { UserDetailsComponent } from './user-details/user-details.component';
const routes: Routes = [
  {
    path: 'usersList',
    component: UsersListComponent,
    data: {
      title: 'المستخدمين'
    }
  },
  {
    path: 'addUser',
    component: AddUserComponent,
    data: {
      title: 'اضافة مستخدم'
    }
  },
  {
    path: 'editUser/:id',
    component: EditUserComponent,
    data: {
      title: 'تعديل مستخدم'
    }
  },
  {
    path: 'userDetails/:id',
    component: UserDetailsComponent,
    data: {
      title: 'تفاصيل المستخدم'
    }
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  

exports: [RouterModule]
})
export class UserRoutingModule { }
