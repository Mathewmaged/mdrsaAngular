import { Component } from '@angular/core';
import { LkpService } from '../../../../../src/Services/lkp.service';
import { Router } from '@angular/router';
import { BranchModel } from '../../../../../src/Models/branch-model';

import { ExpsenseService } from './../../../../Services/expsense.service';
import { StudentSearch } from '../../../../../src/Models/student-search';
import { BranchService } from '../../../../../src/Services/branch.service';
@Component({
  selector: 'app-list-expenses',
  // standalone: true,
  // imports: [CommonModule],


  templateUrl: './list-expenses.component.html',
  styleUrl: './list-expenses.component.scss'
})
export class ListExpensesComponent {
  expenses: any[] = [];
  p:any= 1;
  months: BranchModel[] = [];
  monthId = 0;
  years: BranchModel[] = [];
  yearId = 0;
  userBranchId: any;
  expesnsSearch: StudentSearch= new StudentSearch();
  yearString:any;
  totalCost = 0;
  roleId:any;
  BranchId: any = 0;
  brancehs: BranchModel[] = [];
  constructor(
    // private studentsClassService: StudentClassService,
    private expsenseService: ExpsenseService,
    private router: Router,
    private lkpService: LkpService,
    private branchService: BranchService,

  ) { }
  ngOnInit() {
    var getDate1 = new Date(Date.now());
    this.roleId = localStorage.getItem('roleId');
    if(this.roleId == "1"){
      this.userBranchId = 0
    }
    else{
    this.userBranchId = localStorage.getItem('branchId');
    }

    this.lkpService.getAllMonths().subscribe(res => {
      this.months = res;
    });
    this.branchService.getAllBranches().subscribe(res => {
      this.brancehs = res;
    }
    );

    this.lkpService.getAllYears().subscribe(res => {
      this.years = res;
      this.yearId = this.years.find(x=>x.name == getDate1.getFullYear().toString())?.id;
      this.yearString =  getDate1.getFullYear().toString();
      this.expesnsSearch.branchId = this.userBranchId;
      this.BranchId = this.userBranchId;
      this.expesnsSearch.month = getDate1.getMonth() + 1;
      this.monthId = getDate1.getMonth() + 1
      this.expesnsSearch.year = this.yearString
      this.expsenseService.getAllExpesnses(this.expesnsSearch).subscribe(res=>{console.log(res)
      this.expenses = res
      for (let index = 0; index < this.expenses.length; index++) {
        this.totalCost = this.totalCost + this.expenses[index].cost;
        
      }
    })
    });
  }
  navigateToEdit(id:any){
    this.router.navigate(['/Expenses/editExpenses',id])
  }
  onSubmit1() {
    this.totalCost = 0;
    this.yearString = this.years.find(x=>x.id == this.yearId)?.name;
    this.expesnsSearch.year = this.yearString;
    this.expesnsSearch.month = this.monthId;
    this.expesnsSearch.branchId = this.BranchId;
    this.expsenseService.getAllExpesnses(this.expesnsSearch).subscribe(res=>{console.log(res)
      this.expenses = res
      for (let index = 0; index < this.expenses.length; index++) {
        this.totalCost = this.totalCost + this.expenses[index].cost;
        
      }
    })
  }
}
