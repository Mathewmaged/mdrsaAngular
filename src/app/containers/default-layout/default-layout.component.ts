import { Component } from '@angular/core';

import { navItems, navItemsmanager, navItemsSh2on, navItemsTeacher } from './_nav';

@Component({
  selector: 'app-dashboard',
  templateUrl: './default-layout.component.html',
  styleUrls: ['./default-layout.component.scss'],
})
export class DefaultLayoutComponent {

  public navItems: any;

  constructor() { }
  ngOnInit() {
    if (localStorage.getItem('roleId') == "1" )
      this.navItems = navItems;
    else if(localStorage.getItem('roleId') == "4")
      this.navItems = navItemsmanager;
    else if (localStorage.getItem('roleId') == "2")
      this.navItems = navItemsSh2on;
    else
      this.navItems = navItemsTeacher;
  }
}
