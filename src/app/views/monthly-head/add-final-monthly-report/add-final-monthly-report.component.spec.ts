import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddFinalMonthlyReportComponent } from './add-final-monthly-report.component';

describe('AddFinalMonthlyReportComponent', () => {
  let component: AddFinalMonthlyReportComponent;
  let fixture: ComponentFixture<AddFinalMonthlyReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddFinalMonthlyReportComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddFinalMonthlyReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
