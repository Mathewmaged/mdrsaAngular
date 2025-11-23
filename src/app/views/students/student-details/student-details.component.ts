import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BranchModel } from '../../../../Models/branch-model';
import { LkpService } from '../../../../Services/lkp.service';
import { StudentService } from '../../../../Services/student.service'
import { AttendanceService } from '../../../../Services/attendance.service';


@Component({
  selector: 'app-student-details',
  // standalone: true,
  // imports: [CommonModule],
  templateUrl: './student-details.component.html',
  styleUrl: './student-details.component.scss'
})
export class StudentDetailsComponent {
  months: BranchModel[] = [];
  monthId = 0;
  years: BranchModel[] = [];
  yearId = 0;
  yearString:any;
  studentDetails:any;
  roleId: any;
  constructor(private route: ActivatedRoute, private studentService:StudentService,
    private attendanceService: AttendanceService,
    private lkpService: LkpService
    ){

  }
  ngOnInit() {
    this.roleId = localStorage.getItem('roleId')
    var getDate1 = new Date(Date.now());
    this.lkpService.getAllMonths().subscribe(res => {
      this.months = res;
    });


    this.lkpService.getAllYears().subscribe(res => {
      this.years = res;
      this.yearId = this.years.find(x=>x.name == getDate1.getFullYear().toString())?.id;
      this.yearString =  getDate1.getFullYear().toString();
      this.route.snapshot.paramMap.get('id');
      this.monthId = getDate1.getMonth() + 1;
      
      this.studentService.getStudentDetails(this.route.snapshot.paramMap.get('id'), this.monthId,
      this.yearId).subscribe(res=>{console.log(res); this.studentDetails = res});
    });

    
  }

  delete(id: any, name: any){
    const confirmDeletion = window.confirm(" تأكيد حذف حضور "+ name);
    if (confirmDeletion) {
      // Proceed with the delete action here
      this.attendanceService.deleteUser(id).subscribe(res=>{
        this.ngOnInit()
      }
      );
    
      console.log('Item deleted');
    } else {
      // User canceled the deletion
      console.log('Deletion canceled');
    }
  }
  onSubmit1() {
    this.yearString = this.years.find(x=>x.id == this.yearId)?.name;
    this.studentService.getStudentDetails(this.route.snapshot.paramMap.get('id'), this.monthId,
    this.yearId).subscribe(res=>{console.log(res); this.studentDetails = res});
  }
  onReset1() {
    console.log('Reset... 1');
  }
}
