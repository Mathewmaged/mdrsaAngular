import { Component, ElementRef, ViewChild } from '@angular/core';
import { BranchModel } from 'src/Models/branch-model';
import { UserModel } from 'src/Models/user-model';
import { LkpService } from 'src/Services/lkp.service';
import { Router } from '@angular/router';
import { BranchService } from 'src/Services/branch.service';
import { AuthorizeService } from 'src/Services/authorize.service';
import { ReportService } from 'src/Services/report.service';
import { NewStudentSearchSheet } from 'src/Models/new-student-search-sheet';

@Component({
  selector: 'app-abrubtion-student-sheet-list',
  templateUrl: './abrubtion-student-sheet-list.component.html',
  styleUrl: './abrubtion-student-sheet-list.component.scss'
})
export class AbrubtionStudentSheetListComponent {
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
  searchModel =new  NewStudentSearchSheet();
  @ViewChild('printSection') printSection!: ElementRef;
  details:any;
  printContents:any;
  constructor(
    private lkpService: LkpService,
    private router: Router,
    private branchService: BranchService,
    private authorizeService: AuthorizeService,
    private reportService:ReportService,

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
    this.reportService.getAllAbrubtionStudentReport(this.searchModel).subscribe(res=> this.reports = res
    )
  }
  ngAfterViewInit() {
    let p = this.printSection.nativeElement
    console.log(this.printSection.nativeElement); // Ensure this is defined
  }
  onSubmit1() {
    this.searchModel.branchId = this.BranchId;
    this.searchModel.monthId = this.monthId;
    this.searchModel.title =  this.name;
    this.searchModel.userId = this.selectedUserId;
    this.reportService.getAllAbrubtionStudentReport(this.searchModel).subscribe(res=> this.reports = res
    )

  }
  navigateToDetails(id:any){
    this.router.navigate(['/Head/abrubtionStudentReportDetails',id])
  }
  navigateToAddReport(){
    this.router.navigate(['/Head/abrubtionStudentReport'])
  }
  delete(id: any, name: any){
    const confirmDeletion = window.confirm(" تأكيد حذف تقرير "+ name);
    if (confirmDeletion) {
      // Proceed with the delete action here
      this.reportService.deleteAbrubtion(id).subscribe(res=>{
        this.ngOnInit()
      }
      );
    
      console.log('Item deleted');
    } else {
      // User canceled the deletion
      console.log('Deletion canceled');
    }
  }

  print(id:any): void {
    this.reportService.getAbrubtionStudentSheetDetails(id).subscribe(res=>{
      console.log(res);
      this.details = res;
    })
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
}
