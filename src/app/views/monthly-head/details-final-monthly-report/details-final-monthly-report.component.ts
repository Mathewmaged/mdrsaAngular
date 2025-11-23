import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FinalMonthlyReportService } from 'src/Services/final-monthly-report.service';
@Component({
  selector: 'app-details-final-monthly-report',
  templateUrl: './details-final-monthly-report.component.html',
  styleUrl: './details-final-monthly-report.component.scss'
})
export class DetailsFinalMonthlyReportComponent {
  details:any;
  constructor(private reportService:FinalMonthlyReportService,private route: ActivatedRoute,){
  }
  ngOnInit() {
    this.reportService.getMonthlyReportDetails(this.route.snapshot.paramMap.get('id'),"FinalMonthlyReport").subscribe(res=>{
      console.log(res);
      this.details = res;
    })
  }
}

