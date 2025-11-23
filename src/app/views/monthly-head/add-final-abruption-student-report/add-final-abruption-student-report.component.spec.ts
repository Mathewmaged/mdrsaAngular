import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddFinalAbruptionStudentReportComponent } from './add-final-abruption-student-report.component';

describe('AddFinalAbruptionStudentReportComponent', () => {
  let component: AddFinalAbruptionStudentReportComponent;
  let fixture: ComponentFixture<AddFinalAbruptionStudentReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddFinalAbruptionStudentReportComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddFinalAbruptionStudentReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
