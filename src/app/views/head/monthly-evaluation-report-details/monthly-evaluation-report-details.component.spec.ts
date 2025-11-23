import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MonthlyEvaluationReportDetailsComponent } from './monthly-evaluation-report-details.component';

describe('MonthlyEvaluationReportDetailsComponent', () => {
  let component: MonthlyEvaluationReportDetailsComponent;
  let fixture: ComponentFixture<MonthlyEvaluationReportDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonthlyEvaluationReportDetailsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MonthlyEvaluationReportDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
