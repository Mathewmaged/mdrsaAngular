import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddMonthlyEvaluationReportComponent } from './add-monthly-evaluation-report.component';

describe('AddMonthlyEvaluationReportComponent', () => {
  let component: AddMonthlyEvaluationReportComponent;
  let fixture: ComponentFixture<AddMonthlyEvaluationReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddMonthlyEvaluationReportComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddMonthlyEvaluationReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
