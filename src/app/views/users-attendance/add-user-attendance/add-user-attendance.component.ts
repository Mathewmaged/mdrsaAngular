import { Component } from '@angular/core';
import { AuthorizeService } from './../../../../../src/Services/authorize.service';
import { UserAttendanceModel } from './../../../../Models/user-attendance-model';
import { SubmitUserAttendanceModel } from './../../../../Models/submit-user-attendance-model';
import { BranchService } from './../../../../../src/Services/branch.service';
import { BranchModel } from './../../../../../src/Models/branch-model';
import { UserAttendReport } from './../../../../Models/user-attend-report';

@Component({
  selector: 'app-add-user-attendance',
  templateUrl: './add-user-attendance.component.html',
  styleUrl: './add-user-attendance.component.scss'
})
export class AddUserAttendanceComponent {
  userBranchId: any;
  user: UserAttendanceModel[] = [];
  dateToday: Date = new Date();
  brancehs: BranchModel[] = [];
  BranchId = 0;
  noteData:any;
  notes:any;
  userReport: UserAttendReport = new UserAttendReport();
  roleId:any;
  constructor(private authorizeService: AuthorizeService,
    private branchService: BranchService,
  ) { }
  ngOnInit() {
    this.roleId = localStorage.getItem('roleId');
    this.authorizeService.GetAttendUserReport().subscribe(
      res=> {
        this.userReport = res
        this.notes = this.userReport.notes
      }
    )
    this.userBranchId = localStorage.getItem('branchId');
    this.branchService.getAllBranches().subscribe(res => {
      this.brancehs = res;
    }
    );
    this.authorizeService.getAllUsersWithFilterBranch(this.userBranchId).subscribe(res => {
      this.user = res
      for (let index = 0; index < this.user.length; index++) {
        if (new Date(this.user[index].lastAttend).setHours(0, 0, 0, 0) == this.dateToday.setHours(0, 0, 0, 0)) {
          this.user[index].attendStatus = true;
        }
        if (new Date(this.user[index].lastDeparture).setHours(0, 0, 0, 0) == this.dateToday.setHours(0, 0, 0, 0)) {
          this.user[index].departureStatus = true;
        }
        else {

        }
      }
    })
  }
  submitAttend(id: any) {
    var submitStudent2: SubmitUserAttendanceModel = new SubmitUserAttendanceModel();
    submitStudent2.userId = id;

    this.authorizeService.addUserAttend(submitStudent2).subscribe(res => {
      this.ngOnInit();
    });
  }
  submitDeparture(id: any) {
    for (let index = 0; index < this.user.length; index++) {
      if (new Date(this.user[index].lastAttend).setHours(0, 0, 0, 0) == this.dateToday.setHours(0, 0, 0, 0) && this.user[index].userId == id) {
      var submitStudent2: SubmitUserAttendanceModel = new SubmitUserAttendanceModel();
      submitStudent2.userId = id;
      submitStudent2.id = this.user[index].userAttendId;
      submitStudent2.userAttendReportId = this.userReport.id;
      submitStudent2.attendDate = this.user[index].lastAttend;
      this.authorizeService.updateUserAttend(submitStudent2).subscribe(res => {
        this.ngOnInit();
      });
    }

    }
  }
  onSubmit1() {
    
    this.authorizeService.getAllUsersWithFilterBranch(this.BranchId).subscribe(res => {
      console.log(res);
      this.user = res
      for (let index = 0; index < this.user.length; index++) {
        if (new Date(this.user[index].lastAttend).setHours(0, 0, 0, 0) == this.dateToday.setHours(0, 0, 0, 0)) {
          this.user[index].attendStatus = true;
        }
        if (new Date(this.user[index].lastDeparture).setHours(0, 0, 0, 0) == this.dateToday.setHours(0, 0, 0, 0)) {
          this.user[index].departureStatus = true;
        }
        else {

        }
      }
    })

  }
  submitNote(){
    var attendReport: UserAttendReport = new UserAttendReport()
    console.log(this.notes);
    attendReport.createDate = this.dateToday;
    attendReport.notes = this.notes;
    this.authorizeService.addUserAttendNote(attendReport).subscribe(res => {
      this.ngOnInit();
    });
    
  }
  deleteAttendance(id: number) {
  this.authorizeService.deleteUserAttend(id).subscribe(res => {
    console.log("Deleted", res);
    this.ngOnInit();   // reload list
  });
}
}
