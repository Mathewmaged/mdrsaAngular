import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { BranchModel } from '../../../../../src/Models/branch-model';
import { NewStudentSearchSheet } from '../../../../../src/Models/new-student-search-sheet';
import { UserModel } from '../../../../../src/Models/user-model';
import { AuthorizeService } from '../../../../../src/Services/authorize.service';
import { BranchService } from '../../../../../src/Services/branch.service';
import { FinalMonthlyReportService } from '../../../../../src/Services/final-monthly-report.service';
import { LkpService } from '../../../../../src/Services/lkp.service';

@Component({
  selector: 'app-final-monthly-evaluation',
  templateUrl: './final-monthly-evaluation.component.html',
  styleUrl: './final-monthly-evaluation.component.scss'
})
export class FinalMonthlyEvaluationComponent {
  p: any = 1;
  months: BranchModel[] = [];
  monthId = 0;
  years: BranchModel[] = [];
  yearId = 0;
  name: any;
  reports: any[] = []
  brancehs: BranchModel[] = [];
  userBranchId: any;
  userId: any;
  BranchId = 0;
  userRoleId: any;
  user: UserModel[] = [];
  selectedUserId = 0;
  searchModel = new NewStudentSearchSheet();
  // @ViewChild('printSection') printSection!: ElementRef;
  details: any;
  printContents: any;
  constructor(
    private lkpService: LkpService,
    private router: Router,
    private branchService: BranchService,
    private authorizeService: AuthorizeService,
    private reportService: FinalMonthlyReportService,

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
    this.reportService.getAllMonthlyReport(this.searchModel, 'FinalMonthlyEvaluation').subscribe(res => this.reports = res
    )

  }
  onSubmit1() {
    this.searchModel.branchId = this.BranchId;
    this.searchModel.monthId = this.monthId;
    this.searchModel.title = this.name;
    this.searchModel.userId = this.selectedUserId;
    this.reportService.getAllMonthlyReport(this.searchModel, 'FinalMonthlyEvaluation').subscribe(res => this.reports = res
    )

  }
  navigateToDetails(id: any) {
    this.router.navigate(['/mainHead/detailsMonthlyEvaluationReportDetailsComponent', id])
  }
  navigateToAddReport() {
    this.router.navigate(['/mainHead/AddFinalMonthlyEvaluationReportComponent'])
  }
  delete(id: any, name: any) {
    const confirmDeletion = window.confirm(" تأكيد حذف تقرير " + name);
    if (confirmDeletion) {
      // Proceed with the delete action here
      this.reportService.deleteReport('FinalMonthlyEvaluation',id).subscribe(res=>{
        this.ngOnInit()
      }
      );

      console.log('Item deleted');
    } else {
      // User canceled the deletion
      console.log('Deletion canceled');
    }
  }
  downloadingIds: number[] = [];

  print(id: number, name: string) {
    // Add the ID to downloading array
    this.downloadingIds.push(id);
    
    this.reportService.downnloadPDF("FinalMonthlyEvaluation", id).subscribe(
      res => {
        const blob = new Blob([res.body!], { type: 'application/pdf' });
        let filename = name + '.pdf';
        const contentDisposition = res.headers.get('Content-Disposition');
        if (contentDisposition) {
          const match = contentDisposition.match(/filename="?(.+)"?/);
          if (match) {
            filename = match[1];
          }
        }
  
        // Trigger file download
        const link = document.createElement('a');
        link.href = window.URL.createObjectURL(blob);
        link.download = filename;
        link.click();
        window.URL.revokeObjectURL(link.href);
        
        // Remove the ID from downloading array
        this.downloadingIds = this.downloadingIds.filter(downloadId => downloadId !== id);
      }, 
      error => {
        console.error('PDF download failed', error);
        // Remove the ID from downloading array on error too
        this.downloadingIds = this.downloadingIds.filter(downloadId => downloadId !== id);
      }
    );
  }
  
  // Helper method to check if an item is downloading
  isDownloading(id: number): boolean {
    return this.downloadingIds.includes(id);
  }
}
