import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ExpensesRoutingModule } from './expenses-routing.module';
import { ButtonModule, FormModule, GridModule, TableModule } from '@coreui/angular';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AddExpensesComponent } from './add-expenses/add-expenses.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { ListExpensesComponent } from './list-expenses/list-expenses.component';
import { EditExpensesComponent } from './edit-expenses/edit-expenses.component';


@NgModule({
  declarations: [
    AddExpensesComponent,
    ListExpensesComponent,
    EditExpensesComponent
  ],
  imports: [
    CommonModule,
    ExpensesRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    FormModule,
    GridModule,
    ButtonModule,
    TableModule,
    NgxPaginationModule
  ]
})
export class ExpensesModule { }
