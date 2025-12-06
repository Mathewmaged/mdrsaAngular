import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { StudentClassModel } from '../../../../../src/Models/student-class';
import { BranchService } from '../../../../../src/Services/branch.service';

@Component({
  selector: 'app-add-branch',
  templateUrl: './add-branch.component.html',
  styleUrl: './add-branch.component.scss'
})
export class AddBranchComponent {
  customStylesValidated = false;
  branchName!: string;
  msg = "ادخل هذا الحقل"

  studenClass : StudentClassModel = new StudentClassModel;
  constructor(
    private branchService: BranchService,
    private router: Router
    ) { }
  onSubmit1() {
    this.customStylesValidated = true;
    if(this.branchName != undefined && this.branchName != null && this.branchName != ""){
      this.studenClass.name = this.branchName;
      this.branchService.addBranch(this.studenClass).subscribe(res=> {
        if(res == true)
        this.router.navigate(['/branches/branchList'])
      else{
        
      }
      }

      );
    }
    else{
    }
  }
  saveAndAdd(){
    this.customStylesValidated = true;
    if(this.branchName != undefined && this.branchName != null && this.branchName != ""){
      this.studenClass.name = this.branchName;
      this.branchService.addBranch(this.studenClass).subscribe(res=> {
        this.branchName = "";
        this.onReset1();
      });
    }
    else{
    }
  }
  onReset1() {
    
    this.customStylesValidated = false;
    console.log('Reset... 1');
  }
}
