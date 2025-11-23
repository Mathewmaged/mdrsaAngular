import { Component } from '@angular/core';
import { BranchModel } from '../../../../Models/branch-model'
import { UserModel } from '../../../../Models/user-model'
import { ToasterPlacement } from '@coreui/angular';
import { AuthorizeService } from 'src/Services/authorize.service';
import { BranchService } from 'src/Services/branch.service';
@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  brancehs: BranchModel[] = [];
  roles: any[] = [];
  BranchId = 0;
  RoleId = 0;
  userName: string | undefined;
  password: string | undefined;
  confirmPass: string | undefined;
  toastStatus = false;
  positions = Object.values(ToasterPlacement);
  position = ToasterPlacement.TopCenter;
  positionStatic = ToasterPlacement.Static;
  user: UserModel = new UserModel;
  errorMsg!: string | "";
  constructor(private authorizeService: AuthorizeService, private branchService: BranchService) { }
  ngOnInit() {
    this.branchService.getAllBranches().subscribe(res => {
      this.brancehs = res;
      this.BranchId = this.brancehs[0].id;
    }
    );
    this.authorizeService.getAllRoles().subscribe(res => {
      this.roles = res;
      this.RoleId = this.roles[0].id;
    }
    );
  }

  onSubmit(_form: any, event: any) {
    if (this.password != this.confirmPass) {
      this.toastStatus = true;
      this.errorMsg = "كلمة المرور غير متطابقة"
    } else {
      this.user.branchId = this.BranchId;
      this.user.roleId = this.RoleId;
      this.user.password = _form.password;
      this.user.userName = _form.userName;
      this.authorizeService.addUser(this.user).subscribe(res => {
        if (res != true) {
          this.errorMsg = "حدث خطا اثناء التسجيل"
        }
        else {

        }
      });


    }


  }

}
