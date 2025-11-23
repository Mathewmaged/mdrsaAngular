import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FinalAbruptionStudentReportComponent } from './final-abruption-student-report.component';

describe('FinalAbruptionStudentReportComponent', () => {
  let component: FinalAbruptionStudentReportComponent;
  let fixture: ComponentFixture<FinalAbruptionStudentReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FinalAbruptionStudentReportComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FinalAbruptionStudentReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
