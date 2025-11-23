import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportService } from 'src/Services/report.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-endded-report-sheet-details',
  templateUrl: './endded-report-sheet-details.component.html',
  styleUrl: './endded-report-sheet-details.component.scss'
})
export class EnddedReportSheetDetailsComponent {
  details:any;
  constructor(private reportService:ReportService,private route: ActivatedRoute,){
  }
  ngOnInit() {
    this.reportService.getEnddedParttSheetDetails(this.route.snapshot.paramMap.get('id')).subscribe(res=>{
      console.log(res);
      this.details = res;
    })
  }
}