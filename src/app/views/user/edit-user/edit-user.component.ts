import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToasterPlacement } from '@coreui/angular';
import { BranchModel } from 'src/Models/branch-model';
import { UserModel } from 'src/Models/user-model';
import { AuthorizeService } from 'src/Services/authorize.service';
import { BranchService } from 'src/Services/branch.service';
import { LkpService } from 'src/Services/lkp.service';

@Component({
  selector: 'app-edit-user',
  templateUrl: './edit-user.component.html',
  styleUrl: './edit-user.component.scss'
})
export class EditUserComponent {
  customStylesValidated = false;
  brancehs: BranchModel[] = [];
  roles: any[] = [];
  BranchId = 0;
  RoleId = 0;
  userName: string | undefined;
  password: string | undefined;
  confirmPass: string | undefined;
  toastStatus = false;
  suceesToasts = false;
  positions = Object.values(ToasterPlacement);
  position = ToasterPlacement.TopCenter;
  positionStatic = ToasterPlacement.Static;
  user: UserModel = new UserModel;
  errorMsg!: string | "";
  msg = "ادخل هذا الحقل"
  active:any;
  socialStauts: BranchModel[] = [];
  socialStatusIdId = 0;
  age = 0;
  date:any;
  address:any;
  jobDate:any;
  phone:any;
  phoneNumber:any;
  savedKoraan:any;
  qualification:any;
  extraQualification:any;
  constructor(private authorizeService: AuthorizeService, 
    private branchService: BranchService,
    private router: Router,
    private lkpService:LkpService, 
    private route: ActivatedRoute,) { }
  ngOnInit() {
    this.branchService.getAllBranches().subscribe(res => {
      this.brancehs = res;
      // this.BranchId = this.brancehs[0].id;
    });

    this.authorizeService.getAllRoles().subscribe(res => {
      this.roles = res;
      // this.RoleId = this.roles[0].id;
    });
    this.lkpService.getAllSocialStatus().subscribe(res => {
      this.socialStauts = res;
      this.socialStatusIdId = this.socialStauts[0].id;
    }
    );
    this.authorizeService.getUserById(this.route.snapshot.paramMap.get('id')).subscribe(res=>{console.log(res);
      this.user = res;
      this.userName = this.user.userName;
      this.password = this.user.password;
      this.BranchId = this.user.branchId;
      this.RoleId = this.user.roleId;
      this.confirmPass = this.user.password;
      this.active = this.user.active;
      this.socialStatusIdId = this.user.socialStatushId;
      this.address = this.user.address;
      this.age = this.user.age;
      this.phone = this.user.phone;
      this.phoneNumber = this.user.phoneNumber;
      this.date = this.user.birthdate;
      this.jobDate = this.user.jobDate;
      this.qualification = this.user.qualification;
      this.extraQualification = this.user.extraQualification;
      this.savedKoraan = this.user.savedKoraan;

    })
  }
  onSubmit(_form: any, event: any) {
    this.customStylesValidated = true;
    if (this.password != this.confirmPass) {
      this.toastStatus = true;
      this.errorMsg = "كلمة المرور غير متطابقة"
    } else {
      // this.user.userId = this.route.snapshot.paramMap.get('id')
      this.user.branchId = this.BranchId;
      this.user.roleId = this.RoleId;
      this.user.password = _form.password;
      this.user.userName = _form.userName;
      this.user.active = this.active;
      this.user.age = this.age;
      this.user.birthdate = this.date
      this.user.address = this.address;
      this.user.socialStatushId = this.socialStatusIdId;
      this.user.jobDate = this.jobDate;
      this.user.phone = this.phone;
      this.user.phoneNumber = this.phoneNumber;
      this.user.savedKoraan = this.savedKoraan;
      this.user.qualification = this.qualification;
      this.user.extraQualification = this.extraQualification;
      this.authorizeService.updateUser(this.user).subscribe(res => {
        if (res != true) {
          this.errorMsg = "حدث خطا اثناء التسجيل"
          this.toastStatus = true;
        }
        else {
          this.suceesToasts = true;
          this.router.navigate(['/users/usersList'])
        }
      });


    }
  }
}
