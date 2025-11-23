import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailsFinalMonthlyReportComponent } from './details-final-monthly-report.component';

describe('DetailsFinalMonthlyReportComponent', () => {
  let component: DetailsFinalMonthlyReportComponent;
  let fixture: ComponentFixture<DetailsFinalMonthlyReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailsFinalMonthlyReportComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DetailsFinalMonthlyReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
