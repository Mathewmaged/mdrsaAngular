// expenses-log.model.ts
// expenses-log.model.ts
export interface ExpensesLog {
  id: number;
  expenseId: number;
  nameBefore: string;
  nameAfter: string;
  costBefore: number;
  costAfter: number;
  branchIdBefore: number;
  branchIdAfter: number;
  userIdBefore: number;
  userIdAfter: number;
  userNameBefore: string;
  userNameAfter: string;
  branchNameBefore: string;
  branchNameAfter: string
  modifierUserId: number;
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

export interface ExpensesLogApiResponse {
  success: boolean;
  data: PaginationResponse<ExpensesLog>;
}