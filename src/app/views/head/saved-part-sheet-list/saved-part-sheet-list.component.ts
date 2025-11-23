import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LkpService } from 'src/Services/lkp.service';
import { StudentClassService } from 'src/Services/student-class.service';
import { BranchModel } from 'src/Models/branch-model';
import { StudentClassModel } from 'src/Models/student-class';
import { BranchService } from 'src/Services/branch.service';
import { SavedPartReportSearch } from './../../../../Models/saved-part-report-search';
import { ReportService } from 'src/Services/report.service';

@Component({
  selector: 'app-saved-part-sheet-list',
  templateUrl: './saved-part-sheet-list.component.html',
  styleUrl: './saved-part-sheet-list.component.scss'
})
export class SavedPartSheetListComponent {
  p:any= 1;
  BranchId :any;
  studentClassDTO: StudentClassModel[] = [];
  classId = 0;
  studentCategories: BranchModel[] = [];
  studentCategoryId = 0;
  attendStatus: any = null;
  months: BranchModel[] = [];
  monthId = 0;
  years: BranchModel[] = [];
  yearId :any;
  roleId:any;
  brancehs: BranchModel[] = [];
  koraanParts:any[] = [];
  koraanPartId = 0;
  searchModel: SavedPartReportSearch = new SavedPartReportSearch();
  listOfStudents: any[] = [];
  constructor(private studentsClassService: StudentClassService,
    // private studentService: StudentService,
    // private router: Router,
    private reportService:ReportService,
    private branchService: BranchService,
    private lkpService: LkpService

  ) { }
  ngOnInit() {
    this.branchService.getAllBranches().subscribe(res => {
      this.brancehs = res;
      this.BranchId = localStorage.getItem('branchId');
      this.studentsClassService.getAllClassesByBranchId(this.BranchId).subscribe(res => {
        this.studentClassDTO = res;
      });
    }
    );
    this.lkpService.getAllGetKoraanParts().subscribe(res => {
      this.koraanParts = res;
    });
    // this.userBranchId = localStorage.getItem('branchId');
    // this.roleId = localStorage.getItem('roleId');
    // if(this.roleId == "1"){
    //   this.studentsClassService.getAllClasses().subscribe(res => {
    //     this.studentClassDTO = res;
    //   });
    // }
    // else{
      
    // }

    this.studentsClassService.getAllStudentCategory().subscribe(res => {
      this.studentCategories = res;
    });

    this.lkpService.getAllMonths().subscribe(res => {
      this.months = res;
    });


    this.lkpService.getAllYears().subscribe(res => {
      this.years = res;
    });
    this.reportService.getSavedPartReport(this.searchModel).subscribe(res=>{console.log(res),
      this.listOfStudents = res
      }
      )
  }
  onChange(e:any){
    // console.log(e);
    // this.studentsClassService.getAllClassesByBranchId(e).subscribe(res=>{
    //   this.studentClassDTO = res;
    //   this.classId = this.studentClassDTO[0].id
    // });
  }
  onSubmit1() {
    this.searchModel.BranchId = this.BranchId;
    this.searchModel.MonthId= this.monthId;
    this.searchModel.SavedPartId = this.koraanPartId;
    this.searchModel.StudentCategoryId = this.studentCategoryId;
    this.searchModel.year = this.yearId;
    this.reportService.getSavedPartReport(this.searchModel).subscribe(res=>{console.log(res),
    this.listOfStudents = res
    }
    )
  }
}
