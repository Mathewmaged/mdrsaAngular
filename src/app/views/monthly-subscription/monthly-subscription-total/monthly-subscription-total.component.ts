import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BranchModel } from '../../../../../src/Models/branch-model';
import { Router } from '@angular/router';
import { LkpService } from '../../../../../src/Services/lkp.service';
import { BranchService } from '../../../../../src/Services/branch.service';
import { StudentSearch } from '../../../../../src/Models/student-search';
import { MonthlySubscriptionService } from '../../../../../src/Services/monthly-subscription.service';
import { ExcelServicesService } from './../../../../Services/excel-services.service';

@Component({
  selector: 'app-monthly-subscription-total',
  templateUrl: './monthly-subscription-total.component.html',
  styleUrl: './monthly-subscription-total.component.scss'
})
export class MonthlySubscriptionTotalComponent {
  roleId:any;
  userBranchId: any;
  months: BranchModel[] = [];
  monthId = 0;
  years: BranchModel[] = [];
  yearId = 0;
  brancehs: BranchModel[] = [];
  expesnsSearch: StudentSearch= new StudentSearch();
  yearString:any;
  totalCost = 0;
  BranchId: any = 0;
  students: any[]=[]
  p:any= 1;
    @ViewChild('printSection') printSection!: ElementRef;
    details:any;
    printContents:any;
  constructor(
    private router: Router,
    private lkpService: LkpService,
    private branchService: BranchService,
    private excelServicesService: ExcelServicesService,
    private monthlySubscriptionService:MonthlySubscriptionService

  ) { }
  ngOnInit() {
    var getDate1 = new Date(Date.now());
    this.roleId = localStorage.getItem('roleId');
    this.userBranchId = localStorage.getItem('branchId');
    this.lkpService.getAllMonths().subscribe(res => {
      this.months = res;
    });
    this.branchService.getAllBranches().subscribe(res => {
      this.brancehs = res;
    }
    );

    this.lkpService.getAllYears().subscribe(res => {
      this.years = res;
      this.yearId = this.years.find(x=>x.name == getDate1.getFullYear().toString())?.id;
      this.yearString =  getDate1.getFullYear().toString();
      this.expesnsSearch.branchId = this.userBranchId;
      // this.BranchId = this.userBranchId;
      this.expesnsSearch.month = getDate1.getMonth() + 1;
      this.monthId = getDate1.getMonth() + 1
      this.expesnsSearch.year = this.yearString
      this.monthlySubscriptionService.getAllStudentSubscriptionByBranch(this.expesnsSearch).subscribe(res=>{ console.log(res)
        this.students = res
        for (let index = 0; index < this.students.length; index++) {
          this.totalCost = this.totalCost + this.students[index].cost;
          
        }
      }
      )
    });
  }
  async onSubmit1(){
    this.totalCost = 0;
    this.yearString = this.years.find(x=>x.id == this.yearId)?.name;
    this.expesnsSearch.year = this.yearString;
    this.expesnsSearch.month = this.monthId;
    this.expesnsSearch.branchId = this.userBranchId;
    await this.monthlySubscriptionService.getAllStudentSubscriptionByBranch(this.expesnsSearch).subscribe(res=>{console.log(res)
      this.students = res
      for (let index = 0; index < this.students.length; index++) {
        this.totalCost = this.totalCost + this.students[index].cost;
        
      }
    })
  }
  print(): void {
    // this.reportService.getMonthlyEvaluationReportDetails(id).subscribe(res=>{
    //   console.log(res);
    //   this.details = res;
    // })
    this.printContents = 
    // document.getElementById('printSection')?.innerHTML
    this.printSection.nativeElement.innerHTML;
    const windowPrint = window.open('', '_blank', 'width=800,height=600');
    windowPrint!.document.write(`
      <html>
        <head>
          <title>Print Report</title>
          <style>
            /* Add your print-specific styles here */
            body { font-family: Arial, sans-serif; margin: 20px;text-align: right;direction: rtl }
            h3 { margin-top: 20px; }
            table { width: 100%; border-collapse: collapse; }
            th, td { border: 1px solid #000; padding: 8px; text-align: right; }
            th { background-color: #f2f2f2; }
          </style>
        </head>
        <body onload="window.print(); window.close();">
          ${this.printContents}
        </body>
      </html>
    `);
    
    windowPrint!.document.close();
 
  }
  exportToExcel() {
    this.excelServicesService.exportAsExcelFile(this.students, 'الاشتراكات الشهرية' );
  }
}
