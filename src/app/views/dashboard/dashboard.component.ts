import { Component, OnInit } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';

import { DashboardChartsData, IChartProps } from './dashboard-charts-data';
import { Router } from '@angular/router';
import { AdsService } from '../../../Services/ads.service';
import { AdsModel } from '../../../Models/ads-model';

interface IUser {
  name: string;
  state: string;
  registered: string;
  country: string;
  usage: number;
  period: string;
  payment: string;
  activity: string;
  avatar: string;
  status: string;
  color: string;
}

@Component({
  templateUrl: 'dashboard.component.html',
  styleUrls: ['dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  constructor(private chartsData: DashboardChartsData,private router: Router, private adsService: AdsService,) {
  }
  
  cards = [
    { title: 'الفروع', icon: './assets/img/avatars/branches.png' },
    { title: 'الإشراف', icon: './assets/img/avatars/manager.png' },
    { title: 'الفصول', icon: './assets/img/avatars/classes.png' },
    { title: 'اشتراكات شهرية', icon: './assets/img/avatars/Subscriptions.png' },
    { title: 'مصاريف يومية', icon: './assets/img/avatars/Expenses.png' },
    { title: 'المستخدمين', icon: './assets/img/avatars/users.png' }, 
    { title: 'حضور الموظفين', icon: './assets/img/avatars/attendance.png' }, 
    { title: 'الطلاب', icon: './assets/img/avatars/students.png' },
    { title: 'إدارة الاشراف الشهري', icon: './assets/img/avatars/finalReport.png' },
  ];
  public users: IUser[] = [
    {
      name: 'Yiorgos Avraamu',
      state: 'New',
      registered: 'Jan 1, 2021',
      country: 'Us',
      usage: 50,
      period: 'Jun 11, 2021 - Jul 10, 2021',
      payment: 'Mastercard',
      activity: '10 sec ago',
      avatar: './assets/img/avatars/1.jpg',
      status: 'success',
      color: 'success'
    },
    {
      name: 'Avram Tarasios',
      state: 'Recurring ',
      registered: 'Jan 1, 2021',
      country: 'Br',
      usage: 10,
      period: 'Jun 11, 2021 - Jul 10, 2021',
      payment: 'Visa',
      activity: '5 minutes ago',
      avatar: './assets/img/avatars/2.jpg',
      status: 'danger',
      color: 'info'
    },
    {
      name: 'Quintin Ed',
      state: 'New',
      registered: 'Jan 1, 2021',
      country: 'In',
      usage: 74,
      period: 'Jun 11, 2021 - Jul 10, 2021',
      payment: 'Stripe',
      activity: '1 hour ago',
      avatar: './assets/img/avatars/3.jpg',
      status: 'warning',
      color: 'warning'
    },
    {
      name: 'Enéas Kwadwo',
      state: 'Sleep',
      registered: 'Jan 1, 2021',
      country: 'Fr',
      usage: 98,
      period: 'Jun 11, 2021 - Jul 10, 2021',
      payment: 'Paypal',
      activity: 'Last month',
      avatar: './assets/img/avatars/4.jpg',
      status: 'secondary',
      color: 'danger'
    },
    {
      name: 'Agapetus Tadeáš',
      state: 'New',
      registered: 'Jan 1, 2021',
      country: 'Es',
      usage: 22,
      period: 'Jun 11, 2021 - Jul 10, 2021',
      payment: 'ApplePay',
      activity: 'Last week',
      avatar: './assets/img/avatars/5.jpg',
      status: 'success',
      color: 'primary'
    },
    {
      name: 'Friderik Dávid',
      state: 'New',
      registered: 'Jan 1, 2021',
      country: 'Pl',
      usage: 43,
      period: 'Jun 11, 2021 - Jul 10, 2021',
      payment: 'Amex',
      activity: 'Yesterday',
      avatar: './assets/img/avatars/6.jpg',
      status: 'info',
      color: 'dark'
    }
  ];
  admin: boolean = false;
  sh2on: boolean  = false;
  teacher: boolean = false;
  public mainChart: IChartProps = {};
  public chart: Array<IChartProps> = [];
  public trafficRadioGroup = new UntypedFormGroup({
    trafficRadio: new UntypedFormControl('Month')
  });
  public items = <any>[];
  showAd = false;
  adsList: AdsModel[] = [];
  ngOnInit(): void {
    this.loadAds();
    
    this.initCharts();
   if (localStorage.getItem('roleId') == "1" || localStorage.getItem('roleId') == "4")
    this.admin = true;
       else if (localStorage.getItem('roleId') == "2")
         this.sh2on = true;
       else
         this.teacher = true;
  }
  loadAds() {
    this.adsService.getAllAdds().subscribe({
      next: (data) => {this.adsList = data
        
        if (localStorage.getItem('showAd') === '1' && this.adsList.length > 0) {
    this.showAd = true;
    localStorage.removeItem('showAd');
  }
      },
      error: (err) => console.error(err)
    });
  }

  initCharts(): void {
    this.mainChart = this.chartsData.mainChart;
  }

  setTrafficPeriod(value: string): void {
    this.trafficRadioGroup.setValue({ trafficRadio: value });
    this.chartsData.initMainChart(value);
    this.initCharts();
  }
  navigateToScreen(screenName:string){
    this.router.navigate([screenName])
  }
}
