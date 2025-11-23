import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StudentService } from '../../../../Services/student.service';
import { LkpService } from '../../../../Services/lkp.service';
import { StudentClassModel } from '../../../../Models/student-class';
import { BranchModel } from '../../../../Models/branch-model';
import { AddStudentModel } from '../../../../Models/add-student-model';
import { StudentClassService } from '../../../../Services/student-class.service';
import { BranchService } from '../../../../Services/branch.service';

@Component({
  selector: 'app-edit-student',
  templateUrl: './edit-student.component.html',
  styleUrl: './edit-student.component.scss'
})
export class EditStudentComponent {
  customStylesValidated = false;
  msg = "ادخل هذا الحقل"
  studentName!: string;
  userBranchId: any;
  studentClassDTO: StudentClassModel[] = [];
  classId= 0;
  phone:any;
  studentCategories: BranchModel[] = [];
  studentCategoryId=0;
  age:any;
  address:any;
  cost= 0;
  active: boolean = false;
  addStudentModel: AddStudentModel = new AddStudentModel;
  studentDetails:any;
  createDate:any;
  lastMonthPaid:any;
  studentCode:any;
  years:any; 
  brancehs: BranchModel[] = [];
  BranchId = 0;
  roleId:any;
  constructor(private route: ActivatedRoute, private studentService:StudentService,
    private lkpService: LkpService,
    private router: Router,
    private branchService: BranchService,
    private studentsClassService:StudentClassService
    ){

  }
  ngOnInit() {
    this.roleId = localStorage.getItem('roleId');
    this.branchService.getAllBranches().subscribe(res => {
      this.brancehs = res;
      this.BranchId = this.brancehs[0].id;
    }
    );
    this.userBranchId = localStorage.getItem('branchId');
    console.log(this.roleId);
    if (this.roleId == 1 || this.roleId == 2 || this.roleId == 4) {
      this.studentsClassService.getAllClasses().subscribe(res=>{
        this.studentClassDTO = res;
        this.classId = this.studentClassDTO[0].id
        this.getCategory();
        this.getStudents();
      });
    }else{
      this.studentsClassService.getAllClassesByBranchId(this.userBranchId).subscribe(res=>{
        this.studentClassDTO = res;
        this.classId = this.studentClassDTO[0].id
        this.getCategory();
        this.getStudents();
      });
    }
  }
  getCategory(){
      this.studentsClassService.getAllStudentCategory().subscribe(res=>{
      this.studentCategories = res;
    });
  }
  getStudents(){
     this.studentService.getStudentById(this.route.snapshot.paramMap.get('id')).subscribe(res=>{
      this.studentDetails = res
      this.studentName = this.studentDetails.name;
      this.phone = this.studentDetails.phone;
      this.address = this.studentDetails.address;
      this.cost = this.studentDetails.cost;
      this.age = this.studentDetails.age;
      this.studentCategoryId = this.studentDetails.studentCategoryId;
      this.classId = this.studentDetails.classStudentsId;
      this.active = this.studentDetails.active;
      this.createDate= this.studentDetails.createDate;
      this.lastMonthPaid = this.studentDetails.lastMonthPaid;
      this.studentCode = this.studentDetails.studentCode;
      this.years = this.studentDetails.years;
      
    });
  }
  onSubmit1() {
    this.customStylesValidated = true;
    
    if(this.studentName != undefined && this.studentName != null && this.studentName != "" &&
    this.address != undefined && this.address != null && this.address != "" &&
    this.age != undefined && this.age != null && this.age != "" &&
    this.cost != undefined && this.cost != null &&
    this.studentCategoryId != 0 && this.classId != 0 &&
    this.phone != undefined && this.phone != null && this.phone != ""
    ){
      this.addStudentModel.id = this.route.snapshot.paramMap.get('id');
      this.addStudentModel.classStudentsId = this.classId;
      this.addStudentModel.address = this.address;
      this.addStudentModel.cost = this.cost;
      this.addStudentModel.phone = this.phone;
      this.addStudentModel.studentCategoryId = this.studentCategoryId;
      this.addStudentModel.age = this.age;
      this.addStudentModel.name = this.studentName;
      this.addStudentModel.active = this.active;
      this.addStudentModel.createDate = this.createDate;
      this.addStudentModel.lastMonthPaid = this.lastMonthPaid;
      this.addStudentModel.years = this.years;
      this.addStudentModel.studentCode = this.studentCode;
      this.studentService.updateStudent(this.addStudentModel,localStorage.getItem('userId')).subscribe(res=> 
        this.router.navigate(['/students/allStudents'])
      );
    }
    // else{
    // }
  }
  onReset1() {
    this.customStylesValidated = false;
    console.log('Reset... 1');
  }
}
