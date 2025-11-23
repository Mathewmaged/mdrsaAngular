import { Component } from '@angular/core';
import { LnkNewStudentReport } from './../../../../Models/lnk-new-student-report';
import { ReportService } from './../../../../Services/report.service';
import { NewAttendanceSheet } from './../../../../Models/new-attendance-sheet';
import { Router } from '@angular/router';
import { StudentClassModel } from '../../../../Models/student-class';
import { BranchModel } from '../../../../Models/branch-model';
import { StudentClassService } from '../../../../Services/student-class.service';
import { StudentService } from '../../../../Services/student.service';
import { LkpService } from '../../../../Services/lkp.service';
@Component({
  selector: 'app-new-student-sheet',
  templateUrl: './new-student-sheet.component.html',
  styleUrl: './new-student-sheet.component.scss'
})
export class NewStudentSheetComponent {
  toastStatus = false;
  customStylesValidated = false;
  userBranchId: any;
  studentClassDTO: StudentClassModel[] = [];
  dropdownSettings = {};
  selectedItems :any[]= [];
  dynamicArray: LnkNewStudentReport[] = [];
  rows: any[] = [];
  multiArray = [
    [
      { cellValue: this.dynamicArray },
    ]
  ];
  newDynamic: LnkNewStudentReport = new LnkNewStudentReport();
  msg = "ادخل هذا الحقل"
  title:any;
  notes:any
  months: BranchModel[] = [];
  monthId = 0;
  newStudentReport = new NewAttendanceSheet()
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
      this.newDynamic = new LnkNewStudentReport()
      this.newDynamic.StudentId = this.multiArray[index][0];
      this.newDynamic.Positivies = this.multiArray[index][1];
      this.newDynamic.Negativies = this.multiArray[index][2];
      this.newStudentReport.lnkNewStudentReport.push(this.newDynamic);
     }}
     this.newStudentReport.branchId = this.userBranchId;
     this.newStudentReport.monthId = this.monthId;
     this.newStudentReport.title = this.title;
     this.newStudentReport.userId = this.userId;
     this.newStudentReport.notes = this.notes;
     this.reportService.AddNewStudentReport(this.newStudentReport).subscribe(res=>{
      if(res == true){this.router.navigate(['/Head/newStudentReportList'])}
     });
    
  }
}
