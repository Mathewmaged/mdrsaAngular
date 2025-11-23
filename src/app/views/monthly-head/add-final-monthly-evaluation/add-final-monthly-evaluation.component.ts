import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { BranchModel } from 'src/Models/branch-model';
import { MonthlyReportModel } from 'src/Models/monthly-report-model';
import { UserModel } from 'src/Models/user-model';
import { AuthorizeService } from 'src/Services/authorize.service';
import { FinalMonthlyReportService } from 'src/Services/final-monthly-report.service';
import { LkpService } from 'src/Services/lkp.service';

@Component({
  selector: 'app-add-final-monthly-evaluation',
  templateUrl: './add-final-monthly-evaluation.component.html',
  styleUrl: './add-final-monthly-evaluation.component.scss'
})
export class AddFinalMonthlyEvaluationComponent {
  toastStatus = false;
  customStylesValidated = false;
  msg = "ادخل هذا الحقل"
  title: any;
  months: BranchModel[] = [];
  monthId = 0;
  Procedures: any;
  Positives: any;
  Negatives: any;
  userName: any;
  Notes: any;
  user: UserModel[] = [];
  dropdownSettings = {};
  selectedItems: UserModel[] = [];
  selectedUserID = 0;
  userIds: Number[] = [];

  monthlyReportModel: MonthlyReportModel = new MonthlyReportModel();
  userBranchId: any;
  userId: any;
  isSubmitting: boolean = false;
  constructor(
    private router: Router,
    private reportService:FinalMonthlyReportService,
    private lkpService: LkpService,
    private authorizeService: AuthorizeService,

  ) { }
  ngOnInit() {
    this.userName = localStorage.getItem('userName');
    this.userBranchId = localStorage.getItem('branchId');
    this.userId = localStorage.getItem('userId');
    this.lkpService.getAllMonths().subscribe(res => {
      this.months = res;
    });
    this.authorizeService.getAllUsersWithFilter(3).subscribe(res => {
      this.user = res;
    }
    );
    this.dropdownSettings = {
      singleSelection: false,
      idField: 'userId',
      textField: 'userName',
      // selectAllText: 'Select All',
      // unSelectAllText: 'UnSelect All',
      itemsShowLimit: 3,
      allowSearchFilter: true,
      enableCheckAll: false,
      searchPlaceholderText: 'بحث',
      noDataAvailablePlaceholderText: 'لا يوجد هذا الاسم'
    };
  }
  onItemSelect(item: any) {
    this.selectedUserID = item.userId
    this.userIds.push(this.selectedUserID);
    this.selectedItems.push(item.userId)

  }

  onItemDeSelect(item2: any) {
    var index = this.selectedItems.findIndex(item => item.userId !== item2.userId);
    this.selectedItems.splice(index, 1)
    this.userIds.splice(index, 1)
  }

  onSubmit1() {
    this.isSubmitting = true;
    this.monthlyReportModel.branchId = this.userBranchId;
    this.monthlyReportModel.monthId = this.monthId;
    this.monthlyReportModel.title = this.title;
    this.monthlyReportModel.userId = this.userId;
    this.monthlyReportModel.negatives = this.Negatives,
      this.monthlyReportModel.notes = this.Notes,
      this.monthlyReportModel.positives = this.Positives,
      this.monthlyReportModel.procedures = this.Procedures,
      this.monthlyReportModel.userIds = this.userIds
    console.log(this.monthlyReportModel);
    this.reportService.AddFinalReport(this.monthlyReportModel,"FinalMonthlyEvaluation").subscribe(res => {
      if (res == true) {
        this.router.navigate(['/mainHead/FinalMonthlyEvaluationReportListComponent'])
      }
    }
    );

  }
}
