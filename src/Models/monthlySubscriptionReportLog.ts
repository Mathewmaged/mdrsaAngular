export interface MonthlySubscriptionReportLog {
  id: number;
  reportId: number;

  title: string;
  notes: string;
  studentAffairsCheck: boolean;
  accountantCheck: boolean;
  adminCheck: boolean;

  branchId: number;
  branchName: string;

  userId: number;
  userName: string;

  deletedByUserId: number;
  deletedByUserName: string;

  deletedDate: string;
  changeType: string;

  propertyChanges: PropertyChange[];
}

export interface PropertyChange {
  propertyName: string;
  propertyNameArabic: string;
  oldValue: string;
  newValue: string;
  changeDescription: string;
}

export interface PaginationRequest {
  pageNumber: number;
  pageSize: number;
}

export interface PaginationResponse<T> {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalCount: number;
  hasPrevious: boolean;
  hasNext: boolean;
  data: T[];
}

export interface MonthlyLogApiResponse {
  success: boolean;
  data: PaginationResponse<MonthlySubscriptionReportLog>;
}
