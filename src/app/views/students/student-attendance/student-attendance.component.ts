import { Component } from '@angular/core';
import { StudentService } from '../../../../Services/student.service';
import { Router } from '@angular/router';
import { StudentClassModel } from './../../../../Models/student-class';
import { BranchModel } from './../../../../Models/branch-model';
import { AddStudentModel } from './../../../../Models/add-student-model';
import { StudentClassService } from './../../../../Services/student-class.service';
import { LkpService } from './../../../../Services/lkp.service';
import { AttendanceService } from './../../../../Services/attendance.service';
import { SubmitAttendance } from './../../../../Models/submit-attendance';


@Component({
  selector: 'app-student-attendance',
  templateUrl: './student-attendance.component.html',
  styleUrl: './student-attendance.component.scss'
})
export class StudentAttendanceComponent {
  userId: any;
  p: any = 1;
  students: AddStudentModel[] = [];
  // submitStudent: SubmitAttendance = new SubmitAttendance();
  dateToday: Date = new Date();
  userBranchId: any;
  studentClassDTO: StudentClassModel[] = [];
  classId = 0;
  roleId: any;
  months: BranchModel[] = [];
  monthId = 0;
  years: BranchModel[] = [];
  yearId = 0;
  yearString: any;
  rateNum = 0;
defaultMsg = encodeURIComponent(
  "السلام عليكم ورحمة الله وبركاته،\n" +
  "نحيطكم علمًا بغيابكم اليوم عن مركز العز لتعليم القرآن الكريم. نسأل الله أن تكونوا بخير، ونذكّركم بأهمية المواظبة بالحضور لما فيه من نفع وخير عظيم.\n" +
  "- الغياب له تأثير سلبي على مستوى الطلاب بشكل عام ويُرجى تدارك ما فات من الحلقة والتواصل مع المركز لمعرفة ما فاتك.\n\n" +
  "شرف لنا انضمامك بالمركز معنا✨\n" +
  "وجزاكم الله خيرا 🌷"
);
  constructor(
    private studentService: StudentService,
    private attendanceService: AttendanceService,
    private router: Router,
    private studentsClassService: StudentClassService,
    private lkpService: LkpService
  ) { }
  ngOnInit() {
    // console.log(localStorage.getItem('classIdForSearch'));
    this.getMonths();

    this.getYears();

    this.roleId = localStorage.getItem('roleId')
    this.userId = localStorage.getItem('userId');
    this.userBranchId = localStorage.getItem('branchId');
    this.studentClassDTO = []
    if (localStorage.getItem('roleId') == "1" || localStorage.getItem('roleId') == "4" || localStorage.getItem('roleId') == "2" ) {
      this.studentsClassService.getAllClasses().subscribe(res => {
        this.studentClassDTO = res;
        if (localStorage.getItem('classIdForSearch') != null) {
          this.classId = Number(localStorage.getItem('classIdForSearch'));
          var userIDFilter = this.studentClassDTO.find(x => x.id == this.classId)?.teacherId;
          this.getStudents(userIDFilter);
        } else {
          this.classId = this.studentClassDTO[0].id;
          var userIDFilter = this.studentClassDTO.find(x => x.id == this.classId)?.teacherId;
          this.getStudents(userIDFilter);
        }
      })
      
    } else {
      // localStorage.removeItem('classIdForSearch')
      this.getStudents(this.userId);
    }


  }

  getYears() {
    this.years = [];
    this.lkpService.getAllYears().subscribe(res => {
      var getDate1 = new Date(Date.now());
      this.years = res;
      this.yearId = this.years.find(x => x.name == getDate1.getFullYear().toString())?.id;
      this.yearString = getDate1.getFullYear().toString();
    });
  }
  getMonths() {
    this.months = []
    this.lkpService.getAllMonths().subscribe(res => {

      this.months = res;
      if (localStorage.getItem('monthIdForSearch') != null) {
        this.monthId = Number(localStorage.getItem('monthIdForSearch'));
      } else {
        var getDate1 = new Date(Date.now());
        this.monthId = getDate1.getMonth() + 1;
      }

    })

  }
  getStudents(userIDFilter: any) {
    this.studentService.getAllStudentForAttendance(userIDFilter).subscribe(res => {
      this.students = [];
      this.students = res;
      for (let index = 0; index < this.students.length; index++) {
        if (new Date(this.students[index].lastAttend).setHours(0, 0, 0, 0) == this.dateToday.setHours(0, 0, 0, 0)) {
          this.students[index].attendStatus = true;
        }
        else {
          this.students[index].studentRate = false;
        }
      }
    }
    )
  }
  submitRate(id: any) {
    localStorage.setItem('classIdForSearch', this.classId.toString())
    var submitStudent: SubmitAttendance = new SubmitAttendance();
    
    
    for (let index = 0; index < this.students.length; index++) {
      if (new Date(this.students[index].lastAttend).setHours(0, 0, 0, 0) == this.dateToday.setHours(0, 0, 0, 0) && this.students[index].id == id) {
        submitStudent.studentId = id;
        submitStudent.rate = true;
        submitStudent.id = this.students[index].lastIdStudentAttend;
        submitStudent.attendDate = this.students[index].lastAttend;
        this.attendanceService.addStudentRate(submitStudent).subscribe(res => {
          this.ngOnInit();
        }
        );
      }
    }

  }
  submitAttend(id: number) {
    var submitStudent2: SubmitAttendance = new SubmitAttendance();
    submitStudent2.studentId = id;
    var lastAttendDateFor = this.students.find(x => x.id == id)?.lastAttend;
    if (new Date(lastAttendDateFor != null ? lastAttendDateFor : new Date()).setHours(0, 0, 0, 0) == this.dateToday.setHours(0, 0, 0, 0)) {
    } else {
      localStorage.setItem('classIdForSearch', this.classId.toString())

      this.attendanceService.addAttendance(submitStudent2).subscribe(res => {
        // localStorage.setItem('yearIdForSearch', this.yearId.toString())
        
        // localStorage.setItem('monthIdForSearch', this.monthId.toString());
        this.ngOnInit();
      });
    }
    // this.ngOnInit();
  }
  navigateToDetails(id: any) {
    this.router.navigate(['/students/studentDetails', id])
  }
  pay(id: any, name: any) {
    this.router.navigate(['/students/Pay', id, name])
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
  navigateToSavedKoraan(id: any, name: any) {
    this.router.navigate(['/students/SavedKoraan', id, name])
  }
  onChange(e: any) {
    this.classId = e;
  }
  onSubmit1() {
    var userIDFilter = this.studentClassDTO.find(x => x.id == this.classId)?.teacherId;
    // localStorage.setItem('yearIdForSearch', this.yearId.toString())
    localStorage.setItem('classIdForSearch', this.classId.toString())
    // localStorage.setItem('monthIdForSearch', this.monthId.toString());
    this.getStudents(userIDFilter);
    
  }
  onSubmit2() {
    if (this.classId != 0)
     
      this.userId = this.studentClassDTO.find(x => x.id == this.classId)?.teacherId;
      localStorage.setItem('classIdForSearch', this.classId.toString())
    this.yearString = this.years.find(x => x.id == this.yearId)?.name;
    this.attendanceService.getAllStudentForAttendance(this.userId, this.rateNum, this.monthId, this.yearString)
      .subscribe(res => {
        this.students = [];
        this.students = res
        for (let index = 0; index < this.students.length; index++) {
          if (new Date(this.students[index].lastAttend).setHours(0, 0, 0, 0) == this.dateToday.setHours(0, 0, 0, 0)) {
            this.students[index].attendStatus = true;
          }
          else {
            this.students[index].studentRate = false;
          }
        }
      }
      )
  }
  ngOnDestroy() {
    localStorage.removeItem('classIdForSearch');
    localStorage.removeItem('yearIdForSearch');
    localStorage.removeItem('monthIdForSearch');
  }
}
