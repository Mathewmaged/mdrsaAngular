import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BranchService } from './../../../../Services/branch.service';
import { BranchModel } from './../../../../Models/branch-model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-branch-list',
  // standalone: true,
  // imports: [CommonModule],
  templateUrl: './branch-list.component.html',
  styleUrl: './branch-list.component.scss'
})
export class BranchListComponent {
  brancehs: BranchModel[] = [];
  userRoleId:any
  constructor( private branchService: BranchService,private router: Router,) { }
  ngOnInit() {
    this.userRoleId = localStorage.getItem('roleId');
    this.branchService.getAllBranches().subscribe(res => {
      this.brancehs = res;
      // this.BranchId = this.brancehs[0].id;
    }
    );
  }
  navigateToEdit(id:any){
    this.router.navigate(['/branches/editBranch',id])
  }
  delete(id: any, name: any){
    const confirmDeletion = window.confirm(" تأكيد حذف فرع "+ name);
    if (confirmDeletion) {
      // Proceed with the delete action here
      this.branchService.deleteBranch(id).subscribe(res=>{
        this.ngOnInit()
      }
      );
    
      console.log('Item deleted');
    } else {
      // User canceled the deletion
      console.log('Deletion canceled');
    }
  }
}
