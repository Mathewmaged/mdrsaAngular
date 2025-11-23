import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExpenseModel } from '../../../../Models/expense-model';
import { BranchModel } from '../../../../Models/branch-model';
import { ExpsenseService } from '../../../../Services/expsense.service';
import { Router, ActivatedRoute } from '@angular/router';
import { BranchService } from '../../../../Services/branch.service';

@Component({
  selector: 'app-edit-expenses',
  templateUrl: './edit-expenses.component.html',
  styleUrl: './edit-expenses.component.scss'
})
export class EditExpensesComponent {
  cost = "";
  customStylesValidated = false;
  msg = "ادخل هذا الحقل"
  name: any;
  expense: ExpenseModel = new ExpenseModel();
  userBranchId: any;
  userId: any;
  roleId: any;
  branches: BranchModel[] = [];
  BranchId: any = 0;
  expenseId: any; 

  constructor(
    private expenseService: ExpsenseService,
    private router: Router,
    private route: ActivatedRoute,
    private branchService: BranchService
  ) {}

  ngOnInit() {
    this.userId = localStorage.getItem('userId');
    this.roleId = localStorage.getItem('roleId');

    if (this.roleId == "1") {
      this.userBranchId = 0;
    } else {
      this.userBranchId = localStorage.getItem('branchId');
      this.BranchId = this.userBranchId;
    }

    this.branchService.getAllBranches().subscribe(res => {
      this.branches = res;
    });

    // 👇 Get expense ID from route and load data
    this.expenseId = this.route.snapshot.paramMap.get('id');
    if (this.expenseId) {
      this.loadExpense(this.expenseId);
    }
  }

  loadExpense(id: any) {
    this.expenseService.getExpesnses(id).subscribe(res => {
      this.expense = res;
      this.name = this.expense.name;
      this.cost = this.expense.cost;
      this.BranchId = this.expense.branchId;
    });
  }

  onSubmit() {
    this.customStylesValidated = true;
    if (this.name && this.cost) {
      this.expense.name = this.name;
      this.expense.cost = this.cost;
      this.expense.branchId = this.BranchId;
      this.expense.userId = this.userId;

      this.expenseService.updateExpesnse(this.expense).subscribe({
        next: (res) => {
        if (res) {
          this.router.navigate(['/Expenses/listExpenses']);
        }
      },
      error: (err) => {
        console.error('Error updating expense:', err);
      }
      });
    }
  }

  onReset() {
    this.customStylesValidated = false;
  }
}

