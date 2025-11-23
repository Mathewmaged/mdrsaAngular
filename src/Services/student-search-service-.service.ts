import { Injectable } from '@angular/core';
interface StudentSearch {
  status: any;
  classId: number;
  categoryId: number;
  name: string;
  studentCode: string;
  month: number;
  year: number;
}
@Injectable({
  providedIn: 'root'
})
export class StudentSearchServiceService {
  private studentSearch: StudentSearch = {
    status: null,
    classId: 0,
    categoryId: 0,
    name: '',
    studentCode: '',
    month: 0,
    year: 0,
  };

  constructor() {
    // Optionally load saved values from localStorage or sessionStorage if available
    const savedSearch = localStorage.getItem('studentSearch');
    if (savedSearch) {
      this.studentSearch = JSON.parse(savedSearch);
    }
  }

  setStudentSearch(search: StudentSearch): void {
    this.studentSearch = search;
    // Save to localStorage so that values persist even after page refresh
    localStorage.setItem('studentSearch', JSON.stringify(this.studentSearch));
  }

  getStudentSearch(): StudentSearch {
    return this.studentSearch;
  }
}