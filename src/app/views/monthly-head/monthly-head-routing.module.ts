import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddFinalNewStudentReportComponent } from './add-final-new-student-report/add-final-new-student-report.component';
import { FinalNewStudentReportComponent } from './final-new-student-report/final-new-student-report.component';
import { DetailsFinalNewStudentReportComponent } from './details-final-new-student-report/details-final-new-student-report.component';
import { AddFinalAbruptionStudentReportComponent } from './add-final-abruption-student-report/add-final-abruption-student-report.component';
import { FinalAbruptionStudentReportComponent } from './final-abruption-student-report/final-abruption-student-report.component';
import { DetailsFinalAbruptionStudentReportComponent } from './details-final-abruption-student-report/details-final-abruption-student-report.component';
import { FinalEnddedPartsReportComponent } from './final-endded-parts-report/final-endded-parts-report.component';
 import { AddFinalEnddedPartsReportComponent } from './add-final-endded-parts-report/add-final-endded-parts-report.component';
import { DetailsFinalEnddedPartsReportComponent } from './details-final-endded-parts-report/details-final-endded-parts-report.component';
import { FinalMonthlyReportComponent } from './final-monthly-report/final-monthly-report.component';
import { AddFinalMonthlyReportComponent } from './add-final-monthly-report/add-final-monthly-report.component';
import { DetailsFinalMonthlyReportComponent } from './details-final-monthly-report/details-final-monthly-report.component';
import { FinalMonthlyEvaluationComponent } from './final-monthly-evaluation/final-monthly-evaluation.component';
import { AddFinalMonthlyEvaluationComponent } from './add-final-monthly-evaluation/add-final-monthly-evaluation.component';
import { DetailsFinalMonthlyEvaluationComponent } from './details-final-monthly-evaluation/details-final-monthly-evaluation.component';

const routes: Routes = [
  {
    path: 'addFinalNewStudentReport',
    component: AddFinalNewStudentReportComponent,
    data: {
      title: 'اضافة تقرير الطلاب الجدد'
    }
  },
  {
    path: 'finalNewStudentReportList',
    component: FinalNewStudentReportComponent,
    data: {
      title: 'تقرير الطلاب الجدد'
    }
  },
  {
    path: 'finalNewStudentReportDetails/:id',
    component: DetailsFinalNewStudentReportComponent,
    data: {
      title: 'تفاصيل تقرير الطلاب الجدد'
    }
  },
  {
    path: 'addFinalAbrubtionStudentReport',
    component: AddFinalAbruptionStudentReportComponent,
    data: {
      title: 'اضافة تقرير الطلاب المنقطعين '
    }
  },
  {
    path: 'finalAbrbtionStudentReportList',
    component: FinalAbruptionStudentReportComponent,
    data: {
      title: 'تقرير الطلاب المنقطعين'
    }
  },
  {
    path: 'detailsFinalAbrubtionStudentReportDetails/:id',
    component: DetailsFinalAbruptionStudentReportComponent,
    data: {
      title: 'تفاصيل تقرير الطلاب المنقطعين'
    }
  },
  {
    path: 'addFinalEnddedPartsSheetComponent',
    component: AddFinalEnddedPartsReportComponent,
    data: {
      title: 'اضافة تقرير الطلاب ختمة الاجزاء '
    }
  },
  {
    path: 'finalEnddedPartSheetListComponent',
    component: FinalEnddedPartsReportComponent,
    data: {
      title: 'تقرير الطلاب ختمة الاجزاء'
    }
  },
  {
    path: 'enddedReportSheetDetailsComponent/:id',
    component: DetailsFinalEnddedPartsReportComponent,
    data: {
      title: 'تفاصيل تقرير الطلاب ختمة الاجزاء'
    }
  },
  {
    path: 'finalMonthlyReportSheetListComponent',
    component: FinalMonthlyReportComponent,
    data: {
      title: 'تقرير الاجتماع الشهري'
    }
  },
  {
    path: 'addFinalMonthlyReportSheetComponent',
    component: AddFinalMonthlyReportComponent,
    data: {
      title: 'أضافة تقرير الاجتماع الشهري'
    }
  },
  {
    path: 'DetailsFinalMonthlyReportComponent/:id',
    component: DetailsFinalMonthlyReportComponent,
    data: {
      title: 'تفاصيل التقرير الشهري'
    }
  },
  {
    path: 'FinalMonthlyEvaluationReportListComponent',
    component: FinalMonthlyEvaluationComponent,
    data: {
      title: 'تقرير التقييم الشهري للمعلمات'
    }
  },
  {
    path: 'AddFinalMonthlyEvaluationReportComponent',
    component: AddFinalMonthlyEvaluationComponent,
    data: {
      title: 'أضافة تقرير التقييم الشهري للمعلمات'
    }
  },
  {
    path: 'detailsMonthlyEvaluationReportDetailsComponent/:id',
    component: DetailsFinalMonthlyEvaluationComponent,
    data: {
      title: 'تفاصيل التقرير الشهري للمعلمات'
    }
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],

 exports: [RouterModule]
})
export class MonthlyHeadRoutingModule { }
