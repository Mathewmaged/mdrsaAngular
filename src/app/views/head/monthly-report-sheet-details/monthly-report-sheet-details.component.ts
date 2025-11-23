import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportService } from 'src/Services/report.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-monthly-report-sheet-details',
  templateUrl: './monthly-report-sheet-details.component.html',
  styleUrl: './monthly-report-sheet-details.component.scss'
})
export class MonthlyReportSheetDetailsComponent {
  details:any;
  constructor(private reportService:ReportService,private route: ActivatedRoute,){
  }
  ngOnInit() {
    this.reportService.getMonthlyReportDetails(this.route.snapshot.paramMap.get('id')).subscribe(res=>{
      console.log(res);
      this.details = res;
    })
  }
}
