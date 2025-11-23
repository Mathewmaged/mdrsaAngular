import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentClassModel } from 'src/Models/student-class';
import { LnkEnddedReport } from './../../../../Models/lnk-endded-report';
import { EnddedPartsReport } from './../../../../Models/endded-parts-report';
import { StudentClassService } from 'src/Services/student-class.service';
import { StudentService } from 'src/Services/student.service';
import { ReportService } from 'src/Services/report.service';
import { LkpService } from 'src/Services/lkp.service';
import { BranchModel } from 'src/Models/branch-model';
import { AuthorizeService } from 'src/Services/authorize.service';
import { UserModel } from 'src/Models/user-model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-endded-parts-sheet',
  templateUrl: './add-endded-parts-sheet.component.html',
  styleUrl: './add-endded-parts-sheet.component.scss'
})
export class AddEnddedPartsSheetComponent {
  toastStatus = false;
  customStylesValidated = false;
  userBranchId: any;
  studentClassDTO: StudentClassModel[] = [];
  dropdownSettings = {};
  selectedItems :any[]= [];
  dynamicArray: LnkEnddedReport[] = [];
  rows: any[] = [];
  multiArray = [
    [
      { cellValue: this.dynamicArray },
    ]
  ];
  newDynamic: LnkEnddedReport = new LnkEnddedReport();
  msg = "ادخل هذا الحقل"
  title:any;
  notes:any
  months: BranchModel[] = [];
  monthId = 0;
  newStudentReport = new EnddedPartsReport()
  userId:any;
  user: UserModel[] = [];
  koraanParts:any[] = [];
  isSubmitting: boolean = false; 
  constructor(
    private studentsClassService: StudentClassService,
    private studentService: StudentService,
    private authorizeService: AuthorizeService,
    private reportService:ReportService,
    private lkpService: LkpService,
    private router: Router,

  ) {this.rows = this.multiArray; }
  ngOnInit() {
    this.userBranchId = localStorage.getItem('branchId');
    // this.dynamicArray.push(this.newDynamic); 
    this.userId = localStorage.getItem('userId');
    this.studentService.getAllStudentAndInactiveWithBranchId(this.userBranchId).subscribe(res => {
      this.studentClassDTO = res;
    });
    this.lkpService.getAllMonths().subscribe(res => {
      this.months = res;
    });
    this.lkpService.getAllGetKoraanParts().subscribe(res => {
      this.koraanParts = res;
    });
    this.authorizeService.getAllUsersWithFilter(3).subscribe(res => {
      this.user = res;
      // this.userId = this.user[0].userId;
    }
    );

  }  
  DeleteInput(input:any, event:any) {
    event.preventDefault();
    const index = this.multiArray.indexOf(input);
    if (this.multiArray.length > 1)
      this.multiArray.splice(index, 1);

  }
  addInput(data:any, event:any) {
    event.preventDefault();
    if(data[0] == undefined || data[0].cellValue != null ){
    }else{
      this.multiArray.push([]);
    }
  }
  onSubmit1() {
    this.isSubmitting = true; 
    this.toastStatus = false
    this.customStylesValidated = true;
    if(this.multiArray[0][0].cellValue != null){}
    else{
      console.log(this.multiArray.length);
     for (let index = 0; index < this.multiArray.length; index++) {
      
      
      this.newDynamic = new LnkEnddedReport()
      this.newDynamic.StudentId = this.multiArray[index][0];
      this.newDynamic.LkpKoraanPartsId = this.multiArray[index][1];
      this.newDynamic.Grade =  this.multiArray[index][2];
      this.newDynamic.UserId = this.multiArray[index][3];
      console.log(this.newDynamic);
      
      this.newStudentReport.lnkEnddedPartReport.push(this.newDynamic);
     }
     console.log();
     
     this.newStudentReport.branchId = this.userBranchId;
     this.newStudentReport.monthId = this.monthId;
     this.newStudentReport.title = this.title;
     this.newStudentReport.userId = this.userId;
     this.newStudentReport.notes = this.notes;
     this.reportService.AddEnddedParttReport(this.newStudentReport).subscribe(res=>{
      if(res == true){this.router.navigate(['/Head/enddedPartSheetListComponent'])}
     }
      );
    }
  }
}