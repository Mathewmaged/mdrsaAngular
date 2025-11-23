import { Component } from '@angular/core';
import { BranchModel } from 'src/Models/branch-model';
import { ToasterPlacement } from '@coreui/angular';
import { UserModel } from 'src/Models/user-model';
import { AuthorizeService } from 'src/Services/authorize.service';
import { BranchService } from 'src/Services/branch.service';
import { Router } from '@angular/router';
import { LkpService } from 'src/Services/lkp.service';

@Component({
  selector: 'app-add-user',
  templateUrl: './add-user.component.html',
  styleUrl: './add-user.component.scss'
})
export class AddUserComponent {
  customStylesValidated = false;
  brancehs: BranchModel[] = [];
  socialStauts: BranchModel[] = [];
  socialStatusIdId = 0;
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
  age = 0;
  date:any;
  address:any;
  jobDate:any;
  phone:string | undefined;
  phoneNumber:string | undefined;;
  savedKoraan:any;
  qualification:any;
  extraQualification:any;
  constructor(private authorizeService: AuthorizeService, private branchService: BranchService,
    private lkpService:LkpService,
    private router: Router
    ) { }
  ngOnInit() {
    this.branchService.getAllBranches().subscribe(res => {
      this.brancehs = res;
      this.BranchId = this.brancehs[0].id;
    }
    );

    this.lkpService.getAllSocialStatus().subscribe(res => {
      this.socialStauts = res;
      this.socialStatusIdId = this.socialStauts[0].id;
    }
    );
    this.authorizeService.getAllRoles().subscribe(res => {
      this.roles = res;
      this.RoleId = this.roles[0].id;
    }
    );
  }

  onSubmit(_form: any, event: any) {
    this.customStylesValidated = true;
    this.toastStatus = false;
    if (this.password != this.confirmPass || ( this.password == null || this.password == "" || this.password == undefined)) {
      this.toastStatus = true;
      this.errorMsg = "كلمة المرور غير متطابقة"
    }else if(this.phone == undefined || this.phone == '' || this.phoneNumber == '' || this.phoneNumber == undefined){
      this.toastStatus = true;
      this.errorMsg = "ادخل جميع الحقول المطلوبة"
    }  else {
      this.user.branchId = this.BranchId;
      this.user.roleId = this.RoleId;
      this.user.password = _form.password;
      this.user.userName = _form.userName;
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
      this.authorizeService.addUser(this.user).subscribe(res => {
        console.log(res);
        
        if (res == false) {
          this.errorMsg = "حدث خطا اثناء التسجيل"
          this.toastStatus = true;
        }
        else if (res == true) {
          this.suceesToasts = true;
          this.router.navigate(['/users/usersList'])
        }
        else{
          
          this.errorMsg = "اسم المستخدم موجود بالفعل اختر اسم اخر"
          this.toastStatus = true;
        }
      });


    }
  }
  saveAndAdd() {
    this.customStylesValidated = true;
    this.toastStatus = false;
    
    if (this.password != this.confirmPass || ( this.password == null || this.password == "" || this.password == undefined)) {
      this.toastStatus = true;
      this.errorMsg = "كلمة المرور غير متطابقة"
    }
    else if(this.phone == undefined || this.phone == '' || this.phoneNumber == '' || this.phoneNumber == undefined){
      this.toastStatus = true;
      this.errorMsg = "ادخل جميع الحقول المطلوبة"
    } else {
      this.user.branchId = this.BranchId;
      this.user.roleId = this.RoleId;
      this.user.password = this.password;
      this.user.userName = this.userName;
      this.user.age = this.age;
      this.user.birthdate = this.date
      this.user.address = this.address;
      this.user.jobDate = this.jobDate;
      this.user.phone = this.phone;
      this.user.phoneNumber = this.phoneNumber;
      this.user.savedKoraan = this.savedKoraan;
      this.user.qualification = this.qualification;
      this.user.extraQualification = this.extraQualification
      this.user.socialStatushId = this.socialStatusIdId;
      this.authorizeService.addUser(this.user).subscribe(res => {
        if (res != true) {
          this.errorMsg = "حدث خطا اثناء التسجيل"
          this.toastStatus = true;
        }
        else {
          this.suceesToasts = true;
          this.BranchId = 0;
          this.RoleId = 0;
          this.age = 0;
          this.socialStatusIdId = 0;
          this.address = "";
          this.extraQualification = "";
          this.savedKoraan = "";
          this.qualification = "";
          this.date = null;
          this.jobDate = null;
          this.phone = "";
          this.phoneNumber = "";
          this.password = '';
          this.userName = '';
          this.confirmPass  = '';
          this.onReset1();
          // this.router.navigate(['/users/usersList'])
        }
      });


    }
  }
  onReset1() {
    this.customStylesValidated = false;
    console.log('Reset... 1');
  }
}
