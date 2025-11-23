import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { LkpService } from 'src/Services/lkp.service';
import { SavedPartModel } from './../../../../Models/saved-part-model';
import { SavedPartsService } from './../../../../Services/saved-parts.service';

@Component({
  selector: 'app-student-saved-koraan',
  templateUrl: './student-saved-koraan.component.html',
  styleUrl: './student-saved-koraan.component.scss'
})
export class StudentSavedKoraanComponent {
  koraanParts:any[] = [];
  koraanPartId = 0;
  msg = "ادخل هذا الحقل";
  notes:any;
  customStylesValidated = false;
  studentName:any;
  userId:any;
  savedPart: SavedPartModel = new SavedPartModel()
  constructor(
    private route: ActivatedRoute,
     private SavedPartsServiceService:SavedPartsService,
    private lkpService: LkpService,
    private router: Router,
    // private studentsClassService:StudentClassService
    ){

  }
  ngOnInit() {
    this.userId = localStorage.getItem('userId');
    this.studentName = this.route.snapshot.paramMap.get('name');
    this.lkpService.getAllGetKoraanParts().subscribe(res => {
      this.koraanParts = res;
    });

  }
  onSubmit1() {
    this.customStylesValidated = true;
    if(this.koraanPartId != 0){
      this.savedPart.teacherId = this.userId;
      this.savedPart.teacherNotes = this.notes;
      this.savedPart.studentId = this.route.snapshot.paramMap.get('id');
      this.savedPart.lkpKoraanPartsId = this.koraanPartId;
      this.SavedPartsServiceService.AddTeacherSavedPart(this.savedPart).subscribe(res=>{
        if(res == true){
          this.router.navigate(['/students/attendance'])
        }
      })
    }
  }
}
