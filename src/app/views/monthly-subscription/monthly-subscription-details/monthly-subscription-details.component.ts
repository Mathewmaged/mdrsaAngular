import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MonthlySubscriptionService } from 'src/Services/monthly-subscription.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-monthly-subscription-details',
  // standalone: true,
  // imports: [CommonModule],
  templateUrl: './monthly-subscription-details.component.html',
  styleUrl: './monthly-subscription-details.component.scss'
})
export class MonthlySubscriptionDetailsComponent {
  details:any;
  constructor(private reportService:MonthlySubscriptionService,private route: ActivatedRoute,){
  }
  ngOnInit() {
    this.reportService.StudentMonthlySubscriptionDetails(this.route.snapshot.paramMap.get('id')).subscribe(res=>{
      console.log(res);
      this.details = res;
    })
  }
}
