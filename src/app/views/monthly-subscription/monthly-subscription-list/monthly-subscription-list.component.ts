import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserModel } from './../../../../../src/Models/user-model';
import { BranchModel } from './../../../../../src/Models/branch-model';
import { Router } from '@angular/router';
import { AuthorizeService } from './../../../../../src/Services/authorize.service';
import { BranchService } from './../../../../../src/Services/branch.service';
import { LkpService } from './../../../../../src/Services/lkp.service';
import { ReportService } from './../../../../../src/Services/report.service';
import { MonthlySubscriptionSearchModel } from './../../../../Models/monthly-subscription-search-model';
import { MonthlySubscriptionService } from './../../../../../src/Services/monthly-subscription.service';

@Component({
  selector: 'app-monthly-subscription-list',
  templateUrl: './monthly-subscription-list.component.html',
  styleUrl: './monthly-subscription-list.component.scss'
})
export class MonthlySubscriptionListComponent {
  p:any= 1;
  months: BranchModel[] = [];
  monthId = 0;
  years: BranchModel[] = [];
  yearId = 0;
  name:any;
  reports:any[] = []
  brancehs: BranchModel[] = [];
  userBranchId: any;
  userId: any;
  BranchId = 0;
  userRoleId :any;
  user: UserModel[] = [];
  selectedUserId = 0;
  searchModel =new  MonthlySubscriptionSearchModel();
  startDate:any;
  endDate:any;
  details:any;
  @ViewChild('printSection') printSection!: ElementRef;
  printContents:any;
  constructor(
    private lkpService: LkpService,
    private router: Router,
    private branchService: BranchService,
    private authorizeService: AuthorizeService,
    private monthlySubscriptionService:MonthlySubscriptionService

  ) { }
  ngOnInit() {
    this.userBranchId = localStorage.getItem('branchId');
    this.userId = localStorage.getItem('userId');
    this.selectedUserId = this.userId;
    this.BranchId = this.userBranchId;
    this.userRoleId = localStorage.getItem('roleId');
    this.lkpService.getAllMonths().subscribe(res => {
      this.months = res;
    });

    this.lkpService.getAllYears().subscribe(res => {
      this.years = res;
    });
    this.branchService.getAllBranches().subscribe(res => {
      this.brancehs = res;
    }
    );
    this.authorizeService.getAllUsers().subscribe(res => {
      this.user = res;
    }
    );
    this.monthlySubscriptionService.GetListStudentMonthlySubscriptionDTO(this.searchModel).subscribe(res=> this.reports = res
    )
  }
  onSubmit1(){
    var filterUserAttendanceModel = new MonthlySubscriptionSearchModel();
    filterUserAttendanceModel.attendDate = this.startDate;
    filterUserAttendanceModel.attendEndDate = this.endDate;
    filterUserAttendanceModel.branchId = this.BranchId;
    filterUserAttendanceModel.userId = this.selectedUserId;
    filterUserAttendanceModel.monthId = this.monthId;
    filterUserAttendanceModel.title = this.name;
    filterUserAttendanceModel.year = this.years.find(x=>x.id == this.yearId)?.name;
    this.monthlySubscriptionService.GetListStudentMonthlySubscriptionDTO(filterUserAttendanceModel).subscribe(res=>{
      console.log(res);
      this.reports = res
    })
  }
  async print(id:any) {
    await this.monthlySubscriptionService.StudentMonthlySubscriptionDetails(id).subscribe(res=>{
      console.log(res);
      this.details = res;
  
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
  })
  
  }
  navigateToDetails(id:any){
    this.router.navigate(['/Subscriptions/MonthlySubscriptionDetailsComponent',id])
  }
  navigateToUpdate(id:any){
    this.router.navigate(['/Subscriptions/MonthlySubscriptionUpdateComponent',id])
  }
  delete(id: any, name: any){
    const confirmDeletion = window.confirm(" تأكيد حذف الاشتراك الشهري "+ name);
    if (confirmDeletion) {
      this.monthlySubscriptionService.deleteMonthlySubscription(id).subscribe({
        next: () => {
          // Refresh the list or perform any other necessary actions
          // this.reports = this.reports.filter(report => report.id !== id);
          this.ngOnInit();
        },
        error: (err) => {
          this.ngOnInit();
          console.error('Error deleting monthly subscription:', err);
        }
      });
       this.ngOnInit();
    }
  }
}
