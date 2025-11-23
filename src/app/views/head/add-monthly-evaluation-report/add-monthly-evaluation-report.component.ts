import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Router } from '@angular/router';


import { LnkMonthlyEvaluationReport } from './../../../../Models/lnk-monthly-evaluation-report';
import { MonthlyEvaluationReport } from './../../../../Models/monthly-evaluation-report';
import { BranchModel } from '../../../../Models/branch-model';
import { StudentClassModel } from '../../../../Models/student-class';
import { UserModel } from '../../../../Models/user-model';
import { AuthorizeService } from '../../../../Services/authorize.service';
import { ReportService } from '../../../../Services/report.service';
import { LkpService } from '../../../../Services/lkp.service';


@Component({
  selector: 'app-add-monthly-evaluation-report',
  templateUrl: './add-monthly-evaluation-report.component.html',
  styleUrl: './add-monthly-evaluation-report.component.scss'
})
export class AddMonthlyEvaluationReportComponent {
  toastStatus = false;
  customStylesValidated = false;
  userBranchId: any;
  msg = "ادخل هذا الحقل"
  title:any;
  months: BranchModel[] = [];
  monthId = 0;
  rows: any[] = [];
  dynamicArray: LnkMonthlyEvaluationReport[] = [];
  notes:any
  multiArray = [
    [
      { cellValue: this.dynamicArray },
    ]
  ];
  newStudentReport = new MonthlyEvaluationReport()
  userId:any;
  studentClassDTO: StudentClassModel[] = [];
  user: UserModel[] = [];
  isSubmitting: boolean = false; 
  constructor(
    private authorizeService: AuthorizeService,
    private router: Router,
    private reportService:ReportService,
    private lkpService: LkpService

  ) {this.rows = this.multiArray; }
  ngOnInit() {
    this.userBranchId = localStorage.getItem('branchId');
    // this.dynamicArray.push(this.newDynamic); 
    this.userId = localStorage.getItem('userId');
    this.authorizeService.getAllUsersWithFilter(3).subscribe(res => {
      this.user = res;
    }
    );
    this.lkpService.getAllMonths().subscribe(res => {
      this.months = res;
    });

  }  
  // DeleteInput(input:any, event:any) {
  //   event.preventDefault();
  //   const index = this.multiArray.indexOf(input);
  //   if (this.multiArray.length > 1)
  //     this.multiArray.splice(index, 1);

  // }
  // addInput(data:any, event:any) {
  //   event.preventDefault();
  //   if(data[0] == undefined || data[0].cellValue != null ){
  //   }else{
  //     this.multiArray.push([]);
  //   }
  // }

  onSubmit1() {
    this.isSubmitting = true; 
    this.newStudentReport.branchId = this.userBranchId;
    this.newStudentReport.monthId = this.monthId;
    this.newStudentReport.title = this.title;
    this.newStudentReport.userId = this.userId;
    this.newStudentReport.notes = this.notes;

    this.reportService.AddMonthlyEvaluationReport(this.newStudentReport).subscribe(res=>{
      if(res != 0){
        this.router.navigate(['/Head/AddMonthlyEvaluationTeacherReportComponent',res])
      }
    });
  }
}
