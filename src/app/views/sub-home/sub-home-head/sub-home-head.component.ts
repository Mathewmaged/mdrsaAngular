import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sub-home-head',
  // standalone: true,
  // imports: [CommonModule],
  templateUrl: './sub-home-head.component.html',
  styleUrl: './sub-home-head.component.scss'
})
export class SubHomeHeadComponent {
 cards = [
    { title: 'تقرير الطلاب المنقطعين', icon: './assets/img/avatars/abruptionReport.png' },
    { title: 'تقرير الطلاب الجدد', icon: './assets/img/avatars/newStudentReport.png' },
    { title: 'تقرير الطلاب ختمة الاجزاء', icon: './assets/img/avatars/endpartReport.png' },
    { title: 'تقرير الاجتماع الشهري', icon: './assets/img/avatars/monthlyMettingReport.png' },
    { title: 'تقرير التقييم الشهري للمعلمات', icon: './assets/img/avatars/evaluationReport.png' },
    // { title: 'المستخدمين', icon: './assets/img/avatars/users.png' }, 
    // { title: 'حضور الموظفين', icon: './assets/img/avatars/attendance.png' }, 
    // { title: 'الطلاب', icon: './assets/img/avatars/students.png' },
  ];
  admin: boolean = false;
  sh2on: boolean  = false;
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

  navigateToScreen(screenName:string){
    this.router.navigate(['/Head/'+screenName])
  }

}