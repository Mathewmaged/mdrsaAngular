import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {BranchListComponent} from '../branches/branch-list/branch-list.component'
import { AddBranchComponent } from '../branches/add-branch/add-branch.component'
import { EditBranchComponent } from './edit-branch/edit-branch.component';
const routes: Routes = [
  {
    path: 'branchList',
    component: BranchListComponent,
    data: {
      title: 'الفروع'
    }
  },
  {
    path: 'addBranch',
    component: AddBranchComponent,
    data: {
      title: 'اضافة فرع'
    }
  },
  {
    path: 'editBranch/:id',
    component: EditBranchComponent,
    data: {
      title: 'تعديل اسم الفرع'
    }
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  
exports: [RouterModule]
})
export class BranchesRoutingModule { }
