import { Component } from '@angular/core';
import { AuthorizeService } from '../../../../../src/Services/authorize.service';
import { UserModel } from '../../../../../src/Models/user-model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-users-list',
  // standalone: true,
  // imports: [CommonModule],
  templateUrl: './users-list.component.html',
  styleUrl: './users-list.component.scss'
})
export class UsersListComponent {
  user: UserModel[] = [];
  p:any= 1;
  roleId:any;
  constructor(private authorizeService: AuthorizeService,
    private router: Router){}
  ngOnInit() {
    this.roleId = localStorage.getItem('roleId');
    this.authorizeService.getAllUsers().subscribe(res => {
      console.log(res);
      this.user = res;
    }
    );
  }
  delete(id: any, name: any){
    const confirmDeletion = window.confirm(" تأكيد حذف الموظف/ة "+ name);
    if (confirmDeletion) {
      // Proceed with the delete action here
      this.authorizeService.deleteUser(id).subscribe(res=>{
        this.ngOnInit()
      }
      );
    
      console.log('Item deleted');
    } else {
      // User canceled the deletion
      console.log('Deletion canceled');
    }
  }

  navigateToEdit(id:any){
    this.router.navigate(['/users/editUser',id])
  }
  navigateToDetails(id:any){
    this.router.navigate(['/users/userDetails',id])
  }
}
