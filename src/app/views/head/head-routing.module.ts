import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SacedWaitingListComponent } from './saved-waiting-list/saced-waiting-list.component';
import { NewStudentSheetComponent } from './new-student-sheet/new-student-sheet.component';
import { NewStudentSheetListComponent } from './new-student-sheet-list/new-student-sheet-list.component';
import { NewStudentSheetDetailsComponent } from './new-student-sheet-details/new-student-sheet-details.component';
import { AddAbrubtionStudentSheetComponent } from './add-abrubtion-student-sheet/add-abrubtion-student-sheet.component';
import { AbrubtionStudentSheetListComponent } from './abrubtion-student-sheet-list/abrubtion-student-sheet-list.component';
import { AbrutionStudentSheetDetailsComponent } from './abrution-student-sheet-details/abrution-student-sheet-details.component';
import { EnddedReportSheetDetailsComponent } from './endded-report-sheet-details/endded-report-sheet-details.component';
import { EnddedPartSheetListComponent } from './endded-part-sheet-list/endded-part-sheet-list.component';
import { AddEnddedPartsSheetComponent } from './add-endded-parts-sheet/add-endded-parts-sheet.component';
import { SavedPartSheetListComponent } from './saved-part-sheet-list/saved-part-sheet-list.component';
import { MonthlyReportSheetListComponent } from './monthly-report-sheet-list/monthly-report-sheet-list.component';
import { AddMonthlyReportSheetComponent } from './add-monthly-report-sheet/add-monthly-report-sheet.component';
import { MonthlyReportSheetDetailsComponent } from './monthly-report-sheet-details/monthly-report-sheet-details.component';
import { MonthlyEvaluationReportListComponent } from './monthly-evaluation-report-list/monthly-evaluation-report-list.component';
import { AddMonthlyEvaluationReportComponent } from './add-monthly-evaluation-report/add-monthly-evaluation-report.component';
import { AddMonthlyEvaluationTeacherReportComponent } from './add-monthly-evaluation-teacher-report/add-monthly-evaluation-teacher-report.component';
import { MonthlyEvaluationReportDetailsComponent } from './monthly-evaluation-report-details/monthly-evaluation-report-details.component';
const routes: Routes = [
  {
    path: 'waittingList',
    component: SacedWaitingListComponent,
    data: {
      title: 'قائمة انتظار التسميع'
    }
  },
  {
    path: 'newStudentReport',
    component: NewStudentSheetComponent,
    data: {
      title: 'اضافة تقرير الطلاب الجدد '
    }
  },
  {
    path: 'newStudentReportList',
    component: NewStudentSheetListComponent,
    data: {
      title: 'تقرير الطلاب الجدد'
    }
  },
  {
    path: 'newStudentReportDetails/:id',
    component: NewStudentSheetDetailsComponent,
    data: {
      title: 'تفاصيل تقرير الطلاب الجدد'
    }
  },
  {
    path: 'abrubtionStudentReport',
    component: AddAbrubtionStudentSheetComponent,
    data: {
      title: 'اضافة تقرير الطلاب المنقطعين '
    }
  },
  {
    path: 'abrbtionStudentReportList',
    component: AbrubtionStudentSheetListComponent,
    data: {
      title: 'تقرير الطلاب المنقطعين'
    }
  },
  {
    path: 'abrubtionStudentReportDetails/:id',
    component: AbrutionStudentSheetDetailsComponent,
    data: {
      title: 'تفاصيل تقرير الطلاب المنقطعين'
    }
  },
  {
    path: 'addEnddedPartsSheetComponent',
    component: AddEnddedPartsSheetComponent,
    data: {
      title: 'اضافة تقرير الطلاب ختمة الاجزاء '
    }
  },
  {
    path: 'enddedPartSheetListComponent',
    component: EnddedPartSheetListComponent,
    data: {
      title: 'تقرير الطلاب ختمة الاجزاء'
    }
  },
  {
    path: 'enddedReportSheetDetailsComponent/:id',
    component: EnddedReportSheetDetailsComponent,
    data: {
      title: 'تفاصيل تقرير الطلاب ختمة الاجزاء'
    }
  },
  {
    path: 'SavedPartSheetListComponent',
    component: SavedPartSheetListComponent,
    data: {
      title: 'حصر الطلاب ختمة الاجزاء علي مستوي الفروع'
    }
  },
  {
    path: 'MonthlyReportSheetListComponent',
    component: MonthlyReportSheetListComponent,
    data: {
      title: 'تقرير الاجتماع الشهري'
    }
  },
  {
    path: 'AddMonthlyReportSheetComponent',
    component: AddMonthlyReportSheetComponent,
    data: {
      title: 'أضافة تقرير الاجتماع الشهري'
    }
  },
  {
    path: 'MonthlyReportSheetDetailsComponent/:id',
    component: MonthlyReportSheetDetailsComponent,
    data: {
      title: 'تفاصيل التقرير الشهري'
    }
  },
  {
    path: 'MonthlyEvaluationReportListComponent',
    component: MonthlyEvaluationReportListComponent,
    data: {
      title: 'تقرير التقييم الشهري للمعلمات'
    }
  },
  {
    path: 'AddMonthlyEvaluationReportComponent',
    component: AddMonthlyEvaluationReportComponent,
    data: {
      title: 'أضافة تقرير التقييم الشهري للمعلمات'
    }
  },
  {
    path: 'MonthlyEvaluationReportDetailsComponent/:id',
    component: MonthlyEvaluationReportDetailsComponent,
    data: {
      title: 'تفاصيل التقرير الشهري للمعلمات'
    }
  },
  {
    path: 'AddMonthlyEvaluationTeacherReportComponent/:id',
    component: AddMonthlyEvaluationTeacherReportComponent,
    data: {
      title: ''
    }
  },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HeadRoutingModule { }
