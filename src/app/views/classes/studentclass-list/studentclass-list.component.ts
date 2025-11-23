import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Router } from '@angular/router';
import { StudentClassModel } from './../../../../Models/student-class';
import { StudentClassService } from './../../../../Services/student-class.service';

@Component({
  selector: 'app-studentclass-list',
  templateUrl: './studentclass-list.component.html',
  styleUrl: './studentclass-list.component.scss'
})
export class StudentclassListComponent { 
  studentClassDTO: StudentClassModel[] = [];
  p:any= 1;
  userRoleId:any
  constructor(private studentClass: StudentClassService,private router: Router,){}
  ngOnInit() {
    this.userRoleId = localStorage.getItem('roleId');
    this.studentClass.getAllClasses().subscribe(res => {
      console.log(res);
      this.studentClassDTO = res;
    }
    );
  }
  navigateToEdit(id:any){
    this.router.navigate(['/studentClass/editClass',id])
  }
  delete(id: any, name: any){
    const confirmDeletion = window.confirm(" تأكيد حذف فصل "+ name);
    if (confirmDeletion) {
      // Proceed with the delete action here
      this.studentClass.deleteClass(id).subscribe(res=>{
        this.ngOnInit()
      }
      );
    
      console.log('Item deleted');
    } else {
      // User canceled the deletion
      alert('Deletion canceled');
    }
  }
}
