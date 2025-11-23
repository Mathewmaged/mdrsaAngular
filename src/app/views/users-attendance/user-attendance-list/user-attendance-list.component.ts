import { Component, ElementRef, ViewChild } from '@angular/core';
import { BranchModel } from './../../../../../src/Models/branch-model';
import { AuthorizeService } from './../../../../../src/Services/authorize.service';
import { BranchService } from './../../../../../src/Services/branch.service';
import { FilterUserAttendanceModel } from './../../../../Models/filter-user-attendance-model';
import { UserAttendanceModel } from './../../../../../src/Models/user-attendance-model';
import { LkpService } from './../../../../../src/Services/lkp.service';
import { UserAttendReport } from './../../../../../src/Models/user-attend-report';
import { forEach } from 'lodash-es';

@Component({
  selector: 'app-user-attendance-list',
  templateUrl: './user-attendance-list.component.html',
  styleUrl: './user-attendance-list.component.scss'
})
export class UserAttendanceListComponent {
  brancehs: BranchModel[] = [];
  roles: any[] = [];
  BranchId = 0;
  RoleId = 0;
  userName: string | undefined;
  date: any = new Date().toISOString().split('T')[0];
  user: UserAttendanceModel[] = [];
  months: BranchModel[] = [];
  monthId = 0;
  years: BranchModel[] = [];
  yearId = 0;
  yearString: any;
  userAttendReport: UserAttendReport = new UserAttendReport();
  @ViewChild('printSection') printSection!: ElementRef;
  printContents: any;
  notes: string = "";
  constructor(private authorizeService: AuthorizeService, private branchService: BranchService,
    private lkpService: LkpService
  ) { }

  ngOnInit() {
    this.lkpService.getAllMonths().subscribe(res => {
      this.months = res;
    });
    this.branchService.getAllBranches().subscribe(res => {
      this.brancehs = res;
    }
    );
    this.authorizeService.getAllRoles().subscribe(res => {
      this.roles = res;
    }
    );
    this.lkpService.getAllYears().subscribe(res => {
      this.years = res;
    });
  }

  onSubmit(_form: any, event: any) {
    var filterUserAttendanceModel = new FilterUserAttendanceModel();
    filterUserAttendanceModel.attendDate = this.date;
    filterUserAttendanceModel.branchId = this.BranchId;
    filterUserAttendanceModel.roleId = this.RoleId;
    filterUserAttendanceModel.userName = this.userName;
    filterUserAttendanceModel.monthId = this.monthId;
    filterUserAttendanceModel.year = this.years.find(x => x.id == this.yearId)?.name;
    this.authorizeService.FilterUserAttendance(filterUserAttendanceModel).subscribe(res => {
      console.log(res);
      this.user = res;
      this.user.sort((a, b) =>
        new Date(a.attendances[0].attendDate).getTime() -
        new Date(b.attendances[0].attendDate).getTime()
      );

      const processedDates = new Set<string>();
      this.notes = ""; // reset first

      forEach(this.user, (u) => {
        // Format date only (yyyy-MM-dd)
        const rawDate = new Date(u.attendances[0].attendDate);
        const dateOnly = rawDate.toISOString().split('T')[0];

        if (!processedDates.has(dateOnly)) {
          processedDates.add(dateOnly);

          this.authorizeService.GetAttendUserReportWithDate(dateOnly).subscribe(res => {
            this.userAttendReport = res;

            if (this.userAttendReport?.notes) {
              // Append notes with date, no duplicates, no time
              this.notes = this.notes +
                (this.notes ? "\n" : "") +
                `${this.userAttendReport.notes} (${dateOnly})`;
            }
          });
        }
      });


    })

  }

  print(): void {
    this.printContents =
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
