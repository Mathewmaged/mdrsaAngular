import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sub-home-user-attendance',
  templateUrl: './sub-home-user-attendance.component.html',
  styleUrl: './sub-home-user-attendance.component.scss'
})
export class SubHomeUserAttendanceComponent {
cards = [
    { title: 'كشف حضور الموظفين', icon: './assets/img/avatars/userattendace.png' },
    { title:'تسجيل حضور الموظفين', icon: './assets/img/avatars/attendance.png' },
    // { title:'اضافة طالب', icon: './assets/img/avatars/addstudent.png' },
    // { title: 'تقرير الاجتماع الشهري', icon: './assets/img/avatars/monthlyMettingReport.png' },
    // { title: 'تقرير التقييم الشهري للمعلمات', icon: './assets/img/avatars/evaluationReport.png' },
    // { title: 'المستخدمين', icon: './assets/img/avatars/users.png' }, 
    // { title: 'حضور الموظفين', icon: './assets/img/avatars/attendance.png' }, 
    // { title: 'الطلاب', icon: './assets/img/avatars/students.png' },
  ];
  admin: boolean = false;
  sh2on: boolean = false;
  teacher: boolean = false;
  constructor(private router: Router,) { }
  ngOnInit(): void {
    // this.initCharts();
    if (localStorage.getItem('roleId') == "1" || localStorage.getItem('roleId') == "4")
      this.admin = true;
    else if (localStorage.getItem('roleId') == "2")
      this.sh2on = true;
    else
      this.teacher = true;
  }

  navigateToScreen(screenName: string) {
    this.router.navigate(['/userAttendance/' + screenName])
  }

}