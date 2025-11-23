import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MonthlyEvaluationReportListComponent } from './monthly-evaluation-report-list.component';

describe('MonthlyEvaluationReportListComponent', () => {
  let component: MonthlyEvaluationReportListComponent;
  let fixture: ComponentFixture<MonthlyEvaluationReportListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonthlyEvaluationReportListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MonthlyEvaluationReportListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
