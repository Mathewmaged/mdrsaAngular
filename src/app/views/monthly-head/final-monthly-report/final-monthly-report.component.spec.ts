import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FinalMonthlyReportComponent } from './final-monthly-report.component';

describe('FinalMonthlyReportComponent', () => {
  let component: FinalMonthlyReportComponent;
  let fixture: ComponentFixture<FinalMonthlyReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FinalMonthlyReportComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FinalMonthlyReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
