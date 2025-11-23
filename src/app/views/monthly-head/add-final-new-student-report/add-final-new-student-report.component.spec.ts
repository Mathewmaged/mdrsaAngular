import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddFinalNewStudentReportComponent } from './add-final-new-student-report.component';

describe('AddFinalNewStudentReportComponent', () => {
  let component: AddFinalNewStudentReportComponent;
  let fixture: ComponentFixture<AddFinalNewStudentReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddFinalNewStudentReportComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddFinalNewStudentReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
