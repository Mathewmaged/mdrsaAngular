import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailsFinalAbruptionStudentReportComponent } from './details-final-abruption-student-report.component';

describe('DetailsFinalAbruptionStudentReportComponent', () => {
  let component: DetailsFinalAbruptionStudentReportComponent;
  let fixture: ComponentFixture<DetailsFinalAbruptionStudentReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailsFinalAbruptionStudentReportComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DetailsFinalAbruptionStudentReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
