import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FinalMonthlyReportService } from 'src/Services/final-monthly-report.service';
@Component({
  selector: 'app-details-final-monthly-evaluation',
  templateUrl: './details-final-monthly-evaluation.component.html',
  styleUrl: './details-final-monthly-evaluation.component.scss'
})
export class DetailsFinalMonthlyEvaluationComponent {
  details:any;
  constructor(private reportService:FinalMonthlyReportService,private route: ActivatedRoute,){
  }
  ngOnInit() {
    this.reportService.getMonthlyReportDetails(this.route.snapshot.paramMap.get('id'),"FinalMonthlyEvaluation").subscribe(res=>{
      console.log(res);
      this.details = res;
    })
  }
}
