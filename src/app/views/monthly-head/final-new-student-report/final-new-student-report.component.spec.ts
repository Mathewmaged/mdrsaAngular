import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FinalNewStudentReportComponent } from './final-new-student-report.component';

describe('FinalNewStudentReportComponent', () => {
  let component: FinalNewStudentReportComponent;
  let fixture: ComponentFixture<FinalNewStudentReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FinalNewStudentReportComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FinalNewStudentReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
