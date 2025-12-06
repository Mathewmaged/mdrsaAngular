import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LogsService } from '../../../../Services/logs.service';
import { MonthlySubscriptionReportLog, PaginationRequest, PaginationResponse } from '../../../../Models/monthlySubscriptionReportLog';

@Component({
  selector: 'app-student-monthly-scription-logs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student-monthly-scription-logs.component.html',
  styleUrl: './student-monthly-scription-logs.component.scss'
})
export class StudentMonthlyScriptionLogsComponent {

  logs: MonthlySubscriptionReportLog[] = [];
  pagination: PaginationResponse<MonthlySubscriptionReportLog> | null = null;
  loading = false;
  error = '';

  paginationRequest: PaginationRequest = {
    pageNumber: 1,
    pageSize: 10
  };

  arabicTitles = {
    pageTitle: 'سجل حذف تقارير الاشتراك الشهري',

    reportId: 'معرّف التقرير',
    title: 'العنوان',
    notes: 'الملاحظات',
    studentAffairsCheck: 'اعتماد شؤون الطلبة',
    accountantCheck: 'اعتماد المحاسب',
    adminCheck: 'اعتماد المدير',
    branchName: 'الفرع',
    userName: 'المستخدم',
    deletedBy: 'تم الحذف بواسطة',
    deletedDate: 'تاريخ الحذف',
    changeType: 'نوع التغيير',

    propertyChanges: 'التغييرات',
    propertyName: 'الحقل',
    oldValue: 'القيمة القديمة',
    newValue: 'القيمة الجديدة',
    changeDescription: 'وصف التغيير',

    loading: 'جاري التحميل...',
    noData: 'لا توجد بيانات',
    error: 'حدث خطأ أثناء تحميل البيانات',

    pageSize: 'عدد العناصر بالصفحة',
    totalItems: 'إجمالي العناصر',
    previous: 'السابق',
    next: 'التالي',
    first: 'الأولى',
    last: 'الأخيرة'
  };

  pageSizeOptions = [5, 10, 20, 50];

  constructor(private logService: LogsService) {}

  ngOnInit(): void {
    this.loadLogs();
  }

  loadLogs(): void {
    this.loading = true;
    this.logService.getMonthlySubscriptionLogs(this.paginationRequest).subscribe({
      next: (response) => {
        if (response.success) {
          this.logs = response.data.data;
          this.pagination = response.data;
        }
        this.loading = false;
      },
      error: () => {
        this.error = this.arabicTitles.error;
        this.loading = false;
      }
    });
  }

  onPageChange(page: number) {
    this.paginationRequest.pageNumber = page;
    this.loadLogs();
  }

  onPageSizeChange() {
    this.paginationRequest.pageNumber = 1;
    this.loadLogs();
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('ar-EG', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}