import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentClassModel } from '../../../../../src/Models/student-class';
import { LnkAbrubtionStudentReport } from './../../../../Models/lnk-abrubtion-student-report';
import { BranchModel } from '../../../../../src/Models/branch-model';
import { AbrubtionStudentReport } from './../../../../Models/abrubtion-student-report';
import { StudentClassService } from '../../../../../src/Services/student-class.service';
import { StudentService } from '../../../../../src/Services/student.service';
import { LkpService } from '../../../../../src/Services/lkp.service';
import { ReportService } from '../../../../../src/Services/report.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-abrubtion-student-sheet',
  templateUrl: './add-abrubtion-student-sheet.component.html',
  styleUrl: './add-abrubtion-student-sheet.component.scss'
})
export class AddAbrubtionStudentSheetComponent {
  toastStatus = false;
  customStylesValidated = false;
  userBranchId: any;
  studentClassDTO: StudentClassModel[] = [];
  dropdownSettings = {};
  selectedItems :any[]= [];
  dynamicArray: LnkAbrubtionStudentReport[] = [];
  rows: any[] = [];
  multiArray = [
    [
      { cellValue: this.dynamicArray },
    ]
  ];
  newDynamic: LnkAbrubtionStudentReport = new LnkAbrubtionStudentReport();
  msg = "ادخل هذا الحقل"
  title:any;
  notes:any
  months: BranchModel[] = [];
  monthId = 0;
  newStudentReport = new AbrubtionStudentReport()
  userId:any;
  isSubmitting: boolean = false; 
  constructor(
    private studentsClassService: StudentClassService,
    private studentService: StudentService,
    private router: Router,
    private reportService:ReportService,
    private lkpService: LkpService

  ) {this.rows = this.multiArray; }
  ngOnInit() {
    this.userBranchId = localStorage.getItem('branchId');
    // this.dynamicArray.push(this.newDynamic); 
    this.userId = localStorage.getItem('userId');
    this.studentService.getAllStudentWithBranchId(this.userBranchId).subscribe(res => {
      this.studentClassDTO = res;
    });
    this.lkpService.getAllMonths().subscribe(res => {
      this.months = res;
    });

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
    this.toastStatus = false
    this.customStylesValidated = true;
    this.isSubmitting = true; 
    if(this.multiArray[0][0].cellValue != null){}
    else{
     for (let index = 0; index < this.multiArray.length; index++) {
      this.newDynamic = new LnkAbrubtionStudentReport()
      this.newDynamic.StudentId = this.multiArray[index][0];
      this.newDynamic.Reason = this.multiArray[index][1];
      this.newDynamic.Notes = this.multiArray[index][2];
      this.newStudentReport.lnkAbrubtionStudentReport.push(this.newDynamic);
     }
     this.newStudentReport.branchId = this.userBranchId;
     this.newStudentReport.monthId = this.monthId;
     this.newStudentReport.title = this.title;
     this.newStudentReport.userId = this.userId;
     this.newStudentReport.notes = this.notes;
     this.reportService.AddAbrubtionStudentReport(this.newStudentReport).subscribe(res=>{
      if(res == true){this.router.navigate(['/Head/abrbtionStudentReportList'])}
     });
    }
  }
}
