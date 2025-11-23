import { Component } from '@angular/core';
import { FinalMonthlyReportService } from '../../../../Services/final-monthly-report.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-details-final-abruption-student-report',
  templateUrl: './details-final-abruption-student-report.component.html',
  styleUrl: './details-final-abruption-student-report.component.scss'
})
export class DetailsFinalAbruptionStudentReportComponent {
details:any;
  constructor(private reportService:FinalMonthlyReportService,private route: ActivatedRoute,){
  }
  ngOnInit() {
    this.reportService.getMonthlyReportDetails(this.route.snapshot.paramMap.get('id'),"FinalAbruptionStudentReport").subscribe(res=>{
      console.log(res);
      this.details = res;
    })
  }
}
