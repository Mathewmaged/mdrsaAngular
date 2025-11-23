import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportService } from 'src/Services/report.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-new-student-sheet-details',
  templateUrl: './new-student-sheet-details.component.html',
  styleUrl: './new-student-sheet-details.component.scss'
})
export class NewStudentSheetDetailsComponent {
  details:any;
  constructor(private reportService:ReportService,private route: ActivatedRoute,){
  }
  ngOnInit() {
    ;
    this.reportService.getNewStudentSheetDetails(this.route.snapshot.paramMap.get('id')).subscribe(res=>{
      console.log(res);
      this.details = res;
    })
  }
}
