import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FinalMonthlyReportService } from 'src/Services/final-monthly-report.service';

@Component({
  selector: 'app-details-final-new-student-report',
  templateUrl: './details-final-new-student-report.component.html',
  styleUrl: './details-final-new-student-report.component.scss'
})
export class DetailsFinalNewStudentReportComponent {
  details:any;
  constructor(private reportService:FinalMonthlyReportService,private route: ActivatedRoute,){
  }
  ngOnInit() {
    this.reportService.getMonthlyReportDetails(this.route.snapshot.paramMap.get('id'),"FinalNewStudentReport").subscribe(res=>{
      console.log(res);
      this.details = res;
    })
  }
}
