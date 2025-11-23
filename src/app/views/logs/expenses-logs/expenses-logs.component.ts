import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LogsService } from '../../../../Services/logs.service';
import { ExpensesLog, PaginationRequest, PaginationResponse } from '../../../../Models/expenses-log.model';

@Component({
  selector: 'app-expenses-logs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './expenses-logs.component.html',
  styleUrl: './expenses-logs.component.scss'
})
export class ExpensesLogsComponent {
expensesLogs: ExpensesLog[] = [];
  pagination: PaginationResponse<ExpensesLog> | null = null;
  loading = false;
  error = '';

  // Pagination settings
  paginationRequest: PaginationRequest = {
    pageNumber: 1,
    pageSize: 10
  };

  // Arabic titles
  arabicTitles = {
    pageTitle: 'سجل التعديلات',
    id: 'المعرف',
    expenseId: 'معرف المصروف',
    nameBefore: 'الاسم السابق',
    nameAfter: 'الاسم الحالي',
    costBefore: 'التكلفة السابقة',
    costAfter: 'التكلفة الحالية',
    branchNameBefore: 'الفرع السابق',
    branchNameAfter: 'الفرع الحالي',
    userNameBefore: 'المستخدم السابق',
    UserNameAfter: 'المستخدم الحالي',
    modifierUserId: 'المستخدم المعدل',
    changeType: 'نوع التعديل',
    changeDate: 'تاريخ التعديل',
    propertyChanges: 'التغييرات',
    changeDescription: 'وصف التغيير',
    oldValue: 'القيمة القديمة',
    newValue: 'القيمة الجديدة',
    propertyName: 'الحقل',
    actions: 'الإجراءات',
    loading: 'جاري التحميل...',
    noData: 'لا توجد بيانات متاحة',
    error: 'خطأ في تحميل البيانات',
    pageSize: 'عدد العناصر في الصفحة',
    totalItems: 'إجمالي العناصر',
    currentPage: 'الصفحة الحالية',
    totalPages: 'إجمالي الصفحات',
    previous: 'السابق',
    next: 'التالي',
    first: 'الأولى',
    last: 'الأخيرة',
    showing: 'عرض',
    to: 'إلى',
    of: 'من'
  };

  // Page size options
  pageSizeOptions = [5, 10, 20, 50];

  constructor(private logService: LogsService) { }

  ngOnInit(): void {
    this.loadExpensesLogs();
  }

  loadExpensesLogs(): void {
    this.loading = true;
    this.error = '';

    this.logService.getExpensesLogs(this.paginationRequest).subscribe({
      next: (response) => {
        if (response.success) {
          this.expensesLogs = response.data.data;
          this.pagination = response.data;
        } else {
          this.error = this.arabicTitles.error;
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = this.arabicTitles.error;
        this.loading = false;
        console.error('Error loading expenses logs:', err);
      }
    });
  }

  onPageChange(pageNumber: number): void {
    this.paginationRequest.pageNumber = pageNumber;
    this.loadExpensesLogs();
  }

  onPageSizeChange(): void {
    this.paginationRequest.pageNumber = 1; // Reset to first page
    this.loadExpensesLogs();
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('ar-EG', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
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
    const delta = 2; // Number of pages to show on each side of current page
    const range = [];
    
    for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
      range.push(i);
    }
    
    if (currentPage - delta > 2) {
      range.unshift(-1); // -1 represents ellipsis
    }
    if (currentPage + delta < totalPages - 1) {
      range.push(-1); // -1 represents ellipsis
    }
    
    range.unshift(1);
    if (totalPages > 1) {
      range.push(totalPages);
    }
    
    return range;
  }
}