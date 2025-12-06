import { Component } from '@angular/core';
import { AuthorizeService } from '../../../../../src/Services/authorize.service';
import { UserModel } from '../../../../Models/user-model'
import { ToasterPlacement } from '@coreui/angular';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  userName: string | undefined;
  password: string | undefined;
  user: UserModel = new UserModel;
  localStorage!: Storage;
  errorMsg!: string | "";
  toastStatus = false;
  positions = Object.values(ToasterPlacement);
  position = ToasterPlacement.TopCenter;
  positionStatic = ToasterPlacement.Static;
  // showAd = false;
  constructor(private authorizeService: AuthorizeService,
    private router: Router,
  ) { }
  ngOnInit() {
  }
  async onSubmit(_form: any, event: any) {
    this.toastStatus = false;
    this.user.password = _form.password;
    this.user.userName = _form.userName;
    this.authorizeService.login(this.user).subscribe(res => {
      if (res != null && res != true) {
        // console.log(res);
        // setTimeout(() => {
        //   this.showAd = true;
        //           console.log(this.showAd);
        // }, 500);
        // console.log(this.showAd);
        
        localStorage.setItem('roleId', res.roleId)
        localStorage.setItem('branchId', res.branchId)
        localStorage.setItem('userName', res.userName)
        localStorage.setItem('userId', res.userId)
          localStorage.setItem('showAd', '1');

        if (res.roleId == 1) {
          this.router.navigate(['/dashboard'])
        } else if (res.roleId == 2) {
          this.router.navigate(['/dashboard'])

        } else if (res.roleId == 3) {
          this.router.navigate(['/dashboard'])
        }
        else if (res.roleId == 4) {
          this.router.navigate(['/dashboard'])
        }
        else {
          this.router.navigate(['/500'])
        }
      }
      else {
        this.toastStatus = true;
        this.errorMsg = "حدث خطا المستخدم غير موجود"
      }
    }
    );
  }
}
