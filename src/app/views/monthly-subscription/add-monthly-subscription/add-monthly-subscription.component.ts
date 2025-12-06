import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MonthlySubscriptionService } from './../../../../Services/monthly-subscription.service';
import { Router } from '@angular/router';
import { MonthlySubscriptionStudents } from './../../../../Models/monthly-subscription-students';
import { MonthlySubscriptionReport } from './../../../../Models/monthly-subscription-report';
import { BranchModel } from '../../../../Models/branch-model';
import { StudentClassModel } from './../../../../Models/student-class';
import { BranchService } from '../../../../Services/branch.service';
import { StudentService } from '../../../../Services/student.service';
import { StudentClassService } from '../../../../Services/student-class.service';
import { LkpService } from '../../../../Services/lkp.service';
@Component({
  selector: 'app-add-monthly-subscription',

  templateUrl: './add-monthly-subscription.component.html',
  styleUrl: './add-monthly-subscription.component.scss'
})
export class AddMonthlySubscriptionComponent {
  userBranchId: any;
  customStylesValidated = false;
  msg = "ادخل هذا الحقل"
  userId: any;
  roleId: any;
  title: any;
  notes: any;
  brancehs: BranchModel[] = [];
  months: BranchModel[] = [];
  monthlySubscriptionReport: MonthlySubscriptionReport = new MonthlySubscriptionReport()
  dynamicArray: MonthlySubscriptionStudents[] = []
  newDynamic: MonthlySubscriptionStudents = new MonthlySubscriptionStudents();
  BranchId: any = 0;
  rows: any[] = [];
  accountantCheck: any = false;
  studentAffairsCheck: any = false;
  adminCheck: any = false;
  userName: any;
  multiArray = [
    [
      { cellValue: this.dynamicArray },
    ]
  ];
  classes: StudentClassModel[] = [];
  constructor(private monthlySubscriptionService: MonthlySubscriptionService, private router: Router,
    private branchService: BranchService, private studentClassService: StudentClassService,
    private studentService: StudentService,
    private lkpService: LkpService
  ) { this.rows = this.multiArray; }
  ngOnInit() {
    // this.userBranchId = localStorage.getItem('branchId');
    this.userId = localStorage.getItem('userId');
    this.roleId = localStorage.getItem('roleId');
    this.userName = localStorage.getItem('userName');
    this.lkpService.getAllMonths().subscribe(res => {
      this.months = res
    })
    if (this.roleId == "1") {

      this.branchService.getAllBranches().subscribe(res => {
        this.brancehs = res;
        this.BranchId = this.brancehs[0].id;

        this.studentClassService.getAllClassesByBranchId(this.BranchId).subscribe(res => {
          this.classes = res;
          this.getAllStudents(this.classes[0].id, 0)
        })
      }
      );

    }
    else {
      this.userBranchId = localStorage.getItem('branchId');
      this.BranchId = this.userBranchId

      this.studentClassService.getAllClassesByBranchId(this.BranchId).subscribe(res => {
        this.classes = res;
        this.getAllStudents(this.classes[0].id, 0)
      })
    }

  }
  changeBranch() {
    this.classes = []
    this.studentClassService.getAllClassesByBranchId(this.BranchId).subscribe(res => {
      this.classes = res;
      console.log(this.classes);
      this.getAllStudents(this.classes[0].id, 0)
    })
  }
  DeleteInput(input: any, event: any) {
    event.preventDefault();
    const index = this.multiArray.indexOf(input);
    if (this.multiArray.length > 1)
      this.multiArray.splice(index, 1);

  }
  addInput(data: any, event: any) {
    event.preventDefault();
    if (data[0] == undefined || data[0].cellValue != null) {
    } else {
      this.multiArray.push([]);
    }
  }
  getAllStudents(classId: any, i: any) {
    this.rows[i].students = [];
    this.studentService.getAllStudentWithClasshId(classId).subscribe(
      res => {
        this.rows[i].students = res;
      }
    );
  }
  printReset(students: any[], row: any) {
    const classId = row[0];
    const studentId = row[1];
    const Amount = row[2];
    const monthId = row[3];

    const ClassName = this.classes.find((c: any) => c.id == classId)?.name || '';
    const Month = this.months.find((m: any) => m.id == monthId)?.name || '';
    const StudentName = students.find((s: any) => s.id == studentId)?.name || '';
    const Manager = this.userName;
    const dateInEgypt = new Date(
      new Date().toLocaleString('en-US', { timeZone: 'Africa/Cairo' })
    );

    const formattedDate = dateInEgypt.toLocaleDateString('ar-EG');
    const formattedData = {
      ClassName,
      StudentName,
      Amount,
      Month,
      Manager,
      Date: formattedDate

    };
    this.monthlySubscriptionService.getreset(formattedData).subscribe(res => {
      const blob = new Blob([res.body!], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = StudentName + '.pdf';
      a.click();
      window.URL.revokeObjectURL(url);
    },
      // error: err => console.error('PDF generation failed', err)
    );
    console.log(formattedData);
  }
  onSubmit1() {
    console.log(this.multiArray);
    this.customStylesValidated = true;
    if (this.multiArray[0][0].cellValue != null) { }
    else {
      for (let index = 0; index < this.multiArray.length; index++) {
        this.newDynamic = new MonthlySubscriptionStudents()
        this.newDynamic.studentd = this.multiArray[index][1];
        this.newDynamic.cost = this.multiArray[index][2];
        // this.newDynamic.notes = this.multiArray[index][3];
        this.newDynamic.monthId = this.multiArray[index][3]
        this.monthlySubscriptionReport.studentsMonthlySubscription.push(this.newDynamic);
      }
      this.monthlySubscriptionReport.branchId = this.BranchId;
      this.monthlySubscriptionReport.title = this.title;
      this.monthlySubscriptionReport.userId = this.userId;
      this.monthlySubscriptionReport.notes = this.notes;
      this.monthlySubscriptionReport.accountantCheck = this.accountantCheck;
      this.monthlySubscriptionReport.adminCheck = this.adminCheck;
      this.monthlySubscriptionReport.studentAffairsCheck = this.studentAffairsCheck;
      console.log(this.monthlySubscriptionReport);

      this.monthlySubscriptionService.AddStudentMonthlySubscriptionDTO(this.monthlySubscriptionReport).subscribe(res => {
        if (res == true) { this.router.navigate(['/Subscriptions/listSubscriptions']) }
      });
    }
  }
}
