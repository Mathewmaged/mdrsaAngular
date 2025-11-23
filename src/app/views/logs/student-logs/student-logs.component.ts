import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LogsService } from '../../../../Services/logs.service';
import { PaginationRequest, PaginationResponse, StudentLog } from '../../../../Models/student-log';

@Component({
  selector: 'app-student-logs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './student-logs.component.html',
  styleUrl: './student-logs.component.scss'
})
export class StudentLogsComponent {
studentLogs: StudentLog[] = [];
pagination: PaginationResponse<StudentLog> | null = null;
loading = false;
error = '';

paginationRequest: PaginationRequest = { pageNumber: 1, pageSize: 10 };

arabicTitles = {
  pageTitle: 'سجل تعديلات الطلاب',
  studentId: 'معرف الطالب',
  nameBefore: 'الاسم السابق',
  nameAfter: 'الاسم الحالي',
  activeBefore: 'الحالة السابقة',
  activeAfter: 'الحالة الحالية',
  studentCodeBefore: 'كود الطالب السابق',
  studentCodeAfter: 'كود الطالب الحالي',
  classBefore: 'الصف السابق',
  classAfter: 'الصف الحالي',
  categoryBefore: 'الفئة السابقة',
  categoryAfter: 'الفئة الحالية',
  costBefore: 'الرسوم السابقة',
  costAfter: 'الرسوم الحالية',
  modifierUserId: 'المستخدم المعدل',
  changeType: 'نوع التعديل',
  changeDate: 'تاريخ التعديل',
  propertyChanges: 'التغييرات',
  changeDescription: 'وصف التغيير',
  oldValue: 'القيمة القديمة',
  newValue: 'القيمة الجديدة',
  propertyName: 'الحقل',
  loading: 'جاري التحميل...',
  noData: 'لا توجد بيانات متاحة',
  error: 'خطأ في تحميل البيانات',
  pageSize: 'عدد العناصر في الصفحة',
  totalItems: 'إجمالي العناصر',
  previous: 'السابق',
  next: 'التالي',
  first: 'الأولى',
  last: 'الأخيرة'
};

pageSizeOptions = [5, 10, 20, 50];

constructor(private logService: LogsService) {}

ngOnInit(): void {
  this.loadStudentLogs();
}

loadStudentLogs(): void {
  this.loading = true;
  this.error = '';

  this.logService.getStudentLogs(this.paginationRequest).subscribe({
    next: (response) => {
      if (response.success) {
        this.studentLogs = response.data.data;
        this.pagination = response.data;
      } else {
        this.error = this.arabicTitles.error;
      }
      this.loading = false;
    },
    error: (err) => {
      this.error = this.arabicTitles.error;
      this.loading = false;
      console.error('Error loading student logs:', err);
    }
  });
}

onPageChange(pageNumber: number): void {
  this.paginationRequest.pageNumber = pageNumber;
  this.loadStudentLogs();
}

onPageSizeChange(): void {
  this.paginationRequest.pageNumber = 1;
  this.loadStudentLogs();
}

formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('ar-EG', {
    year: 'numeric', month: 'long', day: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
}

getChangeTypeArabic(changeType: string): string {
  const changeTypes: { [key: string]: string } = {
    'Updated': 'تعديل',
    'Created': 'إضافة',
    'Deleted': 'حذف'
  };
  return changeTypes[changeType] || changeType;
}

getDisplayRange(): string {
  if (!this.pagination) return '';
  const start = ((this.pagination.currentPage - 1) * this.pagination.pageSize) + 1;
  const end = Math.min(this.pagination.currentPage * this.pagination.pageSize, this.pagination.totalCount);
  return `عرض ${start} إلى ${end} من ${this.pagination.totalCount} عنصر`;
}

getPageNumbers(): number[] {
  if (!this.pagination) return [];
  const totalPages = this.pagination.totalPages;
  const currentPage = this.pagination.currentPage;
  const delta = 2;
  const range = [];
  for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
    range.push(i);
  }
  if (currentPage - delta > 2) range.unshift(-1);
  if (currentPage + delta < totalPages - 1) range.push(-1);
  range.unshift(1);
  if (totalPages > 1) range.push(totalPages);
  return range;
}

}
