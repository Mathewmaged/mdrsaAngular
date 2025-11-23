import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MonthlyReportSheetListComponent } from './monthly-report-sheet-list.component';

describe('MonthlyReportSheetListComponent', () => {
  let component: MonthlyReportSheetListComponent;
  let fixture: ComponentFixture<MonthlyReportSheetListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonthlyReportSheetListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MonthlyReportSheetListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
