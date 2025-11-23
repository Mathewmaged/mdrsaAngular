import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SavedPartsService } from 'src/Services/saved-parts.service';
import { SavedPartModel } from 'src/Models/saved-part-model';

@Component({
  selector: 'app-saced-waiting-list',
  templateUrl: './saced-waiting-list.component.html',
  styleUrl: './saced-waiting-list.component.scss'
})
export class SacedWaitingListComponent {
  userBranchId: any;
  waittingList:SavedPartModel[] = [];
  p:any= 1;
  student:SavedPartModel =  new SavedPartModel();
  
  constructor(
    // private route: ActivatedRoute,
     private SavedPartsServiceService:SavedPartsService){

     }
  ngOnInit() {
    this.userBranchId = localStorage.getItem('branchId');
    this.SavedPartsServiceService.getWattingList(this.userBranchId).subscribe(res=>{
      this.waittingList = res;
    })
  }
  navigateToEdit(id:any){
     
    this.student =  this.waittingList.filter(x=> x.id == id)[0];
    this.student.headId =  localStorage.getItem('userId');
    this.SavedPartsServiceService.updateSavedPart(this.student).subscribe(res=> this.ngOnInit()
    )
    
  }
}
