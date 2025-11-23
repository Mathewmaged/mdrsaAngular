import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sub-home-branch',
  // standalone: true,
  // imports: [CommonModule],
  templateUrl: './sub-home-branch.component.html',
  styleUrl: './sub-home-branch.component.scss'
})
export class SubHomeBranchComponent {
  cards = [
    { title: 'الفروع', icon: './assets/img/avatars/branches.png' },
    { title: 'اضافة فرع', icon: './assets/img/avatars/addbranch.png' },
    // { title: 'الفصول', icon: './assets/img/avatars/classes.png' },
    // { title: 'اشتراكات شهرية', icon: './assets/img/avatars/Subscriptions.png' },
    // { title: 'مصاريف يومية', icon: './assets/img/avatars/Expenses.png' },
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
   if (localStorage.getItem('roleId') == "1")
    this.admin = true;
       else if (localStorage.getItem('roleId') == "2")
         this.sh2on = true;
       else
         this.teacher = true;
  }

  navigateToScreen(screenName:string){
    this.router.navigate(['/branches/'+screenName])
  }

}
