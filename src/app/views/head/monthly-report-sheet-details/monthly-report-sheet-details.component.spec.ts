import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MonthlyReportSheetDetailsComponent } from './monthly-report-sheet-details.component';

describe('MonthlyReportSheetDetailsComponent', () => {
  let component: MonthlyReportSheetDetailsComponent;
  let fixture: ComponentFixture<MonthlyReportSheetDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonthlyReportSheetDetailsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MonthlyReportSheetDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
