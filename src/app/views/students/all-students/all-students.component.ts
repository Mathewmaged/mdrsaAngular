import { Component } from '@angular/core';
import { StudentService } from '../../../../Services/student.service';
import { StudentClassService } from '../../../../Services/student-class.service';
import { LkpService } from '../../../../../src/Services/lkp.service';
import { StudentClassModel } from '../../../../../src/Models/student-class';
import { BranchModel } from '../../../../../src/Models/branch-model';
import { AddStudentModel } from '../../../../../src/Models/add-student-model';
import { StudentSearch } from '../../../../../src/Models/student-search';
import { Router } from '@angular/router';
import { StudentSearchServiceService } from './../../../../Services/student-search-service-.service';
@Component({
  selector: 'app-all-students',
  // standalone: true,
  // imports: [CommonModule],
  templateUrl: './all-students.component.html',
  styleUrl: './all-students.component.scss'
})
export class AllStudentsComponent {
  p:any= 1;
  studentName!: string;
  studentCode!: string;
  userBranchId: any;
  studentClassDTO: StudentClassModel[] = [];
  classId = 0;
  studentCategories: BranchModel[] = [];
  studentCategoryId = 0;
  attendStatus: any = null;
  months: BranchModel[] = [];
  monthId = 0;
  years: BranchModel[] = [];
  yearId = 0;
  currentPage = 1;
  totalPages = 0;
  students: AddStudentModel[] = [];
  studentSearch: StudentSearch = new StudentSearch();
  roleId:any;
  defaultMsg = encodeURIComponent(
  "السلام عليكم ورحمة الله وبركاته،\n" +
  "نذكّركم بتجديد الاشتراك الشهري لمركز العز لتعليم القرآن الكريم. مساهمتكم المباركة تعيننا على الاستمرار في خدمة كتاب الله وتوفير أفضل بيئة تعليمية لأبنائكم بتوفير كافة احتياجاتهم، نسعد بسرعة سدادكم، ونسأل الله أن يجعل ذلك في موازين حسناتكم.🤍"
);
  constructor(private studentsClassService: StudentClassService,
    private studentService: StudentService,
    private router: Router,
    private lkpService: LkpService,
    private studentSearchService: StudentSearchServiceService

  ) { }
  ngOnInit() {
    const searchValues = this.studentSearchService.getStudentSearch();
    this.studentSearch.status = searchValues.status;
    this.studentSearch.classId = searchValues.classId;
    this.studentSearch.categoryId = searchValues.categoryId;
    this.studentSearch.name = searchValues.name;
    this.studentSearch.studentCode = searchValues.studentCode;
    this.studentSearch.month = searchValues.month;
    this.studentSearch.year = searchValues.year;
    this.attendStatus = searchValues.status;
    this.classId = searchValues.classId;
    this.studentCategoryId = searchValues.categoryId;
    this.studentName = searchValues.name;
    this.studentCode = searchValues.studentCode;
    this.monthId = searchValues.month;
    this.yearId = searchValues.year;
    this.studentService.getAllStudent(searchValues).subscribe(res => {this.students = res

    }
    )
    this.userBranchId = localStorage.getItem('branchId');
    this.roleId = localStorage.getItem('roleId');
    if(this.roleId == "1" || this.roleId == 2 || this.roleId == 4){
      this.studentsClassService.getAllClasses().subscribe(res => {
        this.studentClassDTO = res;
      });
    }
    else{
      this.studentsClassService.getAllClassesByBranchId(this.userBranchId).subscribe(res => {
        this.studentClassDTO = res;
      });
    }

    this.studentsClassService.getAllStudentCategory().subscribe(res => {
      this.studentCategories = res;
    });

    this.lkpService.getAllMonths().subscribe(res => {
      this.months = res;
    });


    this.lkpService.getAllYears().subscribe(res => {
      this.years = res;
    });
  }
  onPageChange(page: number): void {
    this.currentPage = page;
    // this.loadData();
  }
  onSubmit1() {
    console.log(this.attendStatus);
    if (this.attendStatus == "null") {
      this.attendStatus = null;
    }
    this.students = [];
    this.studentSearch.status = this.attendStatus;
    this.studentSearch.classId = this.classId;
    this.studentSearch.categoryId = this.studentCategoryId;
    this.studentSearch.name = this.studentName;
    this.studentSearch.studentCode = this.studentCode;
    this.studentSearch.month = this.monthId;
    this.studentSearch.year = this.yearId
    const searchValues = {
      status: this.attendStatus,
      classId: this.classId,
      categoryId: this.studentCategoryId,
      name: this.studentName,
      studentCode: this.studentCode,
      month: this.monthId,
      year: this.yearId,
    };

    // Save the search values in the service
    this.studentSearchService.setStudentSearch(searchValues);
    this.studentService.getAllStudent(this.studentSearch).subscribe(res => this.students = res
    )

  }
  onReset1() {
    console.log('Reset... 1');
  }
  navigateToDetails(id:any){
    this.router.navigate(['/students/studentDetails',id])
  }
  navigateToEdit(id:any){
    this.router.navigate(['/students/editStudent',id])
  }
  delete(id: any, name: any){
    const confirmDeletion = window.confirm(" تأكيد حذف الطالب/ة "+ name);
    if (confirmDeletion) {
      // Proceed with the delete action here
      this.studentService.deleteUser(id).subscribe(res=>{
        this.ngOnInit()
      }
      );
    
      console.log('Item deleted');
    } else {
      // User canceled the deletion
      console.log('Deletion canceled');
    }
  }
}
