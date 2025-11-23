import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sub-home-monthly-subscription',
  // standalone: true,
  // imports: [CommonModule],
  templateUrl: './sub-home-monthly-subscription.component.html',
  styleUrl: './sub-home-monthly-subscription.component.scss'
})
export class SubHomeMonthlySubscriptionComponent {
  cards = [
    { title: 'عرض اشتراكات شهرية', icon: './assets/img/avatars/Subscriptions.png' },
    { title: 'اضافة اشتراكات شهرية', icon: './assets/img/avatars/addmonth.png' },
    { title: 'عرض اجمالي الاشتراكات', icon: './assets/img/avatars/totalsub.png' },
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
    this.router.navigate(['/Subscriptions/' + screenName])
  }

}