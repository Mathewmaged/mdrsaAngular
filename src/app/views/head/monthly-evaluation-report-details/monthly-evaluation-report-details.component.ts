import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportService } from 'src/Services/report.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-monthly-evaluation-report-details',
  templateUrl: './monthly-evaluation-report-details.component.html',
  styleUrl: './monthly-evaluation-report-details.component.scss'
})
export class MonthlyEvaluationReportDetailsComponent {
  details:any;
  p:any= 1;
  selectedData:any;
  constructor(private reportService:ReportService,private route: ActivatedRoute,){
  }
  ngOnInit() {
    this.reportService.getMonthlyEvaluationReportDetails(this.route.snapshot.paramMap.get('id')).subscribe(res=>{
      console.log(res);
      this.details = res;
    })
  }
  navigateToDetails(data:any){
    console.log(data);
    
    this.selectedData = data;
    
  }
}
