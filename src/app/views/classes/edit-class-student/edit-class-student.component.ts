import { Component } from '@angular/core';
import { StudentClassService } from '../../../../../src/Services/student-class.service';
import { ActivatedRoute, Router } from '@angular/router';
import { BranchModel } from '../../../../../src/Models/branch-model';
import { UserModel } from '../../../../../src/Models/user-model';
import { StudentClassModel } from '../../../../../src/Models/student-class';
import { AuthorizeService } from '../../../../../src/Services/authorize.service';
import { BranchService } from '../../../../../src/Services/branch.service';

@Component({
  selector: 'app-edit-class-student',
  templateUrl: './edit-class-student.component.html',
  styleUrl: './edit-class-student.component.scss'
})
export class EditClassStudentComponent {
  customStylesValidated = false;
  brancehs: BranchModel[] = [];
  className!: string;
  maxNum!: number;
  BranchId = 0;
  userId = 0;
  msg = "ادخل هذا الحقل"
  user: UserModel[] = [];
  studenClass : StudentClassModel = new StudentClassModel;
  id: any;
  constructor(private authorizeService: AuthorizeService, 
    private branchService: BranchService,
    private studentClass: StudentClassService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit() {
    this.branchService.getAllBranches().subscribe(res => {
      this.brancehs = res;
      this.BranchId = this.brancehs[0].id;
    });

  

    this.studentClass.getStudentClassById(this.route.snapshot.paramMap.get('id')).subscribe(res=>{
      this.authorizeService.getAllUsersWithFilter(3).subscribe(res => {
        this.user = res;
        // this.userId = this.user[0].userId;
      });
      this.studenClass = res;
      this.userId = this.studenClass.teacherId;
      this.BranchId = this.studenClass.branchId;
      this.className = this.studenClass.name;
      this.maxNum = this.studenClass.maxNumOfStudentx;
      this.id = this.studenClass.id
      
    });
  }

  onSubmit1() {
    this.customStylesValidated = true;
    if(this.className != undefined && this.className != null && this.className != ""){
      this.studenClass.branchId = this.BranchId;
      this.studenClass.teacherId = this.userId;
      this.studenClass.maxNumOfStudentx = this.maxNum;
      this.studenClass.name = this.className;
      this.studentClass.updateStudentClass(this.studenClass).subscribe(res=> {
        if (res == true)
          this.router.navigate(['/studentClass/ClassList'])
        else {

        }
      }
      );
    }
    else{
    }
  }
  onReset1() {
    this.customStylesValidated = false;
  }
}

