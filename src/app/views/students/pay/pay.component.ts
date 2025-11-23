import { Component } from '@angular/core';
import { BranchModel } from 'src/Models/branch-model';
import { LkpService } from 'src/Services/lkp.service';
import { MonthlyPaymentService } from '../../../../Services/monthly-payment.service'
import { AddMonthlyPaymentModel } from 'src/Models/add-monthly-payment-model'
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-pay',
  templateUrl: './pay.component.html',
  styleUrl: './pay.component.scss'
})
export class PayComponent {
  months: BranchModel[] = [];
  monthId = 0;
  years: BranchModel[] = [];
  yearId = 0;
  notes:any;
  cost = 0;
  msg = "ادخل هذا الحقل";
  customStylesValidated = false;
  userId:any;
  addMonthlyModel : AddMonthlyPaymentModel = new AddMonthlyPaymentModel();
  studentName:any;
  constructor(private monthlyPaymentService: MonthlyPaymentService,
    private route: ActivatedRoute,
    private lkpService: LkpService

  ) { }

  ngOnInit() {
    this.studentName = this.route.snapshot.paramMap.get('name');
    this.userId = localStorage.getItem('userId');
    this.lkpService.getAllMonths().subscribe(res => {
      this.months = res;
    });

    this.lkpService.getAllYears().subscribe(res => {
      this.years = res;
    });
  }
  onSubmit1() {
    this.customStylesValidated = true;
    if(this.yearId != 0 && this.monthId != 0 && this.cost != 0){
      this.addMonthlyModel.cost = this.cost;
      this.addMonthlyModel.monthOfDate = this.monthId;
      this.addMonthlyModel.notes = this.notes;
      this.addMonthlyModel.ownerId = this.userId;
      this.addMonthlyModel.years = this.yearId;
      this.addMonthlyModel.studentId = this.route.snapshot.paramMap.get('id');
      this.monthlyPaymentService.AddMonthlyPayment(this.addMonthlyModel).subscribe(res=> {console.log(res);
      });
    }
    else{
      this.customStylesValidated = true;
    }
  }
}
