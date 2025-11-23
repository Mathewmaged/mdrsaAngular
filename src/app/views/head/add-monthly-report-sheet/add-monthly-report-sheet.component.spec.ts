import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddMonthlyReportSheetComponent } from './add-monthly-report-sheet.component';

describe('AddMonthlyReportSheetComponent', () => {
  let component: AddMonthlyReportSheetComponent;
  let fixture: ComponentFixture<AddMonthlyReportSheetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddMonthlyReportSheetComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddMonthlyReportSheetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
