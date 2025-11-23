import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FinalMonthlyReportService } from 'src/Services/final-monthly-report.service';
@Component({
  selector: 'app-details-final-endded-parts-report',
  templateUrl: './details-final-endded-parts-report.component.html',
  styleUrl: './details-final-endded-parts-report.component.scss'
})
export class DetailsFinalEnddedPartsReportComponent {
  details:any;
  constructor(private reportService:FinalMonthlyReportService,private route: ActivatedRoute,){
  }
  ngOnInit() {
    this.reportService.getMonthlyReportDetails(this.route.snapshot.paramMap.get('id'),"FinalEnddedPartsReport").subscribe(res=>{
      console.log(res);
      this.details = res;
    })
  }
}
