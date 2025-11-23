import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExpenseModel } from './../../../../Models/expense-model';
import { ExpsenseService } from './../../../../Services/expsense.service';
import { Router } from '@angular/router';
import { BranchModel } from '../../../../Models/branch-model';
import { BranchService } from '../../../../Services/branch.service';

@Component({
  selector: 'app-add-expenses',
  // standalone: true,
  // imports: [CommonModule],


templateUrl: './add-expenses.component.html',
  styleUrl: './add-expenses.component.scss'
})
export class AddExpensesComponent {
  cost= "";
  customStylesValidated = false;
  msg = "ادخل هذا الحقل"
  name: any;
  expense: ExpenseModel = new ExpenseModel();
  userBranchId:any;
  userId:any;
  roleId:any;
  brancehs: BranchModel[] = [];
  BranchId: any = 0;
  constructor(private expenseService:ExpsenseService,private router: Router,
    private branchService: BranchService,
  ){}
  ngOnInit() {
    // this.userBranchId = localStorage.getItem('branchId');
    this.userId =localStorage.getItem('userId');
    this.roleId = localStorage.getItem('roleId');
    if(this.roleId == "1"){
      this.userBranchId = 0
    }
    else{
    this.userBranchId = localStorage.getItem('branchId');
    this.BranchId = this.userBranchId
    }
    this.branchService.getAllBranches().subscribe(res => {
      this.brancehs = res;
    }
    );
  }
  onSubmit1() {
    this.customStylesValidated = true;
    if(this.name != undefined && this.name != null && this.name != "" &&
    this.cost != undefined && this.cost != null && this.cost != "" 
    ){
      this.expense.name = this.name;
      this.expense.cost = this.cost;
      this.expense.branchId = this.BranchId;
      this.expense.userId = this.userId;
      
      this.expenseService.addExpesnses(this.expense).subscribe(res=> {
        if(res == true){
          this.router.navigate(['/Expenses/listExpenses'])
        }else{

        }
      }
      );
    }
    // else{
    // }
  }
  onReset1() {
    this.customStylesValidated = false;
    console.log('Reset... 1');
  }
}

