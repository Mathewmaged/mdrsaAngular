import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportService } from 'src/Services/report.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-abrution-student-sheet-details',
  templateUrl: './abrution-student-sheet-details.component.html',
  styleUrl: './abrution-student-sheet-details.component.scss'
})
export class AbrutionStudentSheetDetailsComponent {
  details:any;
  constructor(private reportService:ReportService,private route: ActivatedRoute,){
  }
  ngOnInit() {
    this.reportService.getAbrubtionStudentSheetDetails(this.route.snapshot.paramMap.get('id')).subscribe(res=>{
      console.log(res);
      this.details = res;
    })
  }
}