import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddMonthlyEvaluationTeacherReportComponent } from './add-monthly-evaluation-teacher-report.component';

describe('AddMonthlyEvaluationTeacherReportComponent', () => {
  let component: AddMonthlyEvaluationTeacherReportComponent;
  let fixture: ComponentFixture<AddMonthlyEvaluationTeacherReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddMonthlyEvaluationTeacherReportComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddMonthlyEvaluationTeacherReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
