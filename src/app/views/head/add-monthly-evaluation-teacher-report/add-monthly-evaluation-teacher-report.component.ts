import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

import { ToasterPlacement } from '@coreui/angular';
import { UserModel } from '../../../../../src/Models/user-model';
import { LnkMonthlyEvaluationReport } from '../../../../../src/Models/lnk-monthly-evaluation-report';
import { AuthorizeService } from '../../../../../src/Services/authorize.service';
import { ReportService } from '../../../../../src/Services/report.service';

@Component({
  selector: 'app-add-monthly-evaluation-teacher-report',
  templateUrl: './add-monthly-evaluation-teacher-report.component.html',
  styleUrl: './add-monthly-evaluation-teacher-report.component.scss'
})
export class AddMonthlyEvaluationTeacherReportComponent {
  attendance: any;
  shkl7lka: any;
  a7kamWkor2an: any;
  klamGanbiLL7lka: any;
  eltzamM3ayerElmkan: any;
  groups: any;
  nsbt7dorElTolab: any;
  elTo7faWAl7des: any;
  eslobElmo3lma: any;
  tkrarEl7ader: any;
  t7fexElTalbElMotmyz: any;
  tslemAlTolabElMotmyzen: any;
  t7derElMokrr: any;
  idealTeacher: Boolean = false;
  teacherId: any;
  monthlyEvaluationId: any;
  user: UserModel[] = [];
  userId: any;
  suceesToasts = false;
  positions = Object.values(ToasterPlacement);
  position = ToasterPlacement.TopCenter;
  positionStatic = ToasterPlacement.Static;
  lnkMonthlyEvaluationReport = new LnkMonthlyEvaluationReport();
  constructor(
    private authorizeService: AuthorizeService,
    private route: ActivatedRoute,
    private reportService: ReportService,
    private router: Router,
  ) { }
  ngOnInit() {
    

    this.authorizeService.getAllUsersWithFilter(3).subscribe(res => {
      this.user = res;
    }
    );
  }
  onSubmit1() {
    this.lnkMonthlyEvaluationReport.a7kamWkor2an = this.a7kamWkor2an;
    this.lnkMonthlyEvaluationReport.attendance = this.attendance;
    this.lnkMonthlyEvaluationReport.elTo7faWAl7des = this.elTo7faWAl7des;
    this.lnkMonthlyEvaluationReport.eltzamM3ayerElmkan = this.eltzamM3ayerElmkan;
    this.lnkMonthlyEvaluationReport.eslobElmo3lma = this.eslobElmo3lma;
    this.lnkMonthlyEvaluationReport.groups = this.groups;
    this.lnkMonthlyEvaluationReport.idealTeacher = this.idealTeacher;
    this.lnkMonthlyEvaluationReport.klamGanbiLL7lka = this.klamGanbiLL7lka;
    this.lnkMonthlyEvaluationReport.monthlyEvaluationId = this.route.snapshot.paramMap.get('id');
    this.lnkMonthlyEvaluationReport.nsbt7dorElTolab = this.nsbt7dorElTolab;
    this.lnkMonthlyEvaluationReport.shkl7lka = this.shkl7lka;
    this.lnkMonthlyEvaluationReport.t7derElMokrr = this.t7derElMokrr;
    this.lnkMonthlyEvaluationReport.t7fexElTalbElMotmyz = this.t7fexElTalbElMotmyz;
    this.lnkMonthlyEvaluationReport.tkrarEl7ader = this.tkrarEl7ader;
    this.lnkMonthlyEvaluationReport.tslemAlTolabElMotmyzen = this.tslemAlTolabElMotmyzen;
    this.lnkMonthlyEvaluationReport.userId = this.userId;
    this.reportService.AddMonthlyEvaluationTeacherReport(this.lnkMonthlyEvaluationReport).subscribe(res => {
      // this.suceesToasts = true;
      this.router.navigate(['/Head/MonthlyEvaluationReportListComponent'])
    });
  }
  saveAndAdd() {
    this.lnkMonthlyEvaluationReport.a7kamWkor2an = this.a7kamWkor2an;
    this.lnkMonthlyEvaluationReport.attendance = this.attendance;
    this.lnkMonthlyEvaluationReport.elTo7faWAl7des = this.elTo7faWAl7des;
    this.lnkMonthlyEvaluationReport.eltzamM3ayerElmkan = this.eltzamM3ayerElmkan;
    this.lnkMonthlyEvaluationReport.eslobElmo3lma = this.eslobElmo3lma;
    this.lnkMonthlyEvaluationReport.groups = this.groups;
    this.lnkMonthlyEvaluationReport.idealTeacher = this.idealTeacher;
    this.lnkMonthlyEvaluationReport.klamGanbiLL7lka = this.klamGanbiLL7lka;
    this.lnkMonthlyEvaluationReport.monthlyEvaluationId = this.route.snapshot.paramMap.get('id');
    this.lnkMonthlyEvaluationReport.nsbt7dorElTolab = this.nsbt7dorElTolab;
    this.lnkMonthlyEvaluationReport.shkl7lka = this.shkl7lka;
    this.lnkMonthlyEvaluationReport.t7derElMokrr = this.t7derElMokrr;
    this.lnkMonthlyEvaluationReport.t7fexElTalbElMotmyz = this.t7fexElTalbElMotmyz;
    this.lnkMonthlyEvaluationReport.tkrarEl7ader = this.tkrarEl7ader;
    this.lnkMonthlyEvaluationReport.tslemAlTolabElMotmyzen = this.tslemAlTolabElMotmyzen;
    this.lnkMonthlyEvaluationReport.userId = this.userId;
    this.reportService.AddMonthlyEvaluationTeacherReport(this.lnkMonthlyEvaluationReport).subscribe(res => {
      if(res == true){
        this.suceesToasts = true;
        this.userId = 0;
        this.idealTeacher = false;
        this.attendance= '';
        this.shkl7lka= '';
        this.a7kamWkor2an= '';
        this.klamGanbiLL7lka= '';
        this.eltzamM3ayerElmkan= '';
        this.groups= '';
        this.nsbt7dorElTolab= '';
        this.elTo7faWAl7des= '';
        this.eslobElmo3lma= '';
        this.tkrarEl7ader= '';
        this.t7fexElTalbElMotmyz= '';
        this.tslemAlTolabElMotmyzen= '';
        this.t7derElMokrr= '';
        this.onReset1();
      }
      
    });
    
  }
  onReset1() {
    // this.customStylesValidated = false;
    console.log('Reset... 1');
  }
  changeEvaluation() {
    this.idealTeacher = !this.idealTeacher;
  }

}
