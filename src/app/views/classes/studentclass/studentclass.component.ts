import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthorizeService } from '../../../../../src/Services/authorize.service';
import { BranchService } from '../../../../../src/Services/branch.service';
import { StudentClassService } from '../../../../../src/Services/student-class.service';
import { BranchModel } from '../../../../../src/Models/branch-model';
import { UserModel } from '../../../../../src/Models/user-model';
import { StudentClassModel } from '../../../../../src/Models/student-class'
import { Router } from '@angular/router';

@Component({
  selector: 'app-studentclass',
  // standalone: true,
  // imports: [CommonModule],
  templateUrl: './studentclass.component.html',
  styleUrl: './studentclass.component.scss'
})
export class StudentclassComponent {
  customStylesValidated = false;
  brancehs: BranchModel[] = [];
  className!: string;
  maxNum!: number;
  BranchId = 0;
  userId = 0;
  msg = "ادخل هذا الحقل"
  user: UserModel[] = [];
  studenClass: StudentClassModel = new StudentClassModel;
  constructor(private authorizeService: AuthorizeService,
    private branchService: BranchService,
    private studentClass: StudentClassService,
    private router: Router
  ) { }
  ngOnInit() {
    this.branchService.getAllBranches().subscribe(res => {
      this.brancehs = res;
      this.BranchId = this.brancehs[0].id;
    }
    );
    this.authorizeService.getAllUsersWithFilter(3).subscribe(res => {
      this.user = res;
      this.userId = this.user[0].userId;
    }
    );
  }

  onSubmit1() {
    this.customStylesValidated = true;
    if (this.className != undefined && this.className != null && this.className != "") {
      this.studenClass.branchId = this.BranchId;
      this.studenClass.teacherId = this.userId;
      this.studenClass.maxNumOfStudentx = this.maxNum;
      this.studenClass.name = this.className;
      this.studentClass.addClass(this.studenClass).subscribe(res => {
        if (res == true)
          this.router.navigate(['/studentClass/ClassList'])
        else {

        }
      }

      );
    }
    else {
    }
  }
  saveAndAdd() {
    this.customStylesValidated = true;
    if (this.className != undefined && this.className != null && this.className != "") {
      this.studenClass.branchId = this.BranchId;
      this.studenClass.teacherId = this.userId;
      this.studenClass.maxNumOfStudentx = this.maxNum;
      this.studenClass.name = this.className;
      this.studentClass.addClass(this.studenClass).subscribe(res => {
        this.className = "";
        this.BranchId = 0;
        this.maxNum = 0;
        this.userId = this.user[0].userId;
        this.onReset1();
      });
    }
    else {
    }
  }

  onReset1() {
    this.customStylesValidated = false;
    console.log('Reset... 1');
  }
}
