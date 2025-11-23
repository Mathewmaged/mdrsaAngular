import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { StudentClassModel } from 'src/Models/student-class';
import { BranchService } from 'src/Services/branch.service';

@Component({
  selector: 'app-edit-branch',
  templateUrl: './edit-branch.component.html',
  styleUrl: './edit-branch.component.scss'
})
export class EditBranchComponent {
  customStylesValidated = false;
  branchName!: string;
  msg = "ادخل هذا الحقل"

  studenClass : StudentClassModel = new StudentClassModel;
  constructor(
    private branchService: BranchService,
    private route: ActivatedRoute
    ) { }
    ngOnInit() {
      
      this.branchService.getBranch(this.route.snapshot.paramMap.get('id')).subscribe(res => {
        this.studenClass = res
        this.branchName = this.studenClass.name;
      }
      );
    }
  onSubmit1() {
    this.customStylesValidated = true;
    if(this.branchName != undefined && this.branchName != null && this.branchName != ""){
      this.studenClass.name = this.branchName;
      this.branchService.updateBranch(this.studenClass).subscribe(res=> console.log(res)
      );
    }
    else{
    }
  }
}
