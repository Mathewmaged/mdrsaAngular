import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentClassService } from '../../../../Services/student-class.service';
import { StudentService } from '../../../../Services/student.service';
import { StudentClassModel } from '../../../../Models/student-class';
import { BranchModel } from '../../../../Models/branch-model';
import { AddStudentModel } from '../../../../Models/add-student-model';
import { ToasterPlacement } from '@coreui/angular';
import { Router } from '@angular/router';
import { BranchService } from '../../../../Services/branch.service';

@Component({
  selector: 'app-add-student',
  templateUrl: './add-student.component.html',
  styleUrl: './add-student.component.scss'
})
export class AddStudentComponent {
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
  cost= "";
  errorMsg!: string | "";
  addStudentModel: AddStudentModel = new AddStudentModel;
  toastStatus = false;
  positions = Object.values(ToasterPlacement);
  position = ToasterPlacement.TopCenter;
  positionStatic = ToasterPlacement.Static;
  suceesToasts = false;
  brancehs: BranchModel[] = [];
  BranchId = 0;
  roleId:any;
  constructor(private studentsClassService:StudentClassService,
    private router: Router,
    private branchService: BranchService,
    private studentService:StudentService){}
  ngOnInit() {
    this.roleId = localStorage.getItem('roleId');
    this.branchService.getAllBranches().subscribe(res => {
      this.brancehs = res;
      this.BranchId = this.brancehs[0].id;
    }
    );
    this.userBranchId = localStorage.getItem('branchId');
    console.log(this.roleId);
    if (this.roleId == 1) {
      this.studentsClassService.getAllClassesByBranchId(14).subscribe(res=>{
        this.studentClassDTO = res;
        this.classId = this.studentClassDTO[0].id
      });
    }else{
      this.studentsClassService.getAllClassesByBranchId(this.userBranchId).subscribe(res=>{
        this.studentClassDTO = res;
        this.classId = this.studentClassDTO[0].id
        // this.onChange(this.classId);
      });
    }
    
    this.studentsClassService.getAllStudentCategory().subscribe(res=>{
      this.studentCategories = res;
      
    });
  }
  onChange(e:any){
    console.log(e);
    console.log("asdas");
    
    this.studentsClassService.getAllClassesByBranchId(e).subscribe(res=>{
      this.studentClassDTO = res;
      this.classId = this.studentClassDTO[0].id
    });
  }
  onSubmit1() {

    this.toastStatus = false
    this.customStylesValidated = true;
    if(this.studentName != undefined && this.studentName != null && this.studentName != "" &&
    this.address != undefined && this.address != null && this.address != "" &&
    this.age != undefined && this.age != null && this.age != "" &&
    this.cost != undefined && this.cost != null && this.cost != "" &&
    this.studentCategoryId != 0 && this.classId != 0 &&
    this.phone != undefined && this.phone != null && this.phone != ""
    ){

      
      this.addStudentModel.classStudentsId = this.classId;
      this.addStudentModel.address = this.address;
      this.addStudentModel.cost = this.cost;
      this.addStudentModel.phone = this.phone;
      this.addStudentModel.studentCategoryId = this.studentCategoryId;
      this.addStudentModel.age = this.age;
      this.addStudentModel.name = this.studentName;
      this.addStudentModel.active = true;
      
      this.studentService.addStudent(this.addStudentModel).subscribe(res=> {console.log(res)
      if(res == false){
        this.errorMsg = "لقد تجاوزت العدد المسموح"
        this.toastStatus = true;
      }
    else{
      this.suceesToasts = true;
      this.router.navigate(['/students/allStudents'])
    }  }
    
      );
    }
    
  }
  saveAndAdd() {
    this.toastStatus = false
    this.customStylesValidated = true;
    if(this.studentName != undefined && this.studentName != null && this.studentName != "" &&
    this.address != undefined && this.address != null && this.address != "" &&
    this.age != undefined && this.age != null && this.age != "" &&
    this.cost != undefined && this.cost != null && this.cost != "" &&
    this.studentCategoryId != 0 && this.classId != 0 &&
    this.phone != undefined && this.phone != null && this.phone != ""
    ){
      this.addStudentModel.classStudentsId = this.classId;
      this.addStudentModel.address = this.address;
      this.addStudentModel.cost = this.cost;
      this.addStudentModel.phone = this.phone;
      this.addStudentModel.studentCategoryId = this.studentCategoryId;
      this.addStudentModel.age = this.age;
      this.addStudentModel.name = this.studentName;
      this.addStudentModel.active = true;
      
      this.studentService.addStudent(this.addStudentModel).subscribe(res=> {console.log(res)
      if(res == false){
        this.errorMsg = "لقد تجاوزت العدد المسموح"
        this.toastStatus = true;
      }
      else{
        this.suceesToasts = true;
        this.classId = 0;
        this.address = "";
        this.cost = "";
        this.phone = "";
        this.studentCategoryId = 0;
        this.age = 0;
        this.studentName = "";
  
  
        this.onReset1();
      }
    }
      );
    }
    
  }
  onReset1() {
    this.customStylesValidated = false;
    console.log('Reset... 1');
  }
}
