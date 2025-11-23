import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { BranchModel } from 'src/Models/branch-model';
import { MonthlySubscriptionReport } from 'src/Models/monthly-subscription-report';
import { MonthlySubscriptionStudents } from 'src/Models/monthly-subscription-students';
import { StudentClassModel } from 'src/Models/student-class';
import { BranchService } from 'src/Services/branch.service';
import { MonthlySubscriptionService } from 'src/Services/monthly-subscription.service';
import { StudentClassService } from 'src/Services/student-class.service';
import { StudentService } from 'src/Services/student.service';

@Component({
  selector: 'app-update-monthly-subscription',
  templateUrl: './update-monthly-subscription.component.html',
  styleUrl: './update-monthly-subscription.component.scss'
})
export class UpdateMonthlySubscriptionComponent {
  userBranchId:any;
  customStylesValidated = false;
  msg = "ادخل هذا الحقل"
  userId:any;
  roleId:any;
  title:any;
  notes:any;
  brancehs: BranchModel[] = [];
  monthlySubscriptionReport: MonthlySubscriptionReport = new MonthlySubscriptionReport()
  dynamicArray: MonthlySubscriptionStudents[]=[]
  newDynamic: MonthlySubscriptionStudents = new MonthlySubscriptionStudents();
  BranchId: any = 0;
  rows: any[] = [];
  accountantCheck:any = false;
  studentAffairsCheck:any = false;
  adminCheck:any = false;
  details:any;
  multiArray = [
    [
      { cellValue: this.dynamicArray },
    ]
  ];
  classes:StudentClassModel[] =[];
  constructor(private monthlySubscriptionService:MonthlySubscriptionService,private router: Router,
    private branchService: BranchService,private studentClassService: StudentClassService,private route: ActivatedRoute,
    private studentService:StudentService
  ){this.rows = this.multiArray; }
  ngOnInit() {
    // this.userBranchId = localStorage.getItem('branchId');
    this.monthlySubscriptionService.StudentMonthlySubscriptionDetails(this.route.snapshot.paramMap.get('id')).subscribe(res=>{
      console.log(res);
      this.details = res;
      // this.BranchId = this.details.BranchId
      
      this.monthlySubscriptionReport.branchId = this.BranchId = this.details.branchId;
      this.title = this.details.title;
      this.userId = this.details.userId;
      this.notes = this.details.notes;
      this.monthlySubscriptionReport.accountantCheck = this.accountantCheck = this.details.accountantCheck;
      this.monthlySubscriptionReport.adminCheck = this.adminCheck = this.details.adminCheck;
      this.monthlySubscriptionReport.studentAffairsCheck = this.studentAffairsCheck = this.details.studentAffairsCheck;
      this.rows = this.details.studentsMonthlySubscription;
    })
    this.userId =localStorage.getItem('userId');
    this.roleId = localStorage.getItem('roleId');
    if(this.roleId == "1"){
     
      this.branchService.getAllBranches().subscribe(res => {
        this.brancehs = res;
        this.BranchId = this.brancehs[0].id;
        this.studentClassService.getAllClassesByBranchId(this.BranchId).subscribe(res=>{
          this.classes = res;
          this.getAllStudents(this.classes[0].id,0)
        })
      }
      );
      
    }
    else{
    this.userBranchId = localStorage.getItem('branchId');
    this.BranchId = this.userBranchId
    this.studentClassService.getAllClassesByBranchId(this.BranchId).subscribe(res=>{
      this.classes = res;
      this.getAllStudents(this.classes[0].id,0)
    })
    }

  }
  changeBranch(){
    this.classes = []
    this.studentClassService.getAllClassesByBranchId(this.BranchId).subscribe(res=>{
      this.classes = res;
      console.log(this.classes);
      this.getAllStudents(this.classes[0].id,0)
    })
  }
  DeleteInput(input:any, event:any) {
    event.preventDefault();
    const index = this.multiArray.indexOf(input);
    if (this.multiArray.length > 1)
      this.multiArray.splice(index, 1);

  }
  addInput(data:any, event:any) {
    event.preventDefault();
    if(data[0] == undefined || data[0].cellValue != null ){
    }else{
      this.multiArray.push([]);
    }
  }
  getAllStudents(classId:any, i:any) {
    this.rows[i].students = [];
    this.studentService.getAllStudentWithClasshId(classId).subscribe(
      res => {
        this.rows[i].students = res;
        console.log(res);
        
      }
    );
  }
  onSubmit1(){
    // console.log(this.multiArray);
    this.customStylesValidated = true;
    // if(this.multiArray[0][0].cellValue != null){}
    // else{
    //  for (let index = 0; index < this.multiArray.length; index++) {
    //   this.newDynamic = new MonthlySubscriptionStudents()
    //   this.newDynamic.studentd = this.multiArray[index][1];
    //   this.newDynamic.cost = this.multiArray[index][2];
    //   this.newDynamic.notes = this.multiArray[index][3];
    //   this.monthlySubscriptionReport.studentsMonthlySubscription.push(this.newDynamic);
    //  }
    this.monthlySubscriptionReport.id = this.route.snapshot.paramMap.get('id');
     this.monthlySubscriptionReport.branchId = this.BranchId;
     this.monthlySubscriptionReport.title = this.title;
     this.monthlySubscriptionReport.userId = this.userId;
     this.monthlySubscriptionReport.notes = this.notes;
     this.monthlySubscriptionReport.accountantCheck = this.accountantCheck;
     this.monthlySubscriptionReport.adminCheck = this.adminCheck;
     this.monthlySubscriptionReport.studentAffairsCheck = this.studentAffairsCheck;
     this.monthlySubscriptionService.UpdateStudentMonthlySubscriptionDTO(this.monthlySubscriptionReport).subscribe(res=>{
      if(res == true){this.router.navigate(['/Subscriptions/listSubscriptions'])}
     });
    // }
  }
}
