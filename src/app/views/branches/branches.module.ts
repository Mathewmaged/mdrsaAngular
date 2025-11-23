import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BranchesRoutingModule } from './branches-routing.module';
import { BranchListComponent } from '../branches/branch-list/branch-list.component'
import { ButtonModule, FormModule, GridModule, TableModule } from '@coreui/angular';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AddBranchComponent } from './add-branch/add-branch.component';
import { EditBranchComponent } from './edit-branch/edit-branch.component';

@NgModule({
  declarations: [
    BranchListComponent,
    AddBranchComponent,
    EditBranchComponent
  ],
  imports: [
    CommonModule,
    TableModule,
    ButtonModule,
    BranchesRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    FormModule,
    GridModule,
  ]
})
export class BranchesModule { }
