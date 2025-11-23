import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sub-home-user',
  templateUrl: './sub-home-user.component.html',
  styleUrl: './sub-home-user.component.scss'
})
export class SubHomeUserComponent {
cards = [
    { title: 'المستخدمين', icon: './assets/img/avatars/users.png' },
    { title: 'اضافة مستخدم', icon: './assets/img/avatars/adduser.png' },
    // { title: 'عرض اجمالي الاشتراكات', icon: './assets/img/avatars/totalsub.png' },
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
    this.router.navigate(['/users/' + screenName])
  }

}