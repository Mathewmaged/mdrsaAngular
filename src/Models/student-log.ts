// student-log.model.ts
export interface StudentLog {
  id: number;
  studentId: number;
  nameBefore: string;
  nameAfter: string;
  activeBefore: string;    // Arabic "فعّال"/"غير فعّال"
  activeAfter: string;     // Arabic "فعّال"/"غير فعّال"
  studentCodeBefore: string;
  studentCodeAfter: string;
  classBefore: string;
  classAfter: string;
  categoryBefore: string;
  categoryAfter: string;
  costBefore: number;
  costAfter: number;
  modifierUserId: number;
  modifierUserName: string;
  changeType: string;
  changeDate: string;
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

export interface StudentLogApiResponse {
  success: boolean;
  data: PaginationResponse<StudentLog>;
}
