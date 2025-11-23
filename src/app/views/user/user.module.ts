import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UserRoutingModule } from './user-routing.module';
import { UsersListComponent } from './users-list/users-list.component'
import { AlertModule, ButtonModule, CardModule, FormModule, GridModule, TableModule, ToastModule } from '@coreui/angular';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AddUserComponent } from './add-user/add-user.component';
import { EditUserComponent } from './edit-user/edit-user.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { UserDetailsComponent } from './user-details/user-details.component';


@NgModule({
  imports: [
    CommonModule,
    UserRoutingModule,
    TableModule,
    ButtonModule,
    FormsModule,
    ReactiveFormsModule,
    FormModule,
    GridModule,
    ToastModule,
    AlertModule,
    NgxPaginationModule,
    CardModule,
  ],
  declarations: [
    UsersListComponent,
    AddUserComponent,
    EditUserComponent,
    UserDetailsComponent
  ]
})
export class UserModule { }
